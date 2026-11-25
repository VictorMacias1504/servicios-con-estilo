import revistas from "@/assets/servicio-revistas.jpg.asset.json";
import edicion from "@/assets/servicio-edicion.jpg.asset.json";
import metricas from "@/assets/servicio-metricas.jpg.asset.json";

export type Service = {
  number: string;
  tag: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    number: "01",
    tag: "Artículos",
    title: "Asesoría y redacción de artículos científicos",
    description: "Te acompañamos en la escritura de artículos con rigor metodológico y listos para postularse a revistas indexadas.",
    features: ["Estructura IMRyD y redacción académica", "Revisión de estilo y normas de citación", "Selección de la revista adecuada", "Respuesta a evaluadores"],
    image: revistas.url,
    imageAlt: "Escritorio editorial con revistas científicas",
  },
  {
    number: "02",
    tag: "Proyectos",
    title: "Asesoría y redacción de proyectos de investigación",
    description: "Formulamos contigo proyectos sólidos y competitivos para convocatorias institucionales y nacionales.",
    features: ["Planteamiento del problema y objetivos", "Diseño metodológico", "Presupuesto y cronograma", "Ajuste a términos de convocatoria"],
    image: metricas.url,
    imageAlt: "Asesora explicando métricas de citación a un investigador",
  },
  {
    number: "03",
    tag: "Revistas",
    title: "Producción y publicación de revistas académicas",
    description: "Gestionamos el ciclo editorial completo de tu revista, desde la recepción de manuscritos hasta su publicación.",
    features: ["Implementación en Open Journal Systems", "Gestión de evaluación por pares", "Diagramación y marcación XML", "Asignación de DOI"],
    image: revistas.url,
    imageAlt: "Escritorio editorial con revistas científicas",
  },
  {
    number: "04",
    tag: "Edición",
    title: "Edición de libros, cartillas, manuales y textos académicos",
    description: "Convertimos tu obra en una publicación profesional, impresa y digital, con estándares editoriales.",
    features: ["Corrección de estilo y ortotipográfica", "Diagramación y diseño de portadas", "Registro ISBN y depósito legal", "Publicación impresa y digital"],
    image: edicion.url,
    imageAlt: "Editor revisando pruebas impresas de un libro académico",
  },
  {
    number: "05",
    tag: "Seguimiento",
    title: "Asesoría y seguimiento a la producción académica y científica",
    description: "Acompañamos de forma continua a investigadores y grupos para fortalecer su producción científica.",
    features: ["Planes de producción por grupo", "Seguimiento de productos en curso", "Registro en CvLAC y GrupLAC", "Informes de avance"],
    image: metricas.url,
    imageAlt: "Asesora explicando métricas de citación a un investigador",
  },
  {
    number: "06",
    tag: "Indexación",
    title: "Asesoría en procesos de indexación en bases de datos de alto impacto",
    description: "Preparamos tu revista para ingresar y mantenerse en bases de datos y sistemas de indexación reconocidos.",
    features: ["Diagnóstico de requisitos", "Scopus, SciELO, DOAJ y Latindex", "Políticas editoriales y de ética", "Acompañamiento en la postulación"],
    image: revistas.url,
    imageAlt: "Escritorio editorial con revistas científicas",
  },
  {
    number: "07",
    tag: "Métricas",
    title: "Asesoría en el análisis y seguimiento de métricas de publicaciones científicas",
    description: "Medimos y potenciamos el alcance de tu producción con análisis bibliométricos y estrategias de visibilidad.",
    features: ["Análisis bibliométrico y de citación", "Perfiles ORCID, Google Scholar y Scopus", "Indicadores de impacto", "Informes personalizados"],
    image: metricas.url,
    imageAlt: "Asesora explicando métricas de citación a un investigador",
  },
];
