export interface SkillEvidence {
  title: string;
  url?: string;
  description?: string;
}

export interface Skill {
  name: string;
  category: string;
  icon: string;
  level?: string;
  description: string;
  evidence: SkillEvidence[];
}

const categoryOrder = [
  "Frontend",
  "Backend",
  "Data",
  "Cloud & services",
  "Tools & workflow",
  "Fundamentals",
] as const;

export const skills: Skill[] = [
  {
    name: "HTML5",
    category: "Frontend",
    icon: "html5",
    level: "90%",
    description: "Semantic markup for storefronts, booking portals, and console-adjacent interfaces.",
    evidence: [
      { title: "Retro Walk", url: "/projects/retro-walk", description: "Six-day fashion storefront" },
      { title: "Fusion Wear", url: "/projects/fusion-wear", description: "E-commerce site with user and admin flows" },
    ],
  },
  {
    name: "CSS3",
    category: "Frontend",
    icon: "css3",
    level: "90%",
    description: "Responsive layouts and interface styling that hold up on small and large screens.",
    evidence: [
      { title: "E-Basket", url: "/projects/e-basket", description: "Marketplace clone built with a team" },
      { title: "Book My Bus", url: "/projects/book-my-bus", description: "Booking portal interface" },
    ],
  },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: "javascript",
    level: "75%",
    description: "Client-side behaviour for carts, sorting, validation, and interactive forms.",
    evidence: [
      { title: "Retro Walk", url: "/projects/retro-walk", description: "Cart updates and coupon discounts" },
      { title: "E-Basket", url: "/projects/e-basket", description: "Login, price sorting, and cart flow" },
    ],
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: "typescript",
    level: "70%",
    description: "Typed front-end work for safer refactoring and clearer component contracts.",
    evidence: [],
  },
  {
    name: "React",
    category: "Frontend",
    icon: "react",
    level: "70%",
    description: "Component-based interface work with reusable, state-aware UI pieces.",
    evidence: [],
  },
  {
    name: "Redux",
    category: "Frontend",
    icon: "redux",
    level: "65%",
    description: "Predictable state handling for interfaces with several moving parts.",
    evidence: [],
  },
  {
    name: "Java 17",
    category: "Backend",
    icon: "java",
    level: "90%",
    description: "Primary language across the backend projects, console tools, and desktop game.",
    evidence: [
      { title: "Book My Bus", url: "/projects/book-my-bus", description: "Bus reservation portal" },
      { title: "SkyWay Finder", url: "/projects/skyway-finder", description: "Flight booking system" },
      { title: "Snake and Apple", url: "/projects/snake-and-apple", description: "Desktop arcade game" },
    ],
  },
  {
    name: "Spring Boot",
    category: "Backend",
    icon: "spring-boot",
    level: "90%",
    description: "Application framework for building services, controllers, and web backends.",
    evidence: [
      { title: "Book My Bus", url: "/projects/book-my-bus", description: "Reservation portal backend" },
    ],
  },
  {
    name: "Hibernate",
    category: "Backend",
    icon: "hibernate",
    level: "80%",
    description: "Object-relational mapping used with MySQL for persistence-heavy features.",
    evidence: [
      { title: "Wheel Estate", url: "/projects/wheel-estate", description: "Car rental system" },
      { title: "SkyWay Finder", url: "/projects/skyway-finder", description: "Flight booking system" },
    ],
  },
  {
    name: "REST API",
    category: "Backend",
    icon: "rest-api",
    description: "Endpoint design and request/response contracts for Java-backed applications.",
    evidence: [
      { title: "Book My Bus", url: "/projects/book-my-bus", description: "Booking and ticket flows" },
    ],
  },
  {
    name: "MySQL",
    category: "Data",
    icon: "mysql",
    level: "90%",
    description: "Relational database for bookings, inventory, users, and reservation history.",
    evidence: [
      { title: "Book My Bus", url: "/projects/book-my-bus", description: "Booking data and ticket history" },
      { title: "Wheel Estate", url: "/projects/wheel-estate", description: "Vehicle inventory and reservations" },
      { title: "SkyWay Finder", url: "/projects/skyway-finder", description: "Flights, users, and reservations" },
    ],
  },
  {
    name: "AWS",
    category: "Cloud & services",
    icon: "aws",
    description: "Cloud platform experience across compute, storage, messaging, and secrets.",
    evidence: [],
  },
  {
    name: "Lambda",
    category: "Cloud & services",
    icon: "lambda",
    description: "Event-driven compute for small, focused backend tasks.",
    evidence: [],
  },
  {
    name: "S3",
    category: "Cloud & services",
    icon: "s3",
    description: "Object storage for application assets and generated files.",
    evidence: [],
  },
  {
    name: "SQS",
    category: "Cloud & services",
    icon: "sqs",
    description: "Managed message queues for decoupling services and smoothing bursts of work.",
    evidence: [],
  },
  {
    name: "Secrets Manager",
    category: "Cloud & services",
    icon: "secrets-manager",
    description: "Secure storage and rotation of configuration secrets.",
    evidence: [],
  },
  {
    name: "Azure",
    category: "Cloud & services",
    icon: "azure",
    description: "Cloud services experience across compute, messaging, storage, and key management.",
    evidence: [],
  },
  {
    name: "Azure Functions",
    category: "Cloud & services",
    icon: "azure-functions",
    description: "Serverless functions for event-driven Azure workloads.",
    evidence: [],
  },
  {
    name: "Service Bus",
    category: "Cloud & services",
    icon: "service-bus",
    description: "Enterprise messaging for reliable communication between services.",
    evidence: [],
  },
  {
    name: "Azure Queue",
    category: "Cloud & services",
    icon: "azure-queue",
    description: "Simple queue storage for background work and task hand-offs.",
    evidence: [],
  },
  {
    name: "Key Vault",
    category: "Cloud & services",
    icon: "key-vault",
    description: "Centralised management of keys, secrets, and certificates.",
    evidence: [],
  },
  {
    name: "Blob Storage",
    category: "Cloud & services",
    icon: "blob-storage",
    description: "Storage for unstructured data such as images, documents, and exports.",
    evidence: [],
  },
  {
    name: "Docker",
    category: "Tools & workflow",
    icon: "docker",
    description: "Containerised development and repeatable local environments.",
    evidence: [],
  },
  {
    name: "Git",
    category: "Tools & workflow",
    icon: "git",
    level: "70%",
    description: "Version control for feature work, experiments, and collaboration.",
    evidence: [
      { title: "GitHub profile", url: "https://github.com/AnkitDeshpande", description: "Public project repositories" },
    ],
  },
  {
    name: "GitHub",
    category: "Tools & workflow",
    icon: "github",
    level: "70%",
    description: "Source hosting, reviews, and project documentation.",
    evidence: [
      { title: "GitHub profile", url: "https://github.com/AnkitDeshpande", description: "Public repositories and contribution history" },
    ],
  },
  {
    name: "GitLab",
    category: "Tools & workflow",
    icon: "gitlab",
    description: "Repository hosting and CI workflow experience.",
    evidence: [],
  },
  {
    name: "Jira",
    category: "Tools & workflow",
    icon: "jira",
    description: "Issue tracking and sprint planning for team-based delivery.",
    evidence: [],
  },
  {
    name: "Swagger",
    category: "Tools & workflow",
    icon: "swagger",
    description: "API documentation and contract exploration for HTTP services.",
    evidence: [],
  },
  {
    name: "Postman",
    category: "Tools & workflow",
    icon: "postman",
    description: "Request testing and endpoint debugging during API development.",
    evidence: [],
  },
  {
    name: "Maven",
    category: "Tools & workflow",
    icon: "maven",
    description: "Build and dependency management for Java projects.",
    evidence: [
      { title: "Full Stack Web Developer", url: "/about", description: "Masai School training" },
    ],
  },
  {
    name: "DSA",
    category: "Fundamentals",
    icon: "dsa",
    level: "80%",
    description: "Data structures and algorithms practice for problem-solving and interviews.",
    evidence: [
      { title: "LeetCode profile", url: "https://leetcode.com/u/Ankitdeshpande/", description: "Problem-solving history" },
    ],
  },
  {
    name: "Communication",
    category: "Fundamentals",
    icon: "communication",
    level: "95%",
    description: "Clear written and verbal communication across technical and non-technical teams.",
    evidence: [],
  },
  {
    name: "Team collaboration",
    category: "Fundamentals",
    icon: "team",
    level: "85%",
    description: "Collaborative delivery, code sharing, and collective problem-solving.",
    evidence: [
      { title: "E-Basket", url: "/projects/e-basket", description: "Collaborative project built by a team of five" },
    ],
  },
];

export function getSkillsByCategory(): Record<string, Skill[]> {
  return skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);
}

export function getSkillCategories(): string[] {
  return [...categoryOrder];
}

export function getSkill(name: string): Skill | undefined {
  return skills.find((s) => s.name.toLowerCase() === name.toLowerCase());
}
