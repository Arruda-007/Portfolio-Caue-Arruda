import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Section, SectionHeader } from "./Section";
import { PROJECTS } from "@/data/portfolio";

export default function Projects() {
  return (
    <Section id="projetos">
      <SectionHeader
        eyebrow="Trabalhos"
        title="Projetos"
        description="Uma seleção dos projetos que desenvolvi combinando design e código."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -8 }}
            className="group relative flex flex-col rounded-2xl overflow-hidden border border-border bg-white/80 backdrop-blur shadow-soft hover:shadow-card transition-all"
          >
            <div className="relative overflow-hidden aspect-[16/10]">
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-card/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-bold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                {p.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-secondary text-secondary-foreground px-2 py-0.5 text-[11px] font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex gap-2">
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
                >
                  <ExternalLink size={14} />
                  Demonstração
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  <Github size={14} />
                  GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
