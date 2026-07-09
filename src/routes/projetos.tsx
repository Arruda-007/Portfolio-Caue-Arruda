import { createFileRoute } from "@tanstack/react-router";
import Projetos from "@/pages/Projetos";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Projetos — Cauê Arruda" },
      { name: "description", content: "Projetos desenvolvidos por Cauê Arruda com React, TypeScript, Node.js, Django e mais." },
    ],
  }),
  component: Projetos,
});
