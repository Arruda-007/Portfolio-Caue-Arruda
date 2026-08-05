import bakery from "@/assets/project-bakery.jpg";
import movies from "@/assets/project-movies.jpg";
//import converter from "@/assets/project-converter.jpg";
import rctech from "@/assets/project-rctech.jpg";
import django from "@/assets/project-django.jpg";
//import landing from "@/assets/project-landing.jpg";
import novageracao from "@/assets/ng.png";
import rsports from "@/assets/rsports.png";
import val from "@/assets/val.png";
import brc from "@/assets/brc.png";
import cartaoaniversario from "@/assets/cartao-aniversario.jpg";
import visao from "@/assets/visao.png";



export const SOCIAL = {
  github: "https://github.com/Arruda-007",
  linkedin: "linkedin.com/in/caue-arruda-",
  instagram: "https://www.instagram.com/_arruda.dev?igsh=MXJ5MHN4ejByNDc4OA==",
};

export const GITHUB_USERNAME = "Arruda-007";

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
  { name: "Vite", icon: "vitejs/vitejs-original.svg" },
  { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
  { name: "Sass", icon: "sass/sass-original.svg" },
  { name: "Canva", icon: "canva/canva-original.svg" },
];

export const TOOLS = [
  { name: "VS Code", icon: "vscode/vscode-original.svg" },
  { name: "GitHub Desktop", icon: "github/github-original.svg" },
  { name: "Git", icon: "git/git-original.svg" },
  { name: "Figma", icon: "figma/figma-original.svg" },
  { name: "Vercel", icon: "vercel/vercel-original.svg" },
  { name: "Firebase", icon: "firebase/firebase-plain.svg" },
  { name: "Gemini", icon: "/icons/gemini.svg" },
  { name: "XAMPP", icon: "apache/apache-original.svg" },
  { name: "MySQL Workbench", icon: "mysql/mysql-original.svg" },
  { name: "AWS", icon: "amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "ChatGPT", icon: "/icons/openai.svg" },
  { name: "Claude", icon: "/icons/claude.svg" },
];

export const iconUrl = (icon: string) => {
  // Se for um ícone local (public/icons), retorna diretamente
  if (icon.startsWith("/")) {
    return icon;
  }

  // Caso contrário, continua usando o Devicon
  return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}`;
};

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
    tech: ["Python 3.12+", "Flask", "Pandas", "Chart.js", "HTML5 / CSS3 /    JavaScrip", "Google Gemini API"],
    demo: "https://bakery-manager-cz7c.onrender.com",
    github: "#",
  },
  {
    title: "Aplicativo de Filmes",
    description:
      "App de catálogo de filmes com integração à API do TMDB, favoritos e busca inteligente.",
    image: movies,
    tech: ["Angular", "Ionic", "TypeScript", "Firebase", "TMDB API"],
    demo: "https://re-cine-blond.vercel.app/home",
    github: "#",
  },
  {
    title: "BRC Suplementos",
    description:
      "Este projeto simula uma loja de suplementos, com páginas de produtos, cadastro e login de usuários.",
    image: brc,
    tech: ["JavaScript", "HTML5", "CSS3"],
    demo: "https://arruda-007.github.io/BRC-Suplementos/Paginas/Tela_inicial.html",
    github: "#",
  },
  {
    title: "Site RC Tech",
    description:
      "Site institucional moderno para empresa de tecnologia, com seções animadas e SEO otimizado.",
    image: rctech,
    tech: ["React", "Tailwind", "TypeScript"],
    demo: "https://rctech-developers.github.io/portifolio-rc-tech/",
    github: "#",
  },
 /* {
    title: "Sistema Web em Django",
    description:
      "Painel administrativo com autenticação, CRUD completo e dashboard de métricas.",
    image: django,
    tech: ["Python", "Django", "PostgreSQL"],
    demo: "#",
    github: "#",
  },*/
  {
    title: "Nova Geração",
    description:
      "Página oficial do Nova Geração FC, time amador de Fut7 do Rio de Janeiro",
    image: novageracao,
    tech: ["React", "Tailwind", "JavaScript"],
    demo: "https://nova-geracao.vercel.app/",
    github: "#",
  },
  {
    title: "Cartão Aniversário",
    description:
      "Cartão de Aniversario de um garoto de programa",
    image: cartaoaniversario,
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://arruda-007.github.io/Cart-o-anivers-rio/niver_maria/",
    github: "#",
  },
  {
    title: "R'Sports RJ",
    description:
      "A melhor loja de artigos esportivos do Brasil, onde você encontra manto do seu time do coração",
    image: rsports,
    tech: ["NuvemShop"],
    demo: "https://rsportsrj.com.br/",
    github: "#",
  },
  {
    title: "Val Fretes",
    description:
      "Transporte profissional para residências e empresas com segurança e confiança",
    image: val,
    tech: ["React", "Tailwind", "TypeScript"],
    demo: "https://val-fretes.vercel.app/",
    github: "#",
  },
  {
    title: "Visão Voluntaria",
    description:
      "Após 30 anos promovendo saúde no subúrbio do Rio de Janeiro, o Centro Médico Odontológico de Inhaúma se expandiu a fim de atender a população mais carente na área da oftalmologia. ",
    image: visao,
    tech: ["React", "Tailwind", "TypeScript"],
    demo: "https://projeto-visao-zeta.vercel.app/",
    github: "#",
  },
];
