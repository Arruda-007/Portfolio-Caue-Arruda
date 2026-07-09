import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";
import { GITHUB_USERNAME } from "@/data/portfolio";

const u = GITHUB_USERNAME;

const cards = [
  {
    alt: "GitHub Stats",
    src: `https://github-readme-stats.vercel.app/api?username=${u}&show_icons=true&theme=transparent&hide_border=true&title_color=2563EB&icon_color=2563EB&text_color=111827`,
  },
  {
    alt: "Top Languages",
    src: `https://github-readme-stats.vercel.app/api/top-langs/?username=${u}&layout=compact&theme=transparent&hide_border=true&title_color=2563EB&text_color=111827`,
  },
  {
    alt: "Streak",
    src: `https://github-readme-streak-stats.herokuapp.com?user=${u}&theme=default&hide_border=true&background=FFFFFF00&ring=2563EB&fire=2563EB&currStreakLabel=2563EB`,
  },
];

export default function GitHubStats() {
  return (
    <Section id="github">
      <SectionHeader
        eyebrow="GitHub"
        title="Minha atividade no GitHub"
        description="Contribuições, linguagens e sequência de commits em tempo real."
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-border bg-white/70 backdrop-blur p-4 sm:p-6 shadow-card mb-6"
      >
        <img
          src={`https://ghchart.rshah.org/2563EB/${u}`}
          alt="GitHub Contribution Graph"
          loading="lazy"
          className="w-full h-auto"
        />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.alt}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-border bg-white/70 backdrop-blur p-5 shadow-soft hover:shadow-card transition-all flex items-center justify-center"
          >
            <img src={c.src} alt={c.alt} loading="lazy" className="w-full h-auto" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
