import type {
  NavItem,
  Skill,
  Project,
  Education,
  Language,
  PersonalInfo,
} from "../types";

export const personalInfo: PersonalInfo = {
  name: "Yu Waddy Myint",
  title: "Software Engineer",
  tagline:
    "Aspiring Java Developer with strong foundations in Object-Oriented Programming, scalable application development, and relational databases.",
  email: "yuwaddy1010@gmail.com",
  phone: "+959 255 784 468",
  gender: "Female",
  dateOfBirth: "10 March 1999",
  relationshipStatus: "Single",
  githubUrl: "https://github.com/yuwaddymyint",
  linkedinUrl: "https://linkedin.com/in/yuwaddymyint",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skills: Skill[] = [
  { name: "Java", level: 90, icon: "FaJava", category: "programming" },
  { name: "HTML", level: 85, icon: "FaHtml5", category: "programming" },
  { name: "CSS", level: 80, icon: "FaCss3Alt", category: "programming" },
  {
    name: "JavaScript",
    level: 75,
    icon: "SiJavascript",
    category: "programming",
  },
  {
    name: "TypeScript",
    level: 70,
    icon: "SiTypescript",
    category: "programming",
  },
  {
    name: "Spring MVC",
    level: 80,
    icon: "SiSpring",
    category: "framework",
  },
  {
    name: "Spring Boot",
    level: 85,
    icon: "SiSpringboot",
    category: "framework",
  },
  {
    name: "JSP & Servlet",
    level: 75,
    icon: "SiServlet",
    category: "framework",
  },
  {
    name: "Spring Security",
    level: 70,
    icon: "SiSpringsecurity",
    category: "framework",
  },
  {
    name: "Spring WebSocket",
    level: 65,
    icon: "SiWebsocket",
    category: "framework",
  },
  { name: "React", level: 70, icon: "FaReact", category: "framework" },
  { name: "MySQL", level: 80, icon: "SiMysql", category: "database" },
  {
    name: "Team Collaboration",
    level: 90,
    icon: "FaUsers",
    category: "soft",
  },
  {
    name: "Problem Solving",
    level: 85,
    icon: "FaLightbulb",
    category: "soft",
  },
  {
    name: "Communication",
    level: 85,
    icon: "FaComments",
    category: "soft",
  },
  {
    name: "Time Management",
    level: 80,
    icon: "FaClock",
    category: "soft",
  },
  {
    name: "Logical Thinking",
    level: 90,
    icon: "FaBrain",
    category: "soft",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Cafe Management System",
    description:
      "A comprehensive cafe management system built as a group project, handling supplier management, ingredient ordering, invoicing, and sales tracking.",
    features: [
      "Managed supplier-related functions",
      "Ingredient ordering system",
      "Invoice voucher collection",
      "Voucher creation",
      "Sales and payment management",
    ],
    techStack: ["Java", "Spring Boot", "MySQL", "JSP", "Spring Security"],
    githubUrl: "https://github.com/yuwaddymyint/cafe-management",
    liveUrl: "#",
    image: "cafe",
  },
  {
    id: 2,
    title: "YouTube Project",
    description:
      "A solo project featuring a full YouTube-like application with complete frontend and backend implementation, designed and developed independently.",
    features: [
      "Designed and developed independently",
      "Full frontend implementation",
      "Complete backend architecture",
      "Video streaming functionality",
      "User authentication system",
    ],
    techStack: ["Java", "Spring Boot", "React", "MySQL", "Spring Security"],
    githubUrl: "https://github.com/yuwaddymyint/youtube-project",
    liveUrl: "#",
    image: "youtube",
  },
];

export const education: Education[] = [
  {
    institution: "Dagon University",
    degree: "1st Year Philosophy",
    period: "2018 - 2019",
    description:
      "Completed first year studies in Philosophy at Dagon University before pursuing a career in software engineering.",
  },
];

export const languages: Language[] = [
  { name: "English", proficiency: "Professional Working Proficiency" },
  { name: "Japanese (N5)", proficiency: "Elementary Proficiency" },
];

export const typingTexts: string[] = [
  "Software Engineer",
  "Java Developer",
  "Backend Developer",
  "Problem Solver",
];
