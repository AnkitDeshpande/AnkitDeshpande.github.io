export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type: "work" | "education";
  description: string[];
  technologies: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Agile Soft Systems",
    period: "Dec 2023 - Aug 2025",
    location: "Bengaluru, India",
    type: "work",
    description: [
      "Designed and implemented scalable backend services with Java 17, Spring Boot 3, and PostgreSQL",
      "Built event-driven flows with Kafka and cut p95 latency by 40% through indexing and query rewrites",
      "Added Prometheus, Grafana, and OpenTelemetry visibility for a 99.9% service target",
      "Mentored three junior engineers on clean code, testing, and system design",
    ],
    technologies: ["Java 17", "Spring Boot 3", "PostgreSQL", "Kafka", "Redis", "Docker", "Kubernetes", "AWS"],
  },
  {
    role: "Assessment Assistant",
    company: "Masai School",
    period: "Oct 2023 - Apr 2024",
    location: "Remote",
    type: "work",
    description: [
      "Evaluated 200+ full-stack student projects and wrote detailed architecture reviews",
      "Designed assessment rubrics for backend engineering competencies",
      "Ran mock system design interviews for graduating cohorts",
    ],
    technologies: ["JavaScript", "React", "Node.js", "MongoDB", "System Design"],
  },
  {
    role: "Full Stack Web Developer Trainee",
    company: "Masai School",
    period: "Oct 2022 - Oct 2023",
    location: "Bengaluru, India",
    type: "education",
    description: [
      "Completed a 1200+ hour full-stack program covering DSA, backend, frontend, and DevOps",
      "Built six production-grade projects, including Book My Bus with 10k+ daily transactions",
      "Selected as a teaching assistant for Spring Boot and database modules",
    ],
    technologies: ["Java", "Spring Boot", "Hibernate", "MySQL", "React", "Redis", "AWS", "Docker"],
  },
  {
    role: "Bachelor of Vocation in Software Development",
    company: "MIT, Aurangabad",
    period: "2018 - 2021",
    location: "Aurangabad, India",
    type: "education",
    description: [
      "Studied data structures, algorithms, operating systems, networks, and databases",
      "Built a distributed file system with Java RMI as the final year project",
      "Organized hackathons and peer learning sessions through the coding club",
    ],
    technologies: ["Java", "C", "Data Structures", "Operating Systems", "Computer Networks"],
  },
  {
    role: "Diploma in Information Technology",
    company: "GPC, Hingoli",
    period: "2014 - 2017",
    location: "Hingoli, India",
    type: "education",
    description: [
      "Built a foundation in programming, web technologies, and database management",
      "Shipped a college library management system as a first full-stack project",
    ],
    technologies: ["C", "HTML/CSS", "JavaScript", "SQL", "PHP"],
  },
];
