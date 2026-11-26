export interface SkillEvidence {
  title: string;
  url?: string;
  description?: string;
}

export interface Skill {
  name: string;
  category: string;
  level?: string;
  description: string;
  evidence: SkillEvidence[];
}

const categoryOrder = ["Frontend", "Backend", "Data", "Tools & workflow", "Fundamentals"] as const;

export const skills: Skill[] = [
  {
    name: "HTML",
    category: "Frontend",
    level: "90%",
    description: "Markup for the storefronts and booking portals in the portfolio.",
    evidence: [
      { title: "Retro Walk", url: "/projects/retro-walk", description: "Six-day fashion storefront" },
      { title: "Fusion Wear", url: "/projects/fusion-wear", description: "E-commerce site with user and admin flows" },
    ],
  },
  {
    name: "CSS",
    category: "Frontend",
    level: "90%",
    description: "Responsive layouts and interface styling for web projects.",
    evidence: [
      { title: "E-Basket", url: "/projects/e-basket", description: "Marketplace clone built with a team" },
      { title: "Book My Bus", url: "/projects/book-my-bus", description: "Booking portal interface" },
    ],
  },
  {
    name: "JavaScript",
    category: "Frontend",
    level: "75%",
    description: "Client-side behaviour for carts, sorting, validation, and forms.",
    evidence: [
      { title: "Retro Walk", url: "/projects/retro-walk", description: "Cart updates and coupon discounts" },
      { title: "E-Basket", url: "/projects/e-basket", description: "Login, price sorting, and cart flow" },
    ],
  },
  {
    name: "Java 17",
    category: "Backend",
    level: "90%",
    description: "Primary language across the Java projects in the portfolio.",
    evidence: [
      { title: "Book My Bus", url: "/projects/book-my-bus", description: "Bus reservation portal" },
      { title: "SkyWay Finder", url: "/projects/skyway-finder", description: "Flight booking system" },
      { title: "Snake and Apple", url: "/projects/snake-and-apple", description: "Desktop arcade game" },
    ],
  },
  {
    name: "Spring Boot",
    category: "Backend",
    level: "90%",
    description: "Backend framework used with Spring and Hibernate for web applications.",
    evidence: [
      { title: "Book My Bus", url: "/projects/book-my-bus", description: "Reservation portal backend" },
    ],
  },
  {
    name: "Hibernate",
    category: "Backend",
    level: "80%",
    description: "Object-relational mapping used with MySQL in Java projects.",
    evidence: [
      { title: "Wheel Estate", url: "/projects/wheel-estate", description: "Car rental system" },
      { title: "SkyWay Finder", url: "/projects/skyway-finder", description: "Flight booking system" },
    ],
  },
  {
    name: "REST API",
    category: "Backend",
    description: "API style listed in the original portfolio tech stack.",
    evidence: [
      { title: "Original portfolio stack", url: "https://ankitdeshpande.github.io/", description: "Tech stack listed on the deployed site" },
    ],
  },
  {
    name: "MySQL",
    category: "Data",
    level: "90%",
    description: "Relational database used across the Java-backed projects.",
    evidence: [
      { title: "Book My Bus", url: "/projects/book-my-bus", description: "Booking data and ticket history" },
      { title: "Wheel Estate", url: "/projects/wheel-estate", description: "Vehicle inventory and reservations" },
      { title: "SkyWay Finder", url: "/projects/skyway-finder", description: "Flights, users, and reservations" },
    ],
  },
  {
    name: "Git",
    category: "Tools & workflow",
    level: "70%",
    description: "Version control used throughout the portfolio projects.",
    evidence: [
      { title: "GitHub profile", url: "https://github.com/AnkitDeshpande", description: "Public project repositories" },
    ],
  },
  {
    name: "Maven",
    category: "Tools & workflow",
    description: "Build tool listed in the original portfolio stack.",
    evidence: [
      { title: "Original portfolio stack", url: "https://ankitdeshpande.github.io/", description: "Backend tooling on the deployed site" },
    ],
  },
  {
    name: "GitHub",
    category: "Tools & workflow",
    description: "Source hosting and collaboration for the listed repositories.",
    evidence: [
      { title: "GitHub profile", url: "https://github.com/AnkitDeshpande", description: "Public repositories and contribution history" },
    ],
  },
  {
    name: "AWS",
    category: "Tools & workflow",
    description: "Platform listed in the original portfolio tech stack.",
    evidence: [
      { title: "Original portfolio stack", url: "https://ankitdeshpande.github.io/", description: "Tech stack on the deployed site" },
    ],
  },
  {
    name: "Docker",
    category: "Tools & workflow",
    description: "Container tooling listed in the original portfolio tech stack.",
    evidence: [
      { title: "Original portfolio stack", url: "https://ankitdeshpande.github.io/", description: "Tech stack on the deployed site" },
    ],
  },
  {
    name: "Communication",
    category: "Fundamentals",
    level: "95%",
    description: "Strength listed in the original portfolio.",
    evidence: [
      { title: "Original portfolio", url: "https://ankitdeshpande.github.io/", description: "Skill ratings on the deployed site" },
    ],
  },
  {
    name: "Team collaboration",
    category: "Fundamentals",
    level: "85%",
    description: "Strength demonstrated by the five-person E-Basket project.",
    evidence: [
      { title: "E-Basket", url: "/projects/e-basket", description: "Collaborative project built by a team of five" },
    ],
  },
  {
    name: "DSA",
    category: "Fundamentals",
    level: "80%",
    description: "Data structures and algorithms practice listed in the original portfolio.",
    evidence: [
      { title: "LeetCode profile", url: "https://leetcode.com/AnkitDeshpande/", description: "Problem-solving history" },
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
