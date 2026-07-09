import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { Section, SectionHeader } from "./Section";
import resumeImg from "@/assets/resume-preview.jpg";
import { RESUME_URL } from "@/data/portfolio";

export default function Resume() {
  return (
    <Section id="curriculo" className="bg-gradient-to-b from-transparent via-secondary/40 to-transparent">
      <SectionHeader eyebrow="Currículo" title="Meu Currículo" />
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/20 to-link/10 blur-2xl" />
          <div className="relative rounded-3xl overflow-hidden border border-border bg-white shadow-card">
            <img
              src={resumeImg}
              alt="Preview do currículo"
              loading="lazy"
              width={1024}
              height={1024}
              className="w-full h-auto"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white/70 backdrop-blur px-3 py-1 text-xs font-semibold text-primary">
            <FileText size={14} />
            Perfil profissional
          </div>
          <h3 className="mt-4 text-2xl sm:text-3xl font-black text-foreground">
            Pronto para novos desafios
          </h3>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Desenvolvedor com formação em IoT e sólida experiência em
            desenvolvimento web moderno. Domino o ciclo completo — do design da
            interface à API — e priorizo código limpo, performance e boa
            experiência do usuário.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {[
              "Front-end com React, TypeScript e Tailwind CSS",
              "Back-end com Node.js, Python, Flask e Django",
              "Bancos de dados relacionais e Firebase",
              "Integração com APIs REST e serviços em nuvem",
            ].map((l) => (
              <li key={l} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                <span>{l}</span>
              </li>
            ))}
          </ul>

          <motion.a
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={RESUME_URL}
            download
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-4 text-base font-semibold text-primary-foreground hover:bg-primary-hover transition-colors shadow-[var(--shadow-glow)]"
          >
            <Download size={20} />
            Baixar Currículo (PDF)
          </motion.a>
        </motion.div>
      </div>
    </Section>
  );
}
