import { createFileRoute } from "@tanstack/react-router";

import { BooksSection } from "@/components/libros/BooksSection";
import { SectionDivider } from "@/components/shared/SectionDivider";
import { ServicesSection } from "@/components/servicios/ServicesSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Servicios editoriales y libros | EDUCOSTA" },
      {
        name: "description",
        content:
          "Gestión de revistas científicas, publicación y edición de contenidos, y asesoría en métricas científicas con EDUCOSTA.",
      },
      { property: "og:title", content: "Servicios editoriales y libros | EDUCOSTA" },
      {
        property: "og:description",
        content: "Servicios editoriales que impulsan tu investigación: revistas, publicaciones y métricas científicas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <ServicesSection />
      <SectionDivider />
      <BooksSection />
    </main>
  );
}
