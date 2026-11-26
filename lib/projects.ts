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
    hero: string;
    screenshots: string[];
  };
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "book-my-bus",
    title: "Book My Bus",
    category: "Bus booking",
    summary: "Bus reservation portal with real-time availability, seat selection, and booking history.",
    description:
      "A full-stack bus reservation portal that lets travellers search routes, check availability, choose seats, complete secure payment, and revisit past tickets.",
    problem:
      "Booking a bus ticket means coordinating several connected steps: route choice, live availability, seat selection, payment, and ticket history. The portal brings those steps into one flow.",
    solution:
      "Built the portal with HTML, CSS, and JavaScript on the front end, and Java 17, Spring, Spring Boot, Hibernate, and MySQL on the back end. Added login/signup, real-time bus availability, route planning, seat selection, secure payment processing, and booking history.",
    role: "Full-stack developer",
    team: "Not specified",
    tech: [
      { category: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      { category: "Backend", items: ["Java 17", "Spring", "Spring Boot", "Hibernate"] },
      { category: "Database", items: ["MySQL"] },
    ],
    challenges: [
      "Keeping route, seat, payment, and ticket state consistent across the booking flow.",
      "Showing availability clearly enough for users to choose a seat without confusion.",
    ],
    outcomes: [
      "Shipped a working booking flow with login, route selection, seats, payment, and ticket history.",
      "Deployed a live demo on Netlify.",
    ],
    links: {
      live: "https://ankits-book-my-bus.netlify.app/",
      github: "https://github.com/AnkitDeshpande/Book-My-Bus",
    },
    images: {
      hero: "/images/projects/book-my-bus/hero.jpg",
      screenshots: [],
    },
    featured: true,
  },
  {
    slug: "wheel-estate",
    title: "Wheel Estate",
    category: "Car rental",
    summary: "Car rental system with vehicle inventory, reservations, secure payments, and flexible pricing.",
    description:
      "A car rental system that manages vehicle inventory, customer reservations, online payments, and flexible rental durations from a single repository.",
    problem:
      "Car rental operations need a clear way to present available vehicles, handle reservations, and support different rental durations and price points.",
    solution:
      "Built the rental flow with Java 17, Hibernate, and MySQL, covering vehicle selection, reservations, secure online payments, customer reviews, and ratings.",
    role: "Developer",
    team: "Not specified",
    tech: [
      { category: "Backend", items: ["Java 17", "Hibernate"] },
      { category: "Database", items: ["MySQL"] },
    ],
    challenges: [
      "Modelling vehicle inventory, rental durations, and reservations together.",
      "Keeping payment and reservation steps aligned.",
    ],
    outcomes: [
      "Delivered a working car rental flow with inventory, reservations, and payments.",
      "Recorded a demo video for the original portfolio.",
    ],
    links: {
      github: "https://github.com/AnkitDeshpande/Wheel-Estate",
      demo: "https://drive.google.com/file/d/1P0MRMwtH_fcKRHDzxVMpeUG_jbhINd2I/view?usp=sharing",
    },
    images: {
      hero: "/images/projects/wheel-estate/hero.jpg",
      screenshots: [],
    },
    featured: true,
  },
  {
    slug: "retro-walk",
    title: "Retro Walk",
    category: "Fashion storefront",
    summary: "Fashion storefront built in six days with cart updates, quantity controls, and coupon discounts.",
    description:
      "An individual project that selects trendy items from a variety of brands and groups them with its own products in a focused online storefront.",
    problem:
      "A small storefront still needs believable shopping mechanics: product browsing, price sorting, a cart that updates correctly, and a discount step.",
    solution:
      "Built the storefront with HTML, CSS, and JavaScript. Added login/signup, price sorting, add-to-cart, quantity changes with recalculated prices, and coupon discounts.",
    role: "Individual developer",
    team: "Individual project",
    duration: "6 days",
    tech: [{ category: "Frontend", items: ["HTML", "CSS", "JavaScript"] }],
    challenges: [
      "Keeping cart quantity and displayed price in sync.",
      "Applying coupon discounts without losing the original product price.",
    ],
    outcomes: [
      "Completed as an individual project in six days.",
      "Deployed a live demo on Netlify.",
    ],
    links: {
      live: "https://ankits-retro-walk.netlify.app/",
      github: "https://github.com/AnkitDeshpande/RetroWalk",
    },
    images: {
      hero: "/images/projects/retro-walk/hero.jpg",
      screenshots: [],
    },
    featured: true,
  },
  {
    slug: "fusion-wear",
    title: "Fusion Wear",
    category: "E-commerce",
    summary: "E-commerce site with user/admin authentication, session UUID validation, and secure payments.",
    description:
      "An online shopping experience for customers, with separate user and admin authentication and a secure payment step.",
    problem:
      "Customer and administrator actions need to be separated clearly, with validation that keeps each session tied to the right role.",
    solution:
      "Built the site with HTML, CSS, and JavaScript. Added user and admin authentication and validation using session UUIDs, plus a secure payment flow.",
    role: "Developer",
    team: "Not specified",
    tech: [{ category: "Frontend", items: ["HTML", "CSS", "JavaScript"] }],
    challenges: [
      "Separating user and admin flows without confusing the two sessions.",
      "Carrying session validation through the shopping and payment steps.",
    ],
    outcomes: [
      "Shipped separate user and admin flows with session UUID validation.",
      "Deployed a live demo on Netlify.",
    ],
    links: {
      live: "https://ankits-fusion-wear.netlify.app/",
      github: "https://github.com/AnkitDeshpande/Fusion-Wear",
    },
    images: {
      hero: "/images/projects/fusion-wear/hero.jpg",
      screenshots: [],
    },
    featured: true,
  },
  {
    slug: "skyway-finder",
    title: "SkyWay Finder",
    category: "Flight booking",
    summary: "Java console flight booking system with search, price comparison, reservations, and feedback.",
    description:
      "A Java-based flight booking system with a console interface for searching flights, comparing prices, making reservations, and leaving feedback.",
    problem:
      "Flight booking needs a straightforward way to browse inventory, filter options, compare prices, and complete a reservation.",
    solution:
      "Built the system with Java 17, MySQL, and Hibernate. Added login/signup, flight inventory, flight search and filtering, flight details and reservation, feedback, and ratings.",
    role: "Developer",
    team: "Not specified",
    tech: [
      { category: "Backend", items: ["Java 17", "Hibernate"] },
      { category: "Database", items: ["MySQL"] },
    ],
    challenges: [
      "Representing flight inventory and reservations in a console-driven flow.",
      "Connecting search, filters, booking details, and feedback in one system.",
    ],
    outcomes: [
      "Implemented the core flight booking flow in a console interface.",
      "Recorded a demo video for the original portfolio.",
    ],
    links: {
      github: "https://github.com/AnkitDeshpande/SkyWay-Finder",
      demo: "https://drive.google.com/file/d/1rdKeaSh5QtqyK9Afdbee9NrSt29Xv0EH/view?usp=sharing",
    },
    images: {
      hero: "/images/projects/skyway-finder/hero.jpg",
      screenshots: [],
    },
    featured: false,
  },
  {
    slug: "e-basket",
    title: "E-Basket (eBay Clone)",
    category: "Marketplace clone",
    summary: "Team-built eBay-style storefront with login, price sorting, cart, and coupons.",
    description:
      "A collaborative storefront inspired by eBay's fashion marketplace, built by a team of five in six days.",
    problem:
      "The team had to deliver a recognisable marketplace experience with the core shopping mechanics in a short sprint.",
    solution:
      "Worked in a five-person team using HTML, CSS, and JavaScript to deliver login/signup, price sorting, add-to-cart, and coupon-based discounts.",
    role: "Team member",
    team: "Team of 5",
    duration: "6 days",
    tech: [{ category: "Frontend", items: ["HTML", "CSS", "JavaScript"] }],
    challenges: [
      "Coordinating a shared codebase with five contributors.",
      "Keeping cart and coupon behaviour consistent across the catalogue.",
    ],
    outcomes: [
      "Delivered the marketplace clone in six days.",
      "Deployed a live demo on Netlify.",
    ],
    links: {
      live: "https://stellar-faloodeh-015224.netlify.app/",
      github: "https://github.com/AnkitDeshpande/E-Basket",
    },
    images: {
      hero: "/images/projects/e-basket/hero.jpg",
      screenshots: [],
    },
    featured: false,
  },
  {
    slug: "snake-and-apple",
    title: "Snake and Apple",
    category: "Java desktop game",
    summary: "Java Swing arcade game where the player controls a snake, eats apples, and grows longer.",
    description:
      "A desktop recreation of the classic arcade game, built with Java 17 and Swing UI for players who enjoy simple, familiar game mechanics.",
    problem:
      "Recreate the nostalgic snake arcade experience as a small desktop application with a clear interface.",
    solution:
      "Built the game with Java 17 and Swing UI. The player controls a snake that moves around the screen, consumes apples, and grows longer.",
    role: "Individual developer",
    team: "Not specified",
    tech: [
      { category: "Language", items: ["Java 17"] },
      { category: "UI", items: ["Swing UI"] },
    ],
    challenges: [
      "Keeping the board readable and responsive during play.",
      "Building the game loop and controls without a game engine.",
    ],
    outcomes: [
      "Delivered a playable desktop game with a clean interface.",
      "Source is available on GitHub.",
    ],
    links: {
      github: "https://github.com/AnkitDeshpande/Snake-and-Apple",
    },
    images: {
      hero: "/images/projects/snake-and-apple/hero.jpg",
      screenshots: [],
    },
    featured: false,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
