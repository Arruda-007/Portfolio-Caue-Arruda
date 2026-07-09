import bakery from "@/assets/project-bakery.jpg";
import movies from "@/assets/project-movies.jpg";
import converter from "@/assets/project-converter.jpg";
import rctech from "@/assets/project-rctech.jpg";
import django from "@/assets/project-django.jpg";
import landing from "@/assets/project-landing.jpg";

export const SOCIAL = {
  github: "https://github.com/cauearruda",
  linkedin: "https://linkedin.com/in/cauearruda",
  instagram: "https://instagram.com/cauearruda",
  email: "mailto:contato@cauearruda.dev",
  whatsapp: "https://wa.me/5500000000000",
};

export const GITHUB_USERNAME = "cauearruda";

export const RESUME_URL = "/curriculo-caue-arruda.pdf";

export const SKILLS = [
  { name: "HTML5", icon: "html5/html5-original.svg" },
  { name: "CSS3", icon: "css3/css3-original.svg" },
  { name: "JavaScript", icon: "javascript/javascript-original.svg" },
  { name: "TypeScript", icon: "typescript/typescript-original.svg" },
  { name: "React", icon: "react/react-original.svg" },
  { name: "Angular", icon: "angularjs/angularjs-original.svg" },
  { name: "Node.js", icon: "nodejs/nodejs-original.svg" },
  { name: "Python", icon: "python/python-original.svg" },
  { name: "Flask", icon: "flask/flask-original.svg" },
  { name: "Django", icon: "django/django-plain.svg" },
  { name: "Firebase", icon: "firebase/firebase-plain.svg" },
  { name: "MySQL", icon: "mysql/mysql-original.svg" },
  { name: "Git", icon: "git/git-original.svg" },
  { name: "GitHub", icon: "github/github-original.svg" },
  { name: "Bootstrap", icon: "bootstrap/bootstrap-original.svg" },
  { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
  { name: "REST API", icon: "swagger/swagger-original.svg" },
  { name: "Responsividade", icon: "css3/css3-original.svg" },
];

export const TOOLS = [
  { name: "VS Code", icon: "vscode/vscode-original.svg" },
  { name: "GitHub Desktop", icon: "github/github-original.svg" },
  { name: "Git", icon: "git/git-original.svg" },
  { name: "Figma", icon: "figma/figma-original.svg" },
  { name: "Postman", icon: "postman/postman-original.svg" },
  { name: "Firebase", icon: "firebase/firebase-plain.svg" },
  { name: "Android Studio", icon: "androidstudio/androidstudio-original.svg" },
  { name: "XAMPP", icon: "php/php-original.svg" },
  { name: "MySQL Workbench", icon: "mysql/mysql-original.svg" },
  { name: "AWS", icon: "amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "Visual Studio", icon: "visualstudio/visualstudio-plain.svg" },
  { name: "NPM", icon: "npm/npm-original-wordmark.svg" },
];

export const iconUrl = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

export type Project = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  demo: string;
  github: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Sistema Smart Bakery",
    description:
      "Plataforma completa de gestão para padarias com controle de estoque, vendas e relatórios em tempo real.",
    image: bakery,
    tech: ["React", "Node.js", "MySQL", "Tailwind"],
    demo: "#",
    github: "#",
  },
  {
    title: "Aplicativo de Filmes",
    description:
      "App de catálogo de filmes com integração à API do TMDB, favoritos e busca inteligente.",
    image: movies,
    tech: ["React", "TypeScript", "API REST"],
    demo: "#",
    github: "#",
  },
  {
    title: "Conversor Celsius/Fahrenheit",
    description:
      "Conversor minimalista de temperatura com interface responsiva e animações suaves.",
    image: converter,
    tech: ["JavaScript", "HTML5", "CSS3"],
    demo: "#",
    github: "#",
  },
  {
    title: "Site RC Tech",
    description:
      "Site institucional moderno para empresa de tecnologia, com seções animadas e SEO otimizado.",
    image: rctech,
    tech: ["React", "Tailwind", "Framer Motion"],
    demo: "#",
    github: "#",
  },
  {
    title: "Sistema Web em Django",
    description:
      "Painel administrativo com autenticação, CRUD completo e dashboard de métricas.",
    image: django,
    tech: ["Python", "Django", "PostgreSQL"],
    demo: "#",
    github: "#",
  },
  {
    title: "Landing Pages",
    description:
      "Coleção de landing pages responsivas focadas em conversão para diversos segmentos.",
    image: landing,
    tech: ["HTML5", "Tailwind", "JavaScript"],
    demo: "#",
    github: "#",
  },
];
