import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/contacto/ContactSection";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto | EDUCOSTA" },
      {
        name: "description",
        content:
          "Comunícate con EDUCOSTA para resolver dudas sobre publicaciones, revistas científicas y asesorías editoriales.",
      },
      { property: "og:title", content: "Contacto | EDUCOSTA" },
      {
        property: "og:description",
        content: "Hablemos de tu próxima publicación. Encuentra los canales directos de EDUCOSTA y envíanos un mensaje.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <ContactSection />
    </main>
  );
}
