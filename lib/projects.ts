export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
  team: string;
  duration?: string;
  tech: { category: string; items: string[] }[];
  challenges: string[];
  outcomes: string[];
  links: {
    live?: string;
    github?: string;
    demo?: string;
  };
  images: {
    hero?: string;
  };
  placeholder?: boolean;
}

export const projects: Project[] = [
  {
    slug: "animevibe-web",
    title: "AnimeVibe (Web)",
    category: "Under construction",
    summary: "Under construction: Next.js anime streaming app with multi-server playback, subtitles, and a responsive player.",
    description:
      "Under construction — anime streaming web application being built with Next.js, featuring multi-server video switching, subtitle support, and a responsive playback UI.",
    problem:
      "Viewers need one place to browse episodes, switch between video servers, toggle subtitles, and keep playback usable across screen sizes.",
    solution:
      "Building a Next.js streaming interface with multi-server switching, subtitle support, and a playback layout that adapts from desktop to mobile.",
    role: "Developer",
    team: "Individual project",
    tech: [
      { category: "Frontend", items: ["Next.js", "React", "Responsive UI"] },
      { category: "Playback", items: ["Multi-server switching", "Subtitles"] },
    ],
    challenges: [
      "Iterating on playback while the app is still under construction.",
      "Keeping playback controls comfortable on small screens.",
      "Switching servers without interrupting the viewing flow.",
    ],
    outcomes: [
      "Work in progress: responsive player with subtitle support.",
      "Current build published on Vercel.",
    ],
    links: {
      live: "https://animevibe.vercel.app/",
    },
    images: { hero: "/images/projects/animevibe-web/hero.webp" },
  },
  {
    slug: "animevibe-mobile",
    title: "AnimeVibe (Mobile App)",
    category: "Under construction",
    summary: "Under construction: Flutter and Dart anime app for Android with episode browsing and multi-server playback.",
    description:
      "Under construction — cross-platform mobile anime streaming app being built with Flutter SDK and Dart, targeting Android through the Android SDK, with episode browsing, multi-server playback, and mobile-first navigation.",
    problem:
      "Mobile viewers need a compact browsing and playback flow that works with touch navigation and keeps episode switching simple.",
    solution:
      "Building a cross-platform mobile client with Flutter SDK and Dart, targeting Android through the Android SDK, with episode browsing, multi-server playback, and navigation designed around mobile use.",
    role: "Developer",
    team: "Individual project",
    tech: [
      { category: "Mobile", items: ["Flutter SDK", "Dart", "Android SDK"] },
      { category: "App", items: ["Episode browsing", "Multi-server playback"] },
      { category: "Delivery", items: ["Android APK"] },
    ],
    challenges: [
      "Iterating on playback while the app is still under construction.",
      "Keeping episode lists fast and easy to scan on a phone.",
      "Making multi-server playback feel consistent on mobile.",
    ],
    outcomes: [
      "Work in progress: mobile-first browsing and playback experience.",
      "APK builds are part of the Android rollout.",
    ],
    links: {
      live: "https://animevibe.vercel.app/",
    },
    images: {},
  },
  {
    slug: "mangavibe-web",
    title: "MangaVibe (Web)",
    category: "Manga reader",
    summary: "Supabase-backed manga and manhwa reader with bookmarks, quick chapters, and clean reading modes.",
    description:
      "Cross-platform manga and manhwa reader web application backed by Supabase, featuring fast chapter loading, bookmarking, and clean reading modes.",
    problem:
      "Readers need a calm, fast interface for long-form chapters, with bookmarks and reading modes that do not get in the way.",
    solution:
      "Built a Supabase-backed reader with fast chapter loading, bookmarking, and clean reading modes for manga and manhwa.",
    role: "Developer",
    team: "Individual project",
    tech: [
      { category: "Frontend", items: ["Web reader", "Bookmarks", "Reading modes"] },
      { category: "Data", items: ["Supabase"] },
    ],
    challenges: [
      "Loading chapters quickly without clutter around the page.",
      "Keeping bookmarks reliable across reading sessions.",
    ],
    outcomes: [
      "Shipped a focused reader with bookmarking and reading modes.",
      "Published the web app on Vercel.",
    ],
    links: {
      live: "https://mangavibe.vercel.app/",
    },
    images: { hero: "/images/projects/mangavibe-web/hero.webp" },
  },
  {
    slug: "mangavibe-mobile",
    title: "MangaVibe (Mobile App)",
    category: "Mobile manga reader",
    summary: "Companion Android reader with smooth chapter navigation and APK builds from GitHub Actions.",
    description:
      "Companion cross-platform mobile reader app optimized for smooth manga/manhwa navigation on Android devices (APK built via GitHub Actions).",
    problem:
      "Readers moving between devices need a companion app that keeps chapter navigation smooth and familiar on Android.",
    solution:
      "Built a mobile reader companion optimized for manga and manhwa navigation, with APK builds produced through GitHub Actions.",
    role: "Developer",
    team: "Individual project",
    tech: [
      { category: "Mobile", items: ["Cross-platform app", "Chapter navigation"] },
      { category: "Delivery", items: ["Android APK", "GitHub Actions"] },
    ],
    challenges: [
      "Making long chapter lists easy to navigate on touch screens.",
      "Producing repeatable APK builds without manual packaging.",
    ],
    outcomes: [
      "Delivered a companion mobile reader for Android.",
      "Automated APK builds through GitHub Actions.",
    ],
    links: {
      live: "https://mangavibe.vercel.app/",
    },
    images: { hero: "/images/projects/mangavibe-mobile/hero.webp" },
  },
  {
    slug: "book-my-bus",
    title: "Book My Bus",
    category: "Bus booking",
    summary: "Bus reservation platform with route search, seat availability, and automated booking workflows.",
    description:
      "Full-featured bus ticket reservation platform enabling route searches, seat availability tracking, and automated booking workflows.",
    problem:
      "Booking a bus ticket means coordinating route choice, live availability, seat selection, payment, and ticket history in one flow.",
    solution:
      "Built a full-stack reservation portal with route search, availability tracking, seat selection, secure payment, and reusable booking history.",
    role: "Full-stack developer",
    team: "Individual project",
    tech: [
      { category: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      { category: "Backend", items: ["Java 17", "Spring Boot", "Hibernate"] },
      { category: "Database", items: ["MySQL"] },
    ],
    challenges: [
      "Keeping route, seat, payment, and ticket state consistent.",
      "Showing availability clearly enough for confident seat choice.",
    ],
    outcomes: [
      "Shipped an end-to-end booking flow with ticket history.",
      "Deployed a live demo on Netlify.",
    ],
    links: {
      live: "https://ankits-book-my-bus.netlify.app/",
      github: "https://github.com/AnkitDeshpande/Book-My-Bus",
    },
    images: { hero: "/images/projects/book-my-bus/hero.webp" },
  },
  {
    slug: "e-basket",
    title: "E-Basket",
    category: "E-commerce",
    summary: "Catalog, cart, and order-processing platform built around core storefront workflows.",
    description:
      "Scalable e-commerce backend platform featuring product catalog management, shopping cart workflows, and order processing.",
    problem:
      "An online store needs dependable catalog, cart, and order flows that stay consistent as the product list grows.",
    solution:
      "Implemented product catalog management, cart workflows, and order processing as a cohesive e-commerce platform.",
    role: "Team member",
    team: "Team of 5",
    duration: "6 days",
    tech: [
      { category: "Application", items: ["Product catalog", "Cart workflows", "Order processing"] },
    ],
    challenges: [
      "Keeping cart and catalogue state consistent across the team build.",
      "Coordinating a shared codebase in a short sprint.",
    ],
    outcomes: [
      "Delivered the core storefront workflows as a team.",
      "Deployed a live demo.",
    ],
    links: {
      live: "https://stellar-faloodeh-015224.netlify.app/",
      github: "https://github.com/AnkitDeshpande/E-Basket",
    },
    images: { hero: "/images/projects/e-basket/hero.webp" },
  },
  {
    slug: "skyway-finder",
    title: "SkyWay Finder",
    category: "Flight booking",
    summary: "Itinerary search, seat allocation, and passenger ticket management.",
    description:
      "Flight booking and reservation system built for itinerary search, seat allocation, and passenger ticket management.",
    problem:
      "Flight booking needs a straightforward way to search itineraries, allocate seats, and manage passenger tickets.",
    solution:
      "Built a Java-based flight system with inventory, search and filtering, reservations, seat allocation, and passenger feedback.",
    role: "Developer",
    team: "Individual project",
    tech: [
      { category: "Backend", items: ["Java 17", "Hibernate"] },
      { category: "Database", items: ["MySQL"] },
    ],
    challenges: [
      "Representing flight inventory and seat allocation together.",
      "Connecting search, reservation, and ticket details in one flow.",
    ],
    outcomes: [
      "Implemented the core booking flow in a console interface.",
      "Shared a demo video of the flight booking journey.",
    ],
    links: {
      github: "https://github.com/AnkitDeshpande/SkyWay-Finder",
      demo: "https://drive.google.com/file/d/1rdKeaSh5QtqyK9Afdbee9NrSt29Xv0EH/view?usp=sharing",
    },
    images: { hero: "/images/projects/skyway-finder/hero.webp" },
  },
  {
    slug: "the-wild-oasis",
    title: "The Wild Oasis",
    category: "Cabin booking",
    summary: "Boutique cabin booking app with authentication, reservations, and interactive dashboards.",
    description:
      "Modern full-stack boutique cabin booking web application featuring authentication, reservation management, and interactive dashboards.",
    problem:
      "A boutique stay needs a simple way to manage cabins, reservations, guests, and the dashboard that ties them together.",
    solution:
      "Built a full-stack booking application with authentication, reservation management, and dashboard views.",
    role: "Developer",
    team: "Individual project",
    tech: [
      { category: "Application", items: ["Authentication", "Reservations", "Dashboards"] },
    ],
    challenges: [
      "Coordinating cabin availability with reservation state.",
      "Keeping dashboard views useful rather than decorative.",
    ],
    outcomes: [
      "Delivered a complete cabin booking experience.",
      "Included authenticated management views.",
    ],
    links: {
      github: "https://github.com/AnkitDeshpande/the-wild-oasis",
    },
    images: { hero: "/images/projects/the-wild-oasis/hero.webp" },
  },
  {
    slug: "crime-information-management-system",
    title: "Crime Information Management System",
    category: "Records management",
    summary: "Structured case tracking and secure record keeping for law enforcement data.",
    description:
      "Structured record-keeping and case-tracking system built to organize, query, and manage law enforcement data securely.",
    problem:
      "Case data needs to be organized, searchable, and manageable without losing structure or access discipline.",
    solution:
      "Built a record-keeping system for organizing, querying, and managing case information in one structured place.",
    role: "Developer",
    team: "Individual project",
    tech: [
      { category: "Application", items: ["Record keeping", "Case tracking", "Secure queries"] },
    ],
    challenges: [
      "Keeping case records structured and queryable.",
      "Handling sensitive information with clear access boundaries.",
    ],
    outcomes: [
      "Delivered a central place to organize and query case records.",
      "Kept case tracking workflows clear and consistent.",
    ],
    links: {
      github: "https://github.com/AnkitDeshpande/Crime-Information-Management-System",
    },
    images: { hero: "/images/projects/crime-information-management-system/hero.webp" },
  },
  {
    slug: "ai-job-search",
    title: "AI Job Search",
    category: "AI utility",
    summary: "Role matching and application tracking with AI-assisted discovery.",
    description:
      "AI-assisted job discovery utility engineered to streamline role matching and application tracking.",
    problem:
      "Job searching scatters role discovery and application tracking across too many places.",
    solution:
      "Built a utility that uses AI assistance to streamline role matching and keep application tracking in one place.",
    role: "Developer",
    team: "Individual project",
    tech: [
      { category: "Application", items: ["AI-assisted matching", "Application tracking"] },
    ],
    challenges: [
      "Turning free-form role preferences into useful matches.",
      "Keeping application status easy to update and review.",
    ],
    outcomes: [
      "Streamlined discovery and tracking into one workflow.",
      "Made role matching faster to iterate on.",
    ],
    links: {
      github: "https://github.com/AnkitDeshpande/ai-job-search",
    },
    images: { hero: "/images/projects/ai-job-search/hero.webp" },
  },
  {
    slug: "fast-react-pizza",
    title: "Fast React Pizza",
    category: "Food ordering",
    summary: "Responsive pizza ordering app with Redux cart state and priority order tracking.",
    description:
      "Responsive pizza ordering web application built with React, Redux Toolkit, and Tailwind CSS featuring dynamic cart state and priority order tracking.",
    problem:
      "A pizza order flow needs fast menu browsing, reliable cart state, and a clear way to follow priority orders.",
    solution:
      "Built a responsive ordering app with React, Redux Toolkit, and Tailwind CSS, including dynamic cart updates and priority order tracking.",
    role: "Developer",
    team: "Individual project",
    tech: [
      { category: "Frontend", items: ["React", "Redux Toolkit", "Tailwind CSS"] },
      { category: "Flow", items: ["Dynamic cart", "Priority orders"] },
    ],
    challenges: [
      "Keeping cart and order state predictable as items change.",
      "Making priority order status clear at a glance.",
    ],
    outcomes: [
      "Delivered a responsive ordering interface.",
      "Implemented dynamic cart state and priority tracking.",
    ],
    links: {
      github: "https://github.com/AnkitDeshpande/fast-react-pizza",
    },
    images: { hero: "/images/projects/fast-react-pizza/hero.webp" },
  },
];

const comingSoonProject: Project = {
  slug: "more-projects-coming-soon",
  title: "More Projects Coming Soon",
  category: "In progress",
  summary: "Placeholder for upcoming backend architecture and full-stack utilities.",
  description:
    "Placeholder indicator highlighting ongoing development of upcoming backend architecture and full-stack utilities.",
  problem: "The portfolio should show that more work is on the way without inventing a project that does not exist yet.",
  solution: "A simple coming-soon card that points to the full GitHub repository list.",
  role: "",
  team: "",
  tech: [],
  challenges: [],
  outcomes: [],
  links: {
    github: "https://github.com/AnkitDeshpande?tab=repositories",
  },
  images: {},
  placeholder: true,
};

export const portfolioProjects: Project[] = [...projects, comingSoonProject];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
