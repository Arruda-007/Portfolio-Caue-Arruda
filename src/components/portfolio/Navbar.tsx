import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", to: "/" as const },
  { label: "Sobre", to: "/sobre" as const },
  { label: "Projetos", to: "/projetos" as const },
  { label: "Currículo", to: "/curriculo" as const },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5",
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between rounded-2xl transition-all duration-300",
          scrolled ? "glass shadow-soft py-2 px-4 sm:px-6" : "py-2",
        )}
      >
        <Link
          to="/"
          className="flex items-center gap-2 font-bold tracking-tight text-foreground"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground text-sm shadow-[var(--shadow-glow)]">
            CA
          </span>
          <span className="hidden sm:inline text-lg">Cauê Arruda</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              activeProps={{
                className:
                  "relative px-4 py-2 text-sm font-semibold text-primary after:content-[''] after:absolute after:left-4 after:right-4 after:-bottom-0.5 after:h-[2px] after:bg-primary",
              }}
              inactiveProps={{
                className:
                  "relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors after:content-[''] after:absolute after:left-4 after:right-4 after:-bottom-0.5 after:h-[2px] after:bg-primary after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden grid h-10 w-10 place-items-center rounded-xl border border-border bg-white/70"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mx-4 mt-2 glass rounded-2xl shadow-card p-3 flex flex-col"
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                activeProps={{ className: "px-4 py-3 rounded-xl text-sm font-semibold text-primary bg-secondary" }}
                activeOptions={{ exact: true }}
              >
                {l.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
