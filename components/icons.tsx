import type { ComponentType, SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={16}
      height={16}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Icon>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </Icon>
  );
}

export function Github(props: IconProps) {
  return (
    <Icon {...props} fill="currentColor" stroke="none">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.68 5.38-5.24 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
    </Icon>
  );
}

export function Linkedin(props: IconProps) {
  return (
    <Icon {...props} fill="currentColor" stroke="none">
      <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85h-2.94v-4.64c0-1.11-.02-2.53-1.54-2.53-1.55 0-1.79 1.2-1.79 2.45v4.72H9.54V9.2h2.82v1.3h.04a3.1 3.1 0 0 1 2.79-1.53c2.98 0 3.53 1.96 3.53 4.51v5.27Z" />
    </Icon>
  );
}

export function Youtube(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5 3-5 3V9Z" />
    </Icon>
  );
}

export function LeetCode(props: IconProps) {
  return (
    <Icon {...props} fill="currentColor" stroke="none">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </Icon>
  );
}

export function Mail(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 6 8.5 6.5L20.5 6" />
    </Icon>
  );
}

export function Sun(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Icon>
  );
}

export function Moon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
    </Icon>
  );
}

export function Briefcase(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
    </Icon>
  );
}

export function GraduationCap(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 8 12 3l9.5 5-9.5 5-9.5-5Z" />
      <path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" />
    </Icon>
  );
}

export function MapPin(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </Icon>
  );
}

export function FileDown(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M13 3v6h6M12 12v6m0 0-2.5-2.5M12 18l2.5-2.5" />
    </Icon>
  );
}

export function Home(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </Icon>
  );
}

export function Layers(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16.5l9 5 9-5" />
    </Icon>
  );
}

export function MessageSquare(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.2-4.2A8 8 0 1 1 21 12Z" />
      <path d="M8 12h8M8 9h5" />
    </Icon>
  );
}

export function Database(props: IconProps) {
  return (
    <Icon {...props}>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </Icon>
  );
}

export function Server(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3.5" width="18" height="7" rx="2" />
      <rect x="3" y="13.5" width="18" height="7" rx="2" />
      <path d="M7 7h.01M7 17h.01" />
    </Icon>
  );
}

export function Wrench(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14.5 6.5a4 4 0 0 0-5 5L3 18a2 2 0 0 0 3 3l6.5-6.5a4 4 0 0 0 5-5l-3 3-2.5-2.5 2.5-2.5Z" />
    </Icon>
  );
}

export function Cloud(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 18h9.5a4.5 4.5 0 0 0 .4-9A6 6 0 0 0 5.6 9.2 4.4 4.4 0 0 0 7 18Z" />
    </Icon>
  );
}

/* ---------- Technology icons ---------- */

export function Html5Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 3h14l-1.4 16L12 21l-5.6-2L5 3Z" />
      <text x="12" y="16" textAnchor="middle" fontFamily="monospace" fontSize="9" fontWeight="700" fill="currentColor" stroke="none">5</text>
    </Icon>
  );
}

export function Css3Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 3h14l-1.4 16L12 21l-5.6-2L5 3Z" />
      <text x="12" y="16" textAnchor="middle" fontFamily="monospace" fontSize="9" fontWeight="700" fill="currentColor" stroke="none">3</text>
    </Icon>
  );
}

export function JavaScriptIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <text x="12" y="16" textAnchor="middle" fontFamily="monospace" fontSize="8" fontWeight="700" fill="currentColor" stroke="none">JS</text>
    </Icon>
  );
}

export function TypeScriptIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <text x="12" y="16" textAnchor="middle" fontFamily="monospace" fontSize="8" fontWeight="700" fill="currentColor" stroke="none">TS</text>
    </Icon>
  );
}

export function ReactIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="2" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </Icon>
  );
}

export function ReduxIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="5" cy="12" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="m6.8 11 10.4-4M6.8 13l10.4 4" />
    </Icon>
  );
}

export function JavaIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 9h10v6a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V9Z" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M9 3c0 1.5 2 1.5 2 3M13 3c0 1.5 2 1.5 2 3" />
    </Icon>
  );
}

export function SpringBootIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 4c-8 0-14 4.5-14 11a5 5 0 0 0 5 5c6.5 0 9-7 9-16Z" />
      <path d="M5 20c2-4 5-7 10-9" />
    </Icon>
  );
}

export function HibernateIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" />
      <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5M8 18c2-2 5-3 8-3" />
    </Icon>
  );
}

export function RestApiIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 4H7a3 3 0 0 0-3 3v2M9 20H7a3 3 0 0 1-3-3v-2M15 4h2a3 3 0 0 1 3 3v2M15 20h2a3 3 0 0 0 3-3v-2" />
      <path d="M10 12h4m0 0-2-2m2 2-2 2" />
    </Icon>
  );
}

export function MySqlIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3M7 19c2-2 3-1 5-2s3 1 5-1" />
    </Icon>
  );
}

export function DsaIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="4" r="2" />
      <circle cx="5" cy="13" r="2" />
      <circle cx="19" cy="13" r="2" />
      <circle cx="12" cy="20" r="2" />
      <path d="m10.8 5.7-5 5.6M13.2 5.7l5 5.6M6.6 14.8l4.3 4M17.4 14.8l-4.3 4" />
    </Icon>
  );
}

export function AwsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 17h10a4 4 0 0 0 .3-8A5.5 5.5 0 0 0 5.9 8.5 4.3 4.3 0 0 0 6 17Z" />
      <path d="M8 20c3 1.5 6 1.5 9 0" />
      <path d="m15 18.5 2.5.5-1.5 1.5" />
    </Icon>
  );
}

export function LambdaIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <text x="12" y="17" textAnchor="middle" fontFamily="serif" fontSize="13" fontWeight="700" fill="currentColor" stroke="none">λ</text>
    </Icon>
  );
}

export function S3Icon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 6h14l-1.5 13h-11L5 6Z" />
      <path d="M8 10h2M14 10h2M10 14h4" />
    </Icon>
  );
}

export function SqsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="6" width="12" height="5" rx="1.5" />
      <rect x="7" y="13" width="12" height="5" rx="1.5" />
      <path d="M5 16H4m16-8h-1" />
    </Icon>
  );
}

export function SecretsManagerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2" />
    </Icon>
  );
}

export function AzureIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m8 3-6 16h5l3-8 4 8h8L16 3h-8Z" />
      <path d="M9 15h7" />
    </Icon>
  );
}

export function AzureFunctionsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m12 2 8 5v10l-8 5-8-5V7l8-5Z" />
      <path d="m13 6-4 7h3l-1 5 4-7h-3l1-5Z" />
    </Icon>
  );
}

export function ServiceBusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="6" width="16" height="11" rx="2" />
      <path d="M7 17v2M17 17v2M8 10h8M8 13h5" />
      <path d="m16 3 2 1.5L16 6" />
    </Icon>
  );
}

export function AzureQueueIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5" width="11" height="3" rx="1.5" />
      <rect x="3" y="10.5" width="11" height="3" rx="1.5" />
      <rect x="3" y="16" width="11" height="3" rx="1.5" />
      <path d="M17 11.5h3m0 0-2-2m2 2-2 2" />
    </Icon>
  );
}

export function KeyVaultIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 2 4.5 5v6c0 4.5 3 8 7.5 11 4.5-3 7.5-6.5 7.5-11V5L12 2Z" />
      <circle cx="11" cy="11" r="2.5" />
      <path d="m13 13 4 4m-2-2 2-2" />
    </Icon>
  );
}

export function BlobStorageIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 8a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
      <circle cx="10" cy="10" r="1.5" />
      <circle cx="15" cy="13" r="2" />
      <circle cx="10" cy="17" r="1" />
    </Icon>
  );
}

export function DockerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="10" width="4" height="4" rx="0.5" />
      <rect x="9" y="10" width="4" height="4" rx="0.5" />
      <rect x="14" y="10" width="4" height="4" rx="0.5" />
      <rect x="9" y="5" width="4" height="4" rx="0.5" />
      <path d="M3 17c3 2 15 2 18 0" />
    </Icon>
  );
}

export function GitIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="6" cy="6" r="2" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="12" r="2" />
      <path d="M6 8v8M8 6h4a4 4 0 0 1 4 4" />
    </Icon>
  );
}

export function GitlabIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m12 21-4-12H4l4 8H3l9 4Zm0 0 4-12h4l-4 8h5l-9 4Z" />
      <path d="m8 9 4 12 4-12H8Z" />
    </Icon>
  );
}

export function JiraIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m12 2 8 8-8 8-8-8 8-8Z" />
      <path d="m8 10 4 4 4-4" />
    </Icon>
  );
}

export function SwaggerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 18c3-1 3-4 6-4s3-4 6-4 3-4 4-4M4 12c3-1 3-4 6-4s3-4 6-4" />
      <path d="M7 20c3-1 3-3 6-3" />
    </Icon>
  );
}

export function PostmanIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13 3c3 2 5 5 5 9l-3 3-4 4-3-3 4-4-1-5 2-4Z" />
      <path d="m10 14-3 3-2-2 3-3m6-7 2-2 2 2-2 2" />
    </Icon>
  );
}

export function MavenIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 8 3 4 3-4M12 12v5m-3-2 3 2 3-2" />
    </Icon>
  );
}

export function CommunicationIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14 11a6 6 0 0 1-6 6H5l-2 2 1-4a6 6 0 0 1 10-4Z" />
      <path d="M18 5a6 6 0 0 1 2 9" />
    </Icon>
  );
}

export function TeamIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 15c3 0 6 2 6 5" />
    </Icon>
  );
}

export const techIcons: Record<string, ComponentType<IconProps>> = {
  html5: Html5Icon,
  css3: Css3Icon,
  javascript: JavaScriptIcon,
  typescript: TypeScriptIcon,
  react: ReactIcon,
  redux: ReduxIcon,
  java: JavaIcon,
  "spring-boot": SpringBootIcon,
  hibernate: HibernateIcon,
  "rest-api": RestApiIcon,
  mysql: MySqlIcon,
  dsa: DsaIcon,
  aws: AwsIcon,
  lambda: LambdaIcon,
  s3: S3Icon,
  sqs: SqsIcon,
  "secrets-manager": SecretsManagerIcon,
  azure: AzureIcon,
  "azure-functions": AzureFunctionsIcon,
  "service-bus": ServiceBusIcon,
  "azure-queue": AzureQueueIcon,
  "key-vault": KeyVaultIcon,
  "blob-storage": BlobStorageIcon,
  docker: DockerIcon,
  git: GitIcon,
  github: Github,
  gitlab: GitlabIcon,
  jira: JiraIcon,
  swagger: SwaggerIcon,
  postman: PostmanIcon,
  maven: MavenIcon,
  communication: CommunicationIcon,
  team: TeamIcon,
};
