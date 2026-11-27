import c7116 from "@/assets/libros/libro-7116.jpg.asset.json";
import c1154 from "@/assets/libros/libro-1154.jpg.asset.json";
import c1956 from "@/assets/libros/libro-1956.jpg.asset.json";
import c1180 from "@/assets/libros/libro-1180.jpg.asset.json";
import c1174 from "@/assets/libros/libro-1174.jpg.asset.json";
import c1159 from "@/assets/libros/libro-1159.jpg.asset.json";
import c1169 from "@/assets/libros/libro-1169.jpg.asset.json";
import c1179 from "@/assets/libros/libro-1179.jpg.asset.json";
import c1176 from "@/assets/libros/libro-1176.jpg.asset.json";
import c4157 from "@/assets/libros/libro-4157.jpg.asset.json";

export type Book = { id: string; title: string; author: string; year: string; cover: string; href: string };

// Links come from the user's "Link de libros" spreadsheet (repositorio CUC)
export const books: Book[] = [
  { id: "7116", title: "Gestión de la convivencia", author: "Aura Cardozo", year: "2017", cover: c7116.url, href: "https://hdl.handle.net/11323/7116" },
  { id: "1154", title: "Proceso de justicia y paz. Evaluación y aportes en casos de pueblos indígenas", author: "Edwin Cortés y otros", year: "2017", cover: c1154.url, href: "https://hdl.handle.net/11323/1154" },
  { id: "1956", title: "¿Cómo estimular el desarrollo de competencias comunicativas?", author: "Lia Navarro y otros", year: "2010", cover: c1956.url, href: "https://hdl.handle.net/11323/1956" },
  { id: "1180", title: "Conceptos científicos en seguridad social en salud, en contexto globalización y Estado", author: "Jorge Restrepo y otros", year: "2017", cover: c1180.url, href: "https://hdl.handle.net/11323/1180" },
  { id: "1174", title: "Aspectos generales de la potestad punitiva del Estado", author: "Javier Merlano", year: "2017", cover: c1174.url, href: "https://hdl.handle.net/11323/1174" },
  { id: "1159", title: "El contrato de franquicia y su tratamiento en el derecho de la competencia en la unión europea", author: "Laura Carrasquilla y otros", year: "2017", cover: c1159.url, href: "https://hdl.handle.net/11323/1159" },
  { id: "1169", title: "Competencias ciudadanas para la formación integral en educación superior", author: "Alicia Álvarez y otros", year: "2017", cover: c1169.url, href: "https://hdl.handle.net/11323/1169" },
  { id: "1179", title: "Problemáticas en la judicialización de la violencia basada en género en el proceso penal especial de justicia y paz", author: "Alait Freja", year: "2017", cover: c1179.url, href: "https://hdl.handle.net/11323/1179" },
  { id: "1176", title: "Las buenas prácticas de gobierno corporativo en las empresas familiares y su impacto en la rentabilidad y la riqueza socioemocional", author: "Jorge Moreno y otros", year: "2017", cover: c1176.url, href: "https://hdl.handle.net/11323/1176" },
  { id: "4157", title: "La playa: instrucciones para el uso seguro", author: "Enzo Pranzini", year: "2017", cover: c4157.url, href: "https://hdl.handle.net/11323/4157" },
];

// Each book appears in only one of the two rows
export const bookRows = [books.slice(0, 5), books.slice(5)];

// The user will provide the two repository links and covers for these featured books
export const featuredBookSlots = [
  { id: "star-01", number: "01" },
  { id: "star-02", number: "02" },
];
