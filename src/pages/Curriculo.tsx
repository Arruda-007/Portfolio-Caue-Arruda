import { motion } from "framer-motion";
import { Download } from "lucide-react";
import resumeImg from "@/assets/Curriculo portifolio.jpg";
import resumePdf from "@/assets/Curriculo Caue Arruda.pdf";

export default function Curriculo() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen pt-32 pb-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 flex flex-col items-center text-center">
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gradient">
          Meu Currículo
        </h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative mt-10 w-full"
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

        <motion.a
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          href={resumePdf}
          download
          className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground hover:bg-primary-hover transition-colors shadow-[var(--shadow-glow)]"
        >
          <Download size={20} />
          Baixar Currículo
        </motion.a>
      </div>
    </motion.section>
  );
}
