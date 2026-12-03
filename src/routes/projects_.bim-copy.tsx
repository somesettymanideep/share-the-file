import { createFileRoute } from "@tanstack/react-router";
import SeaBimCopy from "@/components/SeaBimCopy";

export const Route = createFileRoute("/projects_/bim-copy")({
  head: () => ({
    meta: [
      { title: "BIM Services (Copy) | SEA – Studio for Eclectic Architecture" },
      {
        name: "description",
        content:
          "Intelligent BIM solutions integrating architecture, structure, and MEP for precision-driven project delivery by Studio for Eclectic Architecture.",
      },
      { property: "og:title", content: "BIM Services — Building the Future. Digitally." },
      {
        property: "og:description",
        content:
          "Architectural, Structural, and MEP BIM modeling, clash detection, 5D quantity take-off, Scan to BIM, and construction documentation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Oswald:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: SeaBimCopy,
});
