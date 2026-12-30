import type { HeroCarouselItem } from "@/components/ui/hero-carousel";

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface OrbitPanelContent {
  iconClass: "ic-g" | "ic-p" | "ic-o" | "ic-b" | "ic-k" | "ic-t";
  title: string;
  caption: string;
}

export interface ProjectTheme {
  /** Solid matte background color for the left card panel */
  solidBg: string;
  /** Solid accent color for the top pill badge */
  badgeBg: string;
}

export interface ProjectItem {
  title: string;
  kind: string;
  year: string;
  text: string;
  src: string;
  tags?: string[];
  href?: string;
  theme?: ProjectTheme;
}

export interface AboutItem {
  index: string;
  tag: string;
  title: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  brand: "Vatsal",
  fullName: "Vatsal Gurjar",
  role: "UI/UX Designer • Web & AI/ML Engineer • DevOps Enthusiast • Content Writer",
  location: "Indore, India",
  phoneDisplay: "+91 96694 34934",
  phoneHref: "tel:+919669434934",
  email: "vatsalmgurjar@gmail.com",
  emailHref: "mailto:vatsalmgurjar@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/vatsal-gurjar",
    github: "https://github.com/vatsalgurjar0309",
    instagram: "https://www.instagram.com/vatsal_gurjar_/",
  },
  portraitSrc: "/images/vatsal-portrait.png",
  navItems: [
    { label: "Achievements", href: "#achievements" },
    { label: "Work", href: "#work" },
    { label: "Overview", href: "#top", active: true },
    { label: "About", href: "#about" },
  ] as NavItem[],
  topCta: {
    label: "Let's talk",
    href: "#contact",
  },
  titleLine1: "Hi, I’m Vatsal",
  titleLine2: "beyond expectation.",
  subtitle:
    "UI/UX Designer, Web & AI/ML Engineer, and Content Writer —\ncrafting intelligent products from first word to production deploy.",
  primaryCta: {
    label: "Explore my work",
    href: "#work",
  },
  secondaryCta: {
    label: "Achievements",
    href: "#achievements",
  },
  badgeText: "DESIGN • CODE • AI/ML • DEVOPS —",
  leftCard: {
    titleLine1: "Design & Code",
    titleLine2: "in sync.",
    descriptionLine1: "UI/UX craft, web systems",
    descriptionLine2: "& tactile interfaces.",
  },
  rightCard: {
    titleLine1: "AI, Cloud & Words",
    titleLine2: "unified.",
    descriptionLine1: "ML models, DevOps pipelines",
    descriptionLine2: "& narrative clarity.",
  },
  bottomLeftTextLine1: "Designer, engineer, writer.",
  bottomLeftTextLine2: "One cohesive product mind.",
  bottomRightTextLine1: "Sharp craft.",
  bottomRightTextLine2: "Quiet confidence.",
  ringSeconds: 46,
  orbitCards: [
    { iconClass: "ic-g", title: "UI / UX", caption: "Human-first interfaces." },
    { iconClass: "ic-p", title: "Web Dev", caption: "Next.js, React & TypeScript." },
    { iconClass: "ic-o", title: "AI / ML", caption: "Models that think & assist." },
    { iconClass: "ic-b", title: "DevOps", caption: "CI/CD, Docker & cloud scale." },
    { iconClass: "ic-k", title: "Writing", caption: "Stories, copy & clarity." },
    { iconClass: "ic-t", title: "Systems", caption: "Architecture from 0 → 1." },
  ] as OrbitPanelContent[],
};

// Ordered strictly by priority:
// 1. 2nd Hackathon Win (SYNAPSE AI)
// 2. 1st Ideathon Win (SUSTAINOVA 2026 - NXTCharge)
// 3. 3rd Hackathon Win (CODESPIRE 4.0)
// 4. 1st Hackathon Win (Prompt 2 Product - kept last)
export const ACHIEVEMENTS_DATA: HeroCarouselItem[] = [
  {
    id: "synapse-ai",
    title: "SYNAPSE AI\nHackday",
    image: "/achievements/synapse-podium.jpg",
    objectPosition: "50% 24%",
    bgPosition: "50% 22%",
    credit: "TEAM EVOLVEX • 2ND RUNNER-UP.",
    meta: ["2ND RUNNER-UP", "AI NEXUS CLUB", "THE UNFINISHED WORLD"],
    accent: "#2f7bff",
    story: [
      "Team EVOLVEX secured 2nd Runner-Up at SYNAPSE AI — The Unfinished World Hackday, organized at Acropolis Institute, Indore.",
      "Some challenges test your technical skills, while others push you to think beyond what you believe is possible. Competing alongside talented teams turned brainstorming, rapid prototyping, and teamwork into an unforgettable podium finish.",
      "We came to complete the unfinished — and left with a trophy, real mentorship lessons, and momentum for what comes next.",
    ],
    credits: [
      { label: "Team EVOLVEX", value: "Vatsal Gurjar, Vibhav Shrivastav, Shreya Chouhan" },
      { label: "Mentor", value: "Yash Jain" },
      { label: "Organized By", value: "AI Nexus Club • Acropolis Institute, Indore" },
      { label: "Placement", value: "2nd Runner-Up" },
    ],
    gallery: [
      "/achievements/synapse-podium.jpg",
      "/achievements/synapse-pitch.jpg",
      "/achievements/synapse-badge.jpg",
      "/achievements/synapse-demo.jpg",
      "/achievements/synapse-build.jpg",
    ],
  },
  {
    id: "sustainova-2026",
    title: "SUSTAINOVA\n2026",
    image: "/achievements/sustainova-podium.jpg",
    objectPosition: "50% 25%",
    bgPosition: "50% 28%",
    credit: "NXTCHARGE • TEAM EVOLVEX.",
    meta: ["2ND RUNNER-UP", "SPECTRA CLUB", "EV ECOSYSTEM"],
    accent: "#16a34a",
    story: [
      "Team EvolveX secured 2nd Runner-Up at SUSTAINOVA 2026 — Ideathon, organized by the SPECTRA Club, Department of Computer Science & Engineering, Acropolis Institute of Technology and Research.",
      "We introduced NXTCharge — Your Neighborhood EV Charging Network, designed to solve one of the biggest hurdles in EV adoption: charging accessibility and availability by connecting existing public infrastructure with underutilized private chargers.",
    ],
    highlights: [
      "Public EV charging station discovery",
      "Neighborhood-based private charger sharing",
      "Location-based charging & route discovery",
      "Homeowner identity verification & safety",
      "Smart charging cost & range estimation",
      "Booking management, dispute resolution & network admin",
    ],
    credits: [
      { label: "Project", value: "NXTCharge — Neighborhood EV Network" },
      { label: "Team", value: "Team EvolveX" },
      { label: "Organized By", value: "SPECTRA Club, Dept. of CSE, AITR" },
      { label: "Placement", value: "2nd Runner-Up" },
    ],
    gallery: [
      "/achievements/sustainova-redbull.jpg",
      "/achievements/sustainova-mug.jpg",
      "/achievements/sustainova-podium.jpg",
      "/achievements/sustainova-certs.jpg",
    ],
  },
  {
    id: "codespire-4",
    title: "CODESPIRE\n4.0",
    image: "/achievements/codespire-cheque.jpg",
    objectPosition: "50% 22%",
    bgPosition: "50% 22%",
    bgFit: "framed",
    bgFrameHeight: 112,
    credit: "TEAM EVOLVEX • PROJECT HACKDAY.",
    meta: ["2ND RUNNER-UP", "GDG ON CAMPUS", "AITR INDORE"],
    accent: "#ff6b1a",
    story: [
      "Team EvolveX earned 2nd Runner-Up at CODESPIRE 4.0 — Project Hackday, organized by GDG On Campus AITR at Acropolis Institute of Technology and Research, Indore.",
      "CodeSpire 4.0 brought together product engineering, technical execution, live demonstrations, and rapid iteration based on direct judge feedback.",
    ],
    credits: [
      { label: "Team EvolveX", value: "Vatsal Gurjar, Yash Pathak, Yajurva Patel, Megh Sharma" },
      { label: "Judge", value: "Akshat Ghatiya" },
      { label: "Organized By", value: "GDG On Campus AITR" },
      { label: "Placement", value: "2nd Runner-Up" },
    ],
    gallery: [
      "/achievements/codespire-cheque.jpg",
      "/achievements/codespire-group.jpg",
      "/achievements/codespire-code.jpg",
    ],
  },
  {
    id: "prompt-2-product",
    title: "Prompt 2\nProduct",
    image: "/achievements/prompt2product-win.png",
    objectPosition: "50% 24%",
    bgPosition: "50% 24%",
    bgFit: "framed",
    bgFrameHeight: 100,
    credit: "TEAM AVENGERS • 1ST PLACE WINNER.",
    meta: ["1ST PLACE", "OCT 8, 2026", "CSIT × MLH"],
    accent: "#7b61ff",
    story: [
      "My first hackathon win — Team Avengers secured 1st Place at Prompt 2 Product — Hacktoberfest Hack Day, held at Acropolis Institute of Technology & Research, Indore on October 8, 2026.",
      "This milestone kicked off my hackathon journey: turning raw prompts into a working product under pressure through sharp collaboration and fast execution.",
    ],
    credits: [
      { label: "Team Avengers", value: "Vatsal Gurjar & Megh Sharma" },
      { label: "Judge", value: "Adeen Shukla" },
      { label: "Organized By", value: "CSIT AITR Student Chapter & Major League Hacking (MLH)" },
      { label: "Placement", value: "1st Place Winner" },
    ],
    gallery: ["/achievements/prompt2product-win.png"],
  },
];

// Ordered strictly by priority:
// 1. Nyaysetu Foundation
// 2. Sam's Gym
// 3. NXTCharge
// 4. Credit Risk Modelling System
// 5. Indore Smart City Portal
// 6. Wedding Manager
export const PROJECTS_DATA: ProjectItem[] = [
  {
    title: "Nyaysetu Foundation",
    kind: "Civic & Legal Tech",
    year: "2026",
    text: "Bilingual (English & Hindi) legal aid platform serving Madhya Pradesh—connecting communities with free, confidential assistance for land rights, agricultural disputes, and civil matters.",
    src: "/projects/nyaysetu-foundation.png",
    tags: ["UI/UX", "Bilingual EN/HI", "Legal Aid NGO"],
    theme: {
      solidBg: "#1b242c",
      badgeBg: "#d64522",
    },
  },
  {
    title: "Sam's Gym",
    kind: "Full-Stack Management",
    year: "2026",
    text: "End-to-end gym operations dashboard featuring live member tracking, expiry alerts, payment & transaction logs, membership plans, reminders, and QR-linked diet plans.",
    src: "/projects/sams-gym.png",
    tags: ["Dashboard", "Full-Stack", "QR & Diet Plans"],
    theme: {
      solidBg: "#182420",
      badgeBg: "#16803d",
    },
  },
  {
    title: "NXTCharge",
    kind: "EV Mobility Platform",
    year: "2026",
    text: "Community-powered neighborhood EV charging network linking drivers with public stations and verified private hosts—with QR/OTP verification, dispute safeguards, and solar-aware insights.",
    src: "/projects/nxt-charge.png",
    tags: ["Product Design", "Full-Stack", "EV & Solar"],
    theme: {
      solidBg: "#1e1f22",
      badgeBg: "#d94e24",
    },
  },
  {
    title: "Credit Risk Modelling System",
    kind: "AI / ML & Streamlit",
    year: "2025",
    text: "Loan approval & credit risk engine trained on 41,188 applications across 60 features (85.4% Random Forest accuracy vs. XGBoost & Logistic Regression) with real-time confidence scoring.",
    src: "/projects/credit-risk-modelling.png",
    tags: ["Python", "Scikit-learn", "XGBoost", "Streamlit"],
    theme: {
      solidBg: "#192130",
      badgeBg: "#2563eb",
    },
  },
  {
    title: "Indore Smart City Portal",
    kind: "Civic Web Concept",
    year: "2025",
    text: "Citizen-first portal concept for reporting local civic issues in Indore, pairing streamlined issue submission with a municipal tracking dashboard.",
    src: "/projects/indore-smart-city.png",
    tags: ["UI/UX", "Civic Tech", "Web App"],
    theme: {
      solidBg: "#231d1a",
      badgeBg: "#c94a1f",
    },
  },
  {
    title: "Wedding Manager",
    kind: "Luxury Brand & Showcase",
    year: "2025",
    text: "Editorial showcase website crafted for wedding planners and event management studios—featuring refined serif typography, service storytelling, and bespoke inquiry flows.",
    src: "/projects/wedding-manager.png",
    tags: ["UI/UX", "Editorial Web", "Brand Showcase"],
    theme: {
      solidBg: "#211c19",
      badgeBg: "#9a6f3b",
    },
  },
];

export const ABOUT_DATA = {
  eyebrow: "About Vatsal Gurjar",
  statement:
    "I’m Vatsal Gurjar — an engineer who thinks in systems, a designer who obsesses over feel, and a writer who believes every product is a story waiting to be understood. Across UI/UX, full-stack web, AI/ML, and DevOps, I build software that ships fast, scales cleanly, and earns trust — anchored in patience, curiosity, and God’s plan.",
  pillars: [
    {
      index: "01",
      tag: "Design & Story",
      title: "UI/UX & Content Writing",
      description:
        "Interfaces fall flat when the words don’t land. I pair visual hierarchy and prototyping with sharp, human writing so every screen speaks clearly.",
    },
    {
      index: "02",
      tag: "Full-Stack & AI",
      title: "Web Dev & AI / ML",
      description:
        "From React, Next.js, and TypeScript frontends to machine learning workflows and intelligent APIs, I turn ambitious concepts into fast software.",
    },
    {
      index: "03",
      tag: "Infrastructure",
      title: "DevOps & Reliability",
      description:
        "A great product has to hold up in production. I automate builds, containers, and cloud deployments so shipping feels calm and predictable.",
    },
    {
      index: "04",
      tag: "Perspective",
      title: "Craft Over Noise",
      description:
        "Based in Indore, India and collaborating anywhere — focused on thoughtful details, continuous learning, and work that leaves a lasting impression.",
    },
  ] as AboutItem[],
};
