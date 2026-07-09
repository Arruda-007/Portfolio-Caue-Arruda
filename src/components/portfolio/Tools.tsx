import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";
import { TOOLS, iconUrl } from "@/data/portfolio";

export default function Tools() {
  return (
    <Section id="ferramentas" className="bg-gradient-to-b from-transparent via-secondary/40 to-transparent">
      <SectionHeader
        eyebrow="Toolkit"
        title="Ferramentas que utilizo"
        description="Meu ambiente de desenvolvimento diário."
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {TOOLS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            whileHover={{ y: -6 }}
            className="group rounded-2xl bg-card text-card-foreground p-5 flex flex-col items-center gap-3 shadow-card hover:shadow-[var(--shadow-glow)] transition-all border border-white/5"
          >
            <div className="grid h-14 w-14 place-items-center rounded-xl bg-white/5 group-hover:bg-primary/20 transition-colors">
              <img
                src={iconUrl(t.icon)}
                alt={t.name}
                loading="lazy"
                className="h-8 w-8 object-contain transition-transform group-hover:scale-110"
              />
            </div>
            <span className="text-sm font-semibold text-center">{t.name}</span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
