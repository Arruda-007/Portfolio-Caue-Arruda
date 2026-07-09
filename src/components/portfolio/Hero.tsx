import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { ArrowRight, Download, Github, Linkedin, Instagram, Mail, MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import profile from "@/assets/profile.jpg";
import { SOCIAL, RESUME_URL } from "@/data/portfolio";


const socials = [
  { icon: Github, href: SOCIAL.github, label: "GitHub" },
  { icon: Linkedin, href: SOCIAL.linkedin, label: "LinkedIn" },
  { icon: Instagram, href: SOCIAL.instagram, label: "Instagram" },
  { icon: Mail, href: SOCIAL.email, label: "Email" },
  { icon: MessageCircle, href: SOCIAL.whatsapp, label: "WhatsApp" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Ambient gradient blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-20 -left-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-link/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl w-full px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white/60 backdrop-blur px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Disponível para novos projetos
          </motion.span>

          <h1 className="mt-5 text-lg sm:text-xl text-muted-foreground font-medium">
            Olá, eu sou
          </h1>
          <h2 className="mt-2 text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.02] text-gradient">
            Cauê Arruda
          </h2>

          <div className="mt-4 text-xl sm:text-2xl font-semibold text-foreground min-h-[2.25rem]">
            <span className="text-muted-foreground font-medium">{"> "}</span>
            <span className="text-primary">
              <Typewriter
                words={[
                  "Desenvolvedor Web",
                  "Desenvolvedor Front-end",
                  "Desenvolvedor Back-end",
                  "Técnico em IoT",
                  "Designer de Interfaces",
                  "Freelancer",
                  "Criador de Soluções Digitais",
                ]}
                loop
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={40}
                delaySpeed={1600}
              />
            </span>
          </div>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            Sou apaixonado por tecnologia e desenvolvimento de software. Busco
            criar soluções modernas, eficientes e intuitivas, unindo design,
            programação e inovação para transformar ideias em projetos reais.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/projetos"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors shadow-[var(--shadow-glow)]"
              >
                Ver Projetos
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={RESUME_URL}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-white/70 backdrop-blur px-5 py-3 text-sm font-semibold text-foreground hover:bg-white transition-colors"
            >
              <Download size={16} />
              Download do Currículo
            </motion.a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                whileHover={{ y: -4, scale: 1.08 }}
                className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-white/70 backdrop-blur text-muted-foreground hover:text-primary hover:border-primary/50 hover:shadow-[var(--shadow-glow)] transition-all"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative animate-float">
            <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-primary/30 via-link/20 to-transparent blur-2xl" />
            <div className="relative">
              <div className="absolute inset-0 rounded-full animate-glow-pulse" />
              <img
                src={profile}
                alt="Foto de Cauê Arruda"
                width={1024}
                height={1024}
                className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem] object-cover rounded-full border-4 border-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)]"
                style={{
                  boxShadow:
                    "0 0 0 6px rgba(220,38,38,0.15), 0 0 40px rgba(220,38,38,0.35), 0 20px 60px -15px rgba(0,0,0,0.25)",
                }}
              />
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-10 glass rounded-2xl px-3 py-2 shadow-card text-xs font-semibold"
            >
              <span className="text-primary">{"</>"}</span> React + TS
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 bottom-14 glass rounded-2xl px-3 py-2 shadow-card text-xs font-semibold"
            >
              ⚡ IoT & Web
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
