import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { Section, SectionHeader } from "./Section";
import { GITHUB_USERNAME } from "@/data/portfolio";

const items = [
  {
    icon: "📂",
    title: "Versionamento com Git",
    description:
      "Organização e controle de versões dos projetos utilizando Git e GitHub.",
  },
  {
    icon: "🌐",
    title: "Desenvolvimento Web",
    description:
      "Construção de aplicações web utilizando React, Angular, Flask, Node.js e outras tecnologias.",
  },
  {
    icon: "🧠",
    title: "Aprendizado Contínuo",
    description:
      "Estudo constante de novas tecnologias, arquitetura de software e boas práticas de desenvolvimento.",
  },
  {
    icon: "🚀",
    title: "Evolução Profissional",
    description:
      "Cada projeto representa um novo desafio superado e uma oportunidade de aprimorar minhas habilidades.",
  },
];

export default function GitHubStats() {
  return (
    <Section id="github">
      <SectionHeader
        title="Minha Jornada no GitHub"
        description="Utilizo o GitHub para versionar projetos, registrar minha evolução como desenvolvedor e compartilhar meu aprendizado."
      />

      {/* Descrição */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center mb-10"
      >
        <p className="text-muted-foreground leading-8">
          Ao longo da minha trajetória em Tecnologia da Informação, utilizo o
          GitHub como principal plataforma para armazenar, organizar e versionar
          meus projetos. Cada repositório representa uma etapa da minha evolução
          como desenvolvedor e do meu compromisso com o aprendizado contínuo.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.12,
            }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            className="rounded-3xl border border-border bg-white/70 backdrop-blur p-6 shadow-card hover:shadow-xl transition-all"
          >
            <div className="text-5xl mb-4">{item.icon}</div>

            <h3 className="text-xl font-bold mb-3">
              {item.title}
            </h3>

            <p className="text-muted-foreground leading-7">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Botão GitHub */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="flex justify-center mt-12"
      >
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3 text-white font-semibold transition-all hover:scale-105 hover:shadow-lg"
        >
          <Github size={20} />
          Ver meu GitHub
        </a>
      </motion.div>
    </Section>
  );
}