export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: "work" | "education";
  description: string[];
  technologies: string[];
}

export const workExperience: ExperienceItem[] = [
  {
    role: "Software Development Engineer",
    company: "Brandsmashers",
    period: "December 2026",
    type: "work",
    description: ["Software Development Engineer at Brandsmashers."],
    technologies: [],
  },
  {
    role: "SDE Intern",
    company: "ZET Credit Card",
    period: "February 2026 – July 2026",
    type: "work",
    description: [
      "Re-architected a partner monolithic application into a multi-module microservices structure, eliminating code duplication by 30% and establishing independent deployability that reduced deployment times by 40%.",
      "Authored low-level designs and executed end-to-end UAT and production integrations for FatakPay and SafeGold APIs, securely processing 10k+ daily financial transactions.",
      "Developed automated user churn-reduction flows with ZET Plus custom rewards and used GrowthBook for A/B testing, driving a 12% increase in user retention and engagement.",
      "Ported serverless Lambda workloads to Azure Functions and upgraded AWS runtimes from Python 3.9 to 3.12, reducing cold-start latency by 15% and optimizing cloud compute spend.",
    ],
    technologies: ["Microservices", "Azure Functions", "AWS Lambda", "Python 3.12", "GrowthBook"],
  },
  {
    role: "Software Engineer",
    company: "Agile Soft Systems",
    period: "December 2023 – August 2025",
    type: "work",
    description: [
      "API Development & Security: Designed multi-tenant RESTful APIs with Spring Boot and Spring Security, using JWT authentication, ACL role management, structured SLF4J audit logging, and Google OAuth 2.0 for 10+ clients and 100+ users per tenant.",
      "Architecture & Data Modeling: Built hierarchical node inheritance, lifecycle archiving, revision tracking, and Flyway migrations with Hibernate, reducing accidental data loss by 90% and enabling historical recovery.",
      "Efficiency & Visualization: Created reusable modules that cut repetitive coding by 40% and optimized a client-metrics rendering pipeline with pagination, query tuning, and efficient data processing.",
      "Reporting & Optimization: Built Jasper Reports in PDF and CSV, improved API performance by 30% with Hibernate second-level caching and query optimization, and accelerated business decisions by 25%.",
      "Engineering Practices: Owned peer reviews and JUnit/Mockito test suites, collaborated with QA and DevOps through sprint delivery, and supported a platform with 1,000+ active users.",
      "AI Automation: Automated end-to-end Delphi AI digital personality setups, reducing manual configuration workloads by 80% and scaling to 50+ assistants daily.",
      "Dynamic APIs: Built dynamic configuration management APIs for zero-code personality changes, accelerating deployment speed by 70%.",
    ],
    technologies: ["Spring Boot", "Spring Security", "JWT", "Hibernate", "Flyway", "Jasper Reports", "JUnit", "Mockito"],
  },
  {
    role: "Assessment Assistant",
    company: "Masai School",
    period: "October 2023 – April 2024",
    type: "work",
    description: ["Supported assessments and candidate evaluation during the full-stack program."],
    technologies: [],
  },
  {
    role: "Full Stack Web Developer",
    company: "Masai School",
    period: "October 2022 – October 2023",
    type: "work",
    description: [
      "Completed intensive backend engineering training with scalable full-stack applications, RESTful APIs, authentication, and team projects.",
      "Practised frontend fundamentals with HTML, CSS, and JavaScript alongside Spring, Hibernate, Java, Maven, and SQL on the backend.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Spring", "Hibernate", "Java", "Maven", "SQL"],
  },
];

export const education: ExperienceItem[] = [
  {
    role: "B.Voc in Software Development · Bachelor's degree in Information Technology",
    company: "Marathwada Institute of Technology, Chhatrapati Sambhajinagar",
    period: "April 2017 – March 2021",
    type: "education",
    description: [
      "Coursework in data structures, algorithms, OOP, databases, and networking.",
      "The information technology degree covers March 2019 – March 2021 and overlaps with the software development qualification.",
    ],
    technologies: [],
  },
  {
    role: "Full Stack Web Development",
    company: "Masai School",
    period: "October 2022 – October 2023",
    type: "education",
    description: ["Intensive backend engineering program with RESTful APIs, authentication, and team projects."],
    technologies: [],
  },
  {
    role: "Diploma in Information Technology",
    company: "Government Polytechnic, Hingoli",
    period: "2014 – 2017",
    type: "education",
    description: ["Information technology diploma."],
    technologies: [],
  },
  {
    role: "Matriculation (Class X)",
    company: "Mula Public School, Sonai",
    period: "2003 – 2014",
    type: "education",
    description: ["Secondary education."],
    technologies: [],
  },
];
