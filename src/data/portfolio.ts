export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "download" | "external";
  tooltip?: string;
}

export interface ProjectItem {
  number: string;
  slug: "agrivision" | "inventory";
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  tech: string[];
  links: ProjectLink[];
}

export interface StackCategory {
  category: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  description: string;
  metric: string;
  icon: "code" | "award" | "users";
}

export interface CertificationItem {
  title: string;
  issuer: string;
  tag: string;
}

/**
 * Configurable download URL for the AgriVision Android APK.
 * Replace "#" with your hosted release URL when ready.
 */
export const AGRIVISION_APK_URL = "#";

export const SITE_CONFIG = {
  name: "Zoha Ahmed",
  roleBadge: "Software Engineer · Backend & AI",
  headline: "Zoha Ahmed",
  subtitle:
    "Building scalable Java & Spring Boot backends, Python/FastAPI AI services, and full-stack applications. Focused on clean RESTful architecture, relational databases, and ML integration.",
  location: "Mumbai, Maharashtra, India",
  metaLine: "Mumbai, Maharashtra, India · BSc-IT (9.50 CGPA)",
  email: "ahmedzoha999@gmail.com",
  phone: "+91 9920704180",
  phoneHref: "tel:+919920704180",
  resumePath: "/ZohaAhmed_SoftwareEngineer.pdf",
  githubUsername: "Zohaa-Ahmed",
  githubUrl: "https://github.com/Zohaa-Ahmed",
  linkedinUrl: "https://linkedin.com/in/ZohaAhmed",
  url: "https://zoha-portfolio.vercel.app",
  year: 2026,
};

export const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;

export const MARQUEE_SKILLS: string[] = [
  "Java",
  "Spring Boot",
  "Spring Data JPA",
  "Python",
  "FastAPI",
  "TensorFlow",
  "Flutter",
  "RESTful APIs",
  "Microservices",
  "PostgreSQL",
  "MySQL",
  "SQLite",
  "JavaScript",
  "Git & GitHub",
  "Maven",
  "JUnit",
  "Mockito",
  "AWS AI & Cloud",
];

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    slug: "agrivision",
    title: "AgriVision — Full Stack Plant Disease Recognition App",
    category: "Final Year Project · Full-Stack & AI",
    summary:
      "A dual-service plant disease detection platform pairing a Java/Spring Boot backend for relational data and security with a Python/FastAPI inference engine serving a TensorFlow MobileNetV2 model to a Flutter mobile client.",
    highlights: [
      "Architected a dual-service backend ecosystem using Spring Boot (Java) for relational data management and user security alongside FastAPI (Python) for high-throughput model inference.",
      "Deployed a TensorFlow MobileNetV2 deep learning model for real-time classification across 16 crop disease categories from user image uploads.",
      "Secured database operations and request validation with Spring Data JPA and core authentication protocols.",
      "Built a cross-platform Flutter mobile interface with streamlined REST API payloads and async callbacks for low-latency inference.",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "TensorFlow",
      "Flutter",
      "SQL",
    ],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/Zohaa-Ahmed",
        kind: "github",
      },
      {
        label: "Download APK",
        href: AGRIVISION_APK_URL,
        kind: "download",
        tooltip: "APK release link configurable in src/data/portfolio.ts",
      },
    ],
  },
  {
    number: "02",
    slug: "inventory",
    title: "Enterprise Inventory Management Application",
    category: "Personal Project · Backend & Web",
    summary:
      "A multi-tier enterprise inventory management system built with Java and Spring Boot, delivering secure RESTful CRUD APIs, optimized MySQL persistence, and a responsive web interface.",
    highlights: [
      "Architected a multi-tier backend using Java, Spring Boot, and Spring MVC exposing secure, decoupled RESTful APIs for full CRUD lifecycle operations.",
      "Designed MySQL relational schemas with Spring Data JPA, optimizing entity relationships, keys, indexing, and data-access queries.",
      "Implemented centralized exception handling and request validation using Spring/Java Bean validation to minimize server-side failures.",
      "Developed a responsive HTML, CSS, and JavaScript frontend integrated directly with backend REST APIs.",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "MySQL",
      "Maven",
      "HTML/CSS/JS",
    ],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/Zohaa-Ahmed",
        kind: "github",
      },
    ],
  },
];

export const ABOUT_BIO = [
  "Software engineer specializing in backend architecture, RESTful microservices, and practical AI/ML integration. I focus on writing clean, testable services backed by thoughtful relational schema design.",
  "With hands-on experience across Java/Spring Boot, Python/FastAPI, TensorFlow model serving, and automated testing with JUnit and Mockito, I enjoy turning complex engineering requirements into reliable, maintainable systems.",
];

export const EDUCATION = {
  institution: "Mumbai University",
  degree: "Bachelor of Science in Information Technology (BSc-IT)",
  graduation: "June 2026",
  cgpa: "9.50",
};

export const STACK_CATEGORIES: StackCategory[] = [
  {
    category: "Languages",
    items: ["Java", "Python", "SQL", "Dart", "HTML", "CSS", "JavaScript"],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Servlets",
      "Flutter",
      "FastAPI",
      "TensorFlow",
    ],
  },
  {
    category: "API & Integration",
    items: [
      "RESTful APIs",
      "API Integration",
      "Microservices",
      "Postman",
      "JDBC",
    ],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "SQLite"],
  },
  {
    category: "DevOps & Testing",
    items: [
      "Git",
      "GitHub",
      "Maven",
      "Apache Tomcat",
      "JUnit",
      "Mockito",
      "Unit & Integration Testing",
      "Code Coverage",
    ],
  },
  {
    category: "Tools",
    items: ["IntelliJ IDEA", "Eclipse", "Spring Tool Suite (STS)", "VS Code"],
  },
  {
    category: "Core Concepts",
    items: [
      "RESTful API Design",
      "Microservices Architecture",
      "Relational Databases",
      "Machine Learning Integration",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "200+ LeetCode Problems Solved",
    description:
      "Consistent practice across Easy and Medium algorithmic challenges in Data Structures & Problem Solving.",
    metric: "DSA · Problem Solving",
    icon: "code",
  },
  {
    title: "3× Consecutive Debate Winner",
    description:
      "College-level debate champion demonstrating clear technical communication, public speaking, and critical thinking.",
    metric: "3× Champion",
    icon: "award",
  },
  {
    title: "Inter-Collegiate IT Fest Organizer",
    description:
      "Recognized for leadership, team coordination, and end-to-end event management.",
    metric: "Leadership",
    icon: "users",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Platform",
    tag: "AWS",
  },
  {
    title: "Introduction to Generative AI – Art of the Possible",
    issuer: "AWS Platform",
    tag: "AWS",
  },
  {
    title: "Fundamentals of Machine Learning & Artificial Intelligence",
    issuer: "AWS Platform",
    tag: "AWS",
  },
  {
    title: "Exploring Artificial Intelligence Use Cases and Applications",
    issuer: "AWS Platform",
    tag: "AWS",
  },
];
