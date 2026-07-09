import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";
import { SKILLS, iconUrl } from "@/data/portfolio";

export default function Skills() {
  return (
    <Section id="habilidades">
      <SectionHeader
        eyebrow="Stack"
        title="Habilidades Profissionais"
        description="Tecnologias que utilizo no dia a dia para criar experiências web modernas."
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {SKILLS.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.03 }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="group relative rounded-2xl border border-border bg-white/70 backdrop-blur p-5 flex flex-col items-center gap-3 shadow-soft hover:shadow-card hover:border-primary/40 transition-all"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all" />
            <img
              src={iconUrl(s.icon)}
              alt={s.name}
              loading="lazy"
              className="h-10 w-10 object-contain transition-transform group-hover:scale-110 group-hover:rotate-3"
            />
            <span className="text-sm font-semibold text-foreground text-center">
              {s.name}
            </span>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
