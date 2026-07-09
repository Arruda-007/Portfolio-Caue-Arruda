import { motion } from "framer-motion";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Tools from "@/components/portfolio/Tools";
import GitHubStats from "@/components/portfolio/GitHubStats";

export default function Sobre() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="pt-28 space-y-8 sm:space-y-12"
    >
      <About />
      <Skills />
      <Tools />
      <GitHubStats />
    </motion.div>
  );
}
