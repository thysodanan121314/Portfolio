export type ProjectCategory = "Frontend" | "Backend" | "Full-Stack";

export interface SkillGroup {
  category: string;
  skills: string[];
  icon: "layout" | "server" | "database" | "tools";
}

export interface Project {
  number: string;
  title: string;
  description: string;
  technologies: string[];
  category: ProjectCategory;
  status?: string;
  visual: "commerce" | "api" | "team" | "expense";
  githubUrl?: string;
  demoUrl?: string;
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"],
    icon: "layout",
  },
  {
    category: "Backend Development",
    skills: ["PHP", "Laravel"],
    icon: "server",
  },
  {
    category: "Database",
    skills: ["MySQL", "PostgreSQL", "SQL"],
    icon: "database",
  },
  {
    category: "Development Tools",
    skills: ["Git", "GitHub", "VS Code", "XAMPP", "MySQL", "Postman", "Swagger", "pgAdmin 4"],
    icon: "tools",
  },
];

export const projects: Project[] = [
  {
    number: "01",
    title: "E-commerce Website",
    description:
      "A web-based store concept focused on product and category management, shopping cart functionality, and order management.",
    technologies: ["Laravel", "PHP", "MySQL"],
    category: "Full-Stack",
    visual: "commerce",
  },
  {
    number: "02",
    title: "Laravel RESTful API",
    description:
      "An e-commerce backend API covering authentication, product and category management, image uploads, and shopping workflows.",
    technologies: ["Laravel", "PHP", "MySQL", "Sanctum"],
    category: "Backend",
    status: "In progress",
    visual: "api",
  },
  {
    number: "03",
    title: "Team Application Backend",
    description:
      "A team-based application project focused on developing backend APIs and connecting application features to a database.",
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "Swagger"],
    category: "Backend",
    status: "In progress",
    visual: "team",
  },
  {
    number: "04",
    title: "Daily Expense Manager",
    description:
      "A personal application concept for recording daily expenses and exploring spending summaries by day, week, and month.",
    technologies: ["React.js", "Laravel API", "MySQL"],
    category: "Full-Stack",
    status: "Concept",
    visual: "expense",
  },
];

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
