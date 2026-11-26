"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "@/components/icons";
import { externalLinkProps, socialLinks } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
      setMessage(data.message ?? "Thanks — your message is on its way.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email me directly.",
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-head">
        <span className="reason-icon" aria-hidden="true"><Mail /></span>
        <div>
          <h3 className="reason-title">Send a note</h3>
          <p className="form-note">I reply to serious inquiries within two working days.</p>
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your name" />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@company.com" />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" name="subject" type="text" required minLength={3} maxLength={200} placeholder="What should we talk about?" />
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows={5} required minLength={10} maxLength={5000} placeholder="A little context goes a long way." />
      </div>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-with-icon" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
          <span className="btn-icon"><ArrowUpRight /></span>
        </button>
        <p className="form-note">Prefer email? <a href={socialLinks.email} {...externalLinkProps(socialLinks.email)}>Use my inbox</a>.</p>
      </div>

      <p className={`form-status status-${status}`} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
