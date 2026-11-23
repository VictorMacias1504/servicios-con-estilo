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
    tag: "Revistas científicas",
    title: "Gestión de revistas científicas",
    description:
      "Acompañamos tu revista en todo su ciclo editorial: desde la recepción de manuscritos hasta su visibilidad en bases de datos de alto impacto.",
    features: [
      "Implementación y soporte en Open Journal Systems",
      "Gestión del proceso de evaluación por pares",
      "Asesoría para indexación y homologación",
      "Asignación de DOI y marcación de metadatos",
    ],
    image: revistas.url,
    imageAlt: "Escritorio editorial con revistas científicas y manuscritos en revisión",
  },
  {
    number: "02",
    tag: "Publicaciones",
    title: "Publicación y edición de contenidos",
    description:
      "Transformamos tu investigación en libros y obras académicas con estándares editoriales profesionales, en formato impreso y digital.",
    features: [
      "Corrección de estilo y ortotipográfica",
      "Diagramación y diseño de portadas",
      "Registro ISBN y depósito legal",
      "Publicación impresa y en formato digital",
    ],
    image: edicion.url,
    imageAlt: "Editor revisando pruebas impresas de un libro académico",
  },
  {
    number: "03",
    tag: "Investigación",
    title: "Asesoría y métricas científicas",
    description:
      "Medimos y potenciamos el alcance de tu producción científica con análisis bibliométricos y estrategias de visibilidad académica.",
    features: [
      "Análisis bibliométrico y de citación",
      "Perfiles ORCID, Google Scholar y Scopus",
      "Estrategias de difusión académica",
      "Informes de impacto personalizados",
    ],
    image: metricas.url,
    imageAlt: "Asesora explicando métricas de citación a un investigador",
  },
];
