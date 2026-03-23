// ─── Portfolio Data ──────────────────────────────────────────
// Centralized content for the entire portfolio.
// Edit this file to update any section without touching components.

export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
  type: "full-time" | "contract" | "intern";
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

// ─── Hero ────────────────────────────────────────────────────
export const hero = {
  name: "Suraj Dhakal",
  title: "Backend Engineer | Java | Spring Boot",
  tagline:
    "Building secure, scalable backend systems and event-driven architectures.",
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

// ─── Experience ──────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    company: "Wow Finstack Nepal",
    location: "Pokhara, Nepal",
    role: "Backend Developer",
    period: "Apr 2025 – Present",
    type: "full-time",
    highlights: [
      "Building core banking & mobile banking backend infrastructure",
      "Implemented JWT authentication with role-based access control (RBAC)",
      "Designed and built biometric authentication system",
      "Developed notification system (Email/SMS) with event-driven architecture",
      "Built transaction settlement and reconciliation system",
      "Integrated AWS services and document signing workflows",
    ],
  },
  {
    company: "KairosWealth Singapore",
    location: "Remote",
    role: "Backend Developer",
    period: "Aug 2025 – Oct 2025",
    type: "contract",
    highlights: [
      "Automated two-party digital signature workflows using Moxo",
      "Built financial data visualization APIs for AUM graphs and dashboards",
      "Developed backend APIs powering client and advisor dashboards",
    ],
  },
  {
    company: "NexCode Technologies",
    location: "Pokhara, Nepal",
    role: "Frontend Developer Intern",
    period: "2024",
    type: "intern",
    highlights: [
      "Gained hands-on experience with React and modern frontend development",
      "Collaborated with backend teams on API integration",
    ],
  },
];

// ─── Projects ────────────────────────────────────────────────
export const projects: Project[] = [
  {
    title: "NotiMe",
    description:
      "Kafka-based distributed notification system with microservices architecture, email delivery with retry mechanisms, and Dockerized deployment. Features REST APIs with pagination and filtering.",
    techStack: ["Java", "Spring Boot", "Kafka", "Docker", "PostgreSQL"],
    github: "https://github.com/surajdhakal061",
    featured: true,
  },
  {
    title: "Second Opinion",
    description:
      "Brain tumor classification system achieving 96% accuracy using Vision Transformer (ViT) model. Full-stack application with React frontend and FastAPI backend.",
    techStack: ["Python", "FastAPI", "React", "ViT", "TensorFlow"],
    github: "https://github.com/surajdhakal061",
  },
  {
    title: "BuyBye",
    description:
      "Full-stack e-commerce platform with user authentication, product catalog, shopping cart, and order management.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/surajdhakal061",
  },
  {
    title: "E-Nirakshan",
    description:
      "Road condition tracking application with speech-to-text features for real-time infrastructure reporting.",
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
  phone: "+977-9804549290",
  location: "Pokhara, Nepal",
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
] as const;

// ─── Navigation ──────────────────────────────────────────────
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
