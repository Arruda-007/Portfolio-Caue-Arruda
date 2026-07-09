import { createFileRoute } from "@tanstack/react-router";
import Sobre from "@/pages/Sobre";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre — Cauê Arruda" },
      { name: "description", content: "Conheça Cauê Arruda: formação, habilidades, ferramentas e atividade no GitHub." },
    ],
  }),
  component: Sobre,
});
