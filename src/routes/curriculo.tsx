import { createFileRoute } from "@tanstack/react-router";
import Curriculo from "@/pages/Curriculo";

export const Route = createFileRoute("/curriculo")({
  head: () => ({
    meta: [
      { title: "Currículo — Cauê Arruda" },
      { name: "description", content: "Baixe o currículo profissional de Cauê Arruda." },
    ],
  }),
  component: Curriculo,
});
