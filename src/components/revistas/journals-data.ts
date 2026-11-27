import r1 from "@/assets/revistas/revista-1.jpg.asset.json";
import r2 from "@/assets/revistas/revista-2.jpg.asset.json";
import r3 from "@/assets/revistas/revista-3.jpg.asset.json";
import r4 from "@/assets/revistas/revista-4.jpg.asset.json";
import r5 from "@/assets/revistas/revista-5.jpg.asset.json";
import r6 from "@/assets/revistas/revista-6.jpg.asset.json";
import r7 from "@/assets/revistas/revista-7.jpg.asset.json";
import r8 from "@/assets/revistas/revista-8.jpg.asset.json";
import r9 from "@/assets/revistas/revista-9.jpg.asset.json";
import r10 from "@/assets/revistas/revista-10.jpg.asset.json";

export type Journal = {
  title: string;
  area: string;
  description: string;
  cover: string;
  /** Dominant cover color — drives the slide's gradient */
  tone: string;
  href: string;
};

// Provisional link until the user sends each journal's URL
const BASE = "https://revistascientificas.cuc.edu.co/";

export const journals: Journal[] = [
  { title: "La Casa del Maestro", area: "Educación", description: "Revista de educación que divulga experiencias, reflexiones e investigaciones sobre la práctica docente.", cover: r1.url, tone: "oklch(0.3 0.05 200)", href: BASE },
  { title: "Journal of Applied Cognitive Neuroscience", area: "Neurociencia", description: "Investigación aplicada en neurociencia cognitiva, comportamiento y procesos mentales.", cover: r2.url, tone: "oklch(0.67 0.06 220)", href: BASE },
  { title: "CESTA", area: "Computación y electrónica", description: "Journal of Computer and Electronic Sciences: Theory and Applications.", cover: r3.url, tone: "oklch(0.33 0.17 265)", href: BASE },
  { title: "LADEE", area: "Energía y ambiente", description: "Publicación sobre desarrollo energético, sostenibilidad y medio ambiente.", cover: r4.url, tone: "oklch(0.7 0.12 230)", href: BASE },
  { title: "INGE CUC", area: "Ingeniería", description: "Revista de ingeniería con aportes científicos y tecnológicos de alto impacto.", cover: r5.url, tone: "oklch(0.35 0.13 10)", href: BASE },
  { title: "Económicas CUC", area: "Economía", description: "Estudios en economía, administración y ciencias empresariales.", cover: r6.url, tone: "oklch(0.36 0.1 275)", href: BASE },
  { title: "Módulo Arquitectura CUC", area: "Arquitectura", description: "Arquitectura, urbanismo y diseño desde una perspectiva investigativa.", cover: r7.url, tone: "oklch(0.75 0.03 190)", href: BASE },
  { title: "Jurídicas CUC", area: "Derecho", description: "Investigación jurídica y socio-jurídica para la comunidad académica.", cover: r8.url, tone: "oklch(0.45 0.13 270)", href: BASE },
  { title: "Cultura, Educación y Sociedad", area: "Ciencias sociales", description: "Diálogo entre cultura, educación y sociedad desde la investigación.", cover: r9.url, tone: "oklch(0.52 0.09 195)", href: BASE },
  { title: "BILO", area: "Logística", description: "Boletín de Innovación, Logística y Operaciones.", cover: r10.url, tone: "oklch(0.45 0.1 240)", href: BASE },
];
