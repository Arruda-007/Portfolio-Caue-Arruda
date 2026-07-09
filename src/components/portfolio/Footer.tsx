import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white/50 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="text-sm font-semibold text-foreground">© 2026 Cauê Arruda</div>
          <div className="text-xs text-muted-foreground mt-1">
            Desenvolvido com React + TypeScript + Tailwind CSS
          </div>
        </div>

        <motion.a
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          href="#home"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-xs font-semibold text-foreground hover:border-primary hover:text-primary transition-colors shadow-soft"
        >
          <ArrowUp size={14} /> Voltar ao topo
        </motion.a>
      </div>
    </footer>
  );
}
