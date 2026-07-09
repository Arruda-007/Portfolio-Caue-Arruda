import { motion } from "framer-motion";
import Projects from "@/components/portfolio/Projects";

export default function Projetos() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="pt-28"
    >
      <Projects />
    </motion.div>
  );
}
