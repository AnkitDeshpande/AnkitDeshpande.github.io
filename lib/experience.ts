export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: "work" | "education";
  description: string[];
  technologies: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Agile Soft Systems",
    period: "Dec 2023 - Aug 2025",
    type: "work",
    description: ["Professional software engineering role listed on the original portfolio."],
    technologies: [],
  },
  {
    role: "Assessment Assistant",
    company: "Masai School",
    period: "Oct 2023 - Apr 2024",
    type: "work",
    description: ["Assessment support role listed on the original portfolio."],
    technologies: [],
  },
  {
    role: "Full Stack Web Developer",
    company: "Masai School",
    period: "Oct 2022 - Oct 2023",
    type: "work",
    description: [
      "Full-stack web development training covering frontend HTML, CSS, and JavaScript.",
      "Backend work with Spring, Hibernate, Java, Maven, and SQL.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Spring", "Hibernate", "Java", "Maven", "SQL"],
  },
  {
    role: "Bachelor of Vocation in Software Development",
    company: "MIT, Aurangabad",
    period: "2018 - 2021",
    type: "education",
    description: ["Software development qualification listed on the original portfolio."],
    technologies: [],
  },
  {
    role: "Diploma (Information Technology)",
    company: "GPC, Hingoli",
    period: "2014 - 2017",
    type: "education",
    description: ["Information technology diploma listed on the original portfolio."],
    technologies: [],
  },
  {
    role: "Matriculation (Class X)",
    company: "Mula Public School, Sonai",
    period: "2003 - 2014",
    type: "education",
    description: ["Secondary education listed on the original portfolio."],
    technologies: [],
  },
];
