import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Instagram, Mail, MessageCircle, CheckCircle2 } from "lucide-react";
import { Section, SectionHeader } from "./Section";
import { SOCIAL } from "@/data/portfolio";

const socials = [
  { icon: Github, href: SOCIAL.github, label: "GitHub" },
  { icon: Linkedin, href: SOCIAL.linkedin, label: "LinkedIn" },
  { icon: Instagram, href: SOCIAL.instagram, label: "Instagram" },
  { icon: MessageCircle, href: SOCIAL.whatsapp, label: "WhatsApp" },
  { icon: Mail, href: SOCIAL.email, label: "Email" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <Section id="contato">
      <SectionHeader
        eyebrow="Contato"
        title="Vamos conversar?"
        description="Estou aberto para oportunidades, projetos freelance e networking."
      />

      <div className="grid lg:grid-cols-5 gap-8">
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3 glass rounded-3xl p-6 sm:p-8 shadow-card space-y-4"
        >
          <div>
            <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
              Nome
            </label>
            <input
              required
              type="text"
              placeholder="Seu nome"
              className="mt-1.5 w-full rounded-xl border border-border bg-white/80 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
              Email
            </label>
            <input
              required
              type="email"
              placeholder="voce@email.com"
              className="mt-1.5 w-full rounded-xl border border-border bg-white/80 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground uppercase tracking-wider">
              Mensagem
            </label>
            <textarea
              required
              rows={5}
              placeholder="Como posso ajudar?"
              className="mt-1.5 w-full rounded-xl border border-border bg-white/80 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none"
            />
          </div>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors shadow-[var(--shadow-glow)]"
          >
            {sent ? (
              <>
                <CheckCircle2 size={18} /> Mensagem enviada!
              </>
            ) : (
              <>
                <Send size={16} /> Enviar mensagem
              </>
            )}
          </motion.button>
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2 rounded-3xl bg-card text-card-foreground p-6 sm:p-8 shadow-card flex flex-col"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold w-fit">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Disponível
          </div>
          <h3 className="mt-4 text-2xl font-bold">Conecte-se comigo</h3>
          <p className="mt-2 text-sm text-white/70 leading-relaxed">
            Disponível para oportunidades de estágio, desenvolvimento web,
            freelancer e novos desafios.
          </p>

          <div className="mt-6 grid grid-cols-5 gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -4, scale: 1.08 }}
                className="grid place-items-center aspect-square rounded-xl bg-white/5 hover:bg-primary text-white transition-all"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>

          <div className="mt-auto pt-6 border-t border-white/10 text-xs text-white/60 space-y-1">
            <div>São Paulo · Brasil</div>
            <div>Resposta em até 24h</div>
          </div>
        </motion.aside>
      </div>
    </Section>
  );
}
