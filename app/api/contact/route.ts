import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(5000),
  // Honeypot: real browsers submit an empty value; bots usually fill every field.
  website: z.string().max(0).optional().default(""),
});

const rateWindowMs = 10 * 60 * 1000;
const rateLimit = 5;
const submissions = new Map<string, number[]>();

function clientId(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isRateLimited(id: string) {
  const now = Date.now();
  const cutoff = now - rateWindowMs;
  const recent = (submissions.get(id) ?? []).filter((time) => time > cutoff);

  if (recent.length >= rateLimit) {
    submissions.set(id, recent);
    return true;
  }

  recent.push(now);
  submissions.set(id, recent);

  for (const [key, times] of submissions) {
    if (times.every((time) => time <= cutoff)) submissions.delete(key);
  }

  return false;
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const parsed = contactSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the form fields and try again." },
        { status: 400 },
      );
    }

    if (isRateLimited(clientId(request))) {
      return NextResponse.json(
        { error: "Too many messages. Please try again in a few minutes." },
        { status: 429, headers: { "Retry-After": "600" } },
      );
    }

    const { name, email, subject, message } = parsed.data;
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured yet. Please use the email link instead.",
        },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);
    const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
    const to = process.env.CONTACT_TO_EMAIL ?? "ankitdeshpande1998@gmail.com";

    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio contact: ${subject}`,
      text: [
        `From: ${name} <${email}>`,
        `Subject: ${subject}`,
        "",
        message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        { error: "Email delivery failed. Please email me directly." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      delivered: true,
      message: "Thanks — your message is on its way.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request. Please email me directly." },
      { status: 400 },
    );
  }
}
