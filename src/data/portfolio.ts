// ─── Portfolio Data ──────────────────────────────────────────
// Centralized content for the entire portfolio.
// Edit this file to update any section without touching components.

export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
  type: "full-time" | "contract" | "intern" | "freelance";
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  github?: string;
  live?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

// ─── Hero Section
export const hero = {
  name: "Suraj Dhakal",
  title: "Backend Engineer :: Java :: Spring Boot",
  tagline:
    "Building secure, scalable backend systems and event-driven architectures from a terminal-inspired command line.",
  cta: {
    primary: { label: "View Projects", href: "#projects" },
    secondary: { label: "Contact Me", href: "#contact" },
  },
} as const;

// ─── About ───────────────────────────────────────────────────
export const about = {
  bio: `Backend developer with hands-on experience building production-grade systems using Java, Spring Boot, Spring Security, and event-driven architectures. I specialize in designing secure APIs, robust authentication flows, and scalable microservices. Currently working on core banking and mobile banking backends at Wow Finstack Nepal.`,
  highlights: [
    {
      title: "Secure System Design",
      description:
        "JWT authentication, RBAC, biometric verification, and encrypted API communication.",
      icon: "Shield",
    },
    {
      title: "Event-Driven Architecture",
      description:
        "Kafka-based distributed notification systems with retry mechanisms and dead-letter queues.",
      icon: "Zap",
    },
    {
      title: "API Development",
      description:
        "RESTful APIs with pagination, filtering, validation, and comprehensive error handling.",
      icon: "Code",
    },
  ],
} as const;

// Age 
export const age = 22;

// ─── Experience ──────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    company: "Wow Finstack Nepal",
    location: "Pokhara, Nepal",
    role: "Backend Developer",
    period: "Apr 2025 – Apr 2026",
    type: "full-time",
    highlights: [
      "Developed and maintained core banking, mobile banking, and notification system modules using Spring Boot",
      "Implemented secure JWT-based authentication with multi-tenant login and role-based access control (RBAC)",
      "Designed and integrated biometric (fingerprint) login using challenge-response mechanism",
      "Built asynchronous notification system for transaction events with Email and SMS alerts",
      "Contributed to card transaction settlement processing ensuring accuracy and reliability",
      "Integrated third-party digital document signing service with AWS storage and callback-based validation",
    ],
  },
  {
    company: "KairosWealth Singapore",
    location: "Remote",
    role: "Backend Developer",
    period: "Aug 2025 – Nov 2025",
    type: "contract",
    highlights: [
      "Implemented automated two-party digital signature workflows using Moxo platform",
      "Developed backend services for financial data processing and visualization (AUM graphs)",
      "Built and optimized RESTful APIs for secure data retrieval and financial dashboards",
    ],
  },
  {
    company: "NexCode Technologies",
    location: "Bharatpur, Nepal (Remote)",
    role: "Backend Developer Intern",
    period: "Apr 2024 – Aug 2024",
    type: "intern",
    highlights: [
      "Developed REST APIs using NestJS following scalable architecture patterns",
      "Handled request validation, routing, and business logic implementation.",
    ],
  },
];

// ─── Projects ────────────────────────────────────────────────
export const projects: Project[] = [
  {
    title: "AuthSphere",
    description:
      "Enterprise-grade Identity and Access Management (IAM) system with JWT-based authentication, refresh token rotation, biometric login, email verification, session management, and account security features including rate limiting and replay protection.",
    techStack: ["Java", "Spring Boot", "Spring Security", "JWT", "PostgreSQL"],
    github: "https://github.com/surajdhakal061",
    featured: true,
  },
  {
    title: "NotiMe",
    description:
      "Kafka-based distributed notification system with microservices architecture, email delivery with retry mechanisms, and Dockerized deployment. Features REST APIs with pagination, filtering, and reliable message processing.",
    techStack: ["Java", "Spring Boot", "Kafka", "Docker", "PostgreSQL", "SMTP"],
    github: "https://github.com/surajdhakal061",
    featured: true,
  },
  {
    title: "Second Opinion",
    description:
      "Brain tumor classification system achieving 96% accuracy using Vision Transformer (ViT) model. Full-stack application with React frontend and FastAPI backend for medical image analysis.",
    techStack: ["Python", "FastAPI", "React", "ViT", "TensorFlow"],
    github: "https://github.com/surajdhakal061",
  },
  {
    title: "BuyBye",
    description:
      "Full-stack e-commerce platform with user authentication, product catalog, shopping cart, and order management. Features Redux state management and MongoDB integration.",
    techStack: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Bootstrap"],
    github: "https://github.com/surajdhakal061",
  },
  {
    title: "E-Nirakshan",
    description:
      "Public road progress tracking and review application with text-to-speech and speech-to-text capabilities for infrastructure reporting and accessibility.",
    techStack: ["React Native", "FastAPI", "Python", "Speech-to-Text"],
    github: "https://github.com/surajdhakal061",
  },
];

// ─── Skills ──────────────────────────────────────────────────
export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    skills: [
      { name: "Java", icon: "Coffee" },
      { name: "Python", icon: "Terminal" },
      { name: "SQL", icon: "Database" },
      { name: "JavaScript", icon: "FileCode" },
    ],
  },
  {
    name: "Frameworks",
    skills: [
      { name: "Spring Boot", icon: "Zap" },
      { name: "Spring Security", icon: "ShieldCheck" },
      { name: "NestJS", icon: "Code" },
      { name: "React", icon: "Cpu" },
      { name: "Express", icon: "FastForward" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", icon: "GitBranch" },
      { name: "Linux", icon: "TerminalSquare" },
      { name: "Docker", icon: "Box" },
    ],
  },
  {
    name: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "Database" },
      { name: "MySQL", icon: "Database" },
      { name: "MongoDB", icon: "Database" },
    ],
  },
  {
    name: "Other",
    skills: [
      { name: "Data Analysis", icon: "BarChart" },
      { name: "REST API Design", icon: "Network" },
      { name: "Kafka", icon: "MessageSquare" },
    ],
  },
];

// ─── Contact & Social ────────────────────────────────────────
export const contact = {
  email: "surajdhakal061@gmail.com",
  phones: ["+977-9804549290", "+977-9768021207"],
  location: "Lalitpur, Nepal",
  social: {
    github: "https://github.com/surajdhakal061",
    linkedin: "https://www.linkedin.com/in/suraj-dhakal-a0978a282/",
  },
  cta: "Let's build something impactful together.",
} as const;

// ─── Currently Working On ────────────────────────────────────
export const currentlyWorkingOn = [
  {
    title: "Kafka & Event-Driven Systems",
    description: "Designing distributed notification and event pipelines for fintech applications.",
    icon: "Radio",
  },
  {
    title: "AI & Machine Learning",
    description: "Exploring deep learning for medical imaging and classification tasks.",
    icon: "Brain",
  },
  {
    title: "Backend Architecture",
    description: "Building scalable banking and financial system backends with Spring Boot.",
    icon: "Server",
  },
  {
    title: "Cloud and Devops",
    description: "Learning AWS services and Docker for modern application deployment and scalability.",
    icon: "Cloud",
  }

] as const;

// ─── Navigation ──────────────────────────────────────────────
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
