import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";
import about from "@/assets/about-illustration.jpg";

export default function About() {
  return (
    <Section id="sobre">
      <SectionHeader eyebrow="Sobre mim" title="Um pouco da minha história" />
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            Sou <span className="text-foreground font-semibold">Cauê Arruda</span>,
            formado em Internet das Coisas (IoT) e graduando em Análise e
            Desenvolvimento de Sistemas.
          </p>
          <p>
            Tenho paixão por tecnologia, desenvolvimento web, criação de
            interfaces modernas e soluções que unem criatividade e eficiência.
          </p>
          <p>
            Atualmente busco oportunidades para crescer profissionalmente como
            desenvolvedor, sempre estudando novas tecnologias e aprimorando
            minhas habilidades.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4">
            {[
              { k: "2+", v: "Anos estudando" },
              { k: "20+", v: "Projetos" },
              { k: "18+", v: "Tecnologias" },
            ].map((s) => (
              <div
                key={s.v}
                className="rounded-2xl border border-border bg-white/70 backdrop-blur p-4 text-center shadow-soft"
              >
                <div className="text-2xl font-black text-primary">{s.k}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/20 to-link/10 blur-2xl" />
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-card">
            <img
              src={about}
              alt="Ilustração de tecnologia"
              loading="lazy"
              width={1024}
              height={1024}
              className="w-full h-auto"
            />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
