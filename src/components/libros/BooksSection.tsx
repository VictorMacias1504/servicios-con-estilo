import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { bookRows, books, type Book } from "./books-data";

function BookCard({ book }: { book: Book }) {
  return (
    <a
      href={book.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${book.title} — ${book.author}. Abrir en el repositorio`}
      className="book-card group relative block w-[clamp(7.5rem,13vw,10.5rem)] shrink-0 outline-none"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-sm bg-edu-dark shadow-edu-card ring-edu-gold transition-transform duration-500 group-hover:-translate-y-2 group-focus-visible:ring-2">
        <img src={book.cover} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span aria-hidden className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-edu-dark/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-edu-red-deep/95 via-edu-red/60 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <p className="line-clamp-3 font-display text-xs font-bold leading-snug text-primary-foreground">{book.title}</p>
          <span className="mt-2 inline-flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-widest text-edu-gold">
            Ver libro <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </a>
  );
}

function LogoCard() {
  return (
    <div aria-hidden className="grid aspect-[2/3] w-[clamp(7.5rem,13vw,10.5rem)] shrink-0 place-items-center rounded-sm border border-edu-gold/60 bg-card p-3 shadow-edu-card">
      <div className="text-center">
        <span className="mx-auto grid h-10 w-10 place-items-center rounded-md bg-primary font-display text-xl font-black text-primary-foreground">E</span>
        <p className="mt-2 font-display text-lg font-black tracking-tight text-primary">EDUCOSTA</p>
        <p className="text-[0.5rem] font-bold uppercase tracking-wider text-edu-dark">Editorial Universitaria de la Costa</p>
      </div>
    </div>
  );
}

function Row({ items, reverse, withLogo }: { items: Book[]; reverse?: boolean; withLogo?: boolean }) {
  const half = Math.floor(items.length / 2);
  const track = (dup: boolean) => (
    <div className="flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6" aria-hidden={dup || undefined} inert={dup || undefined}>
      {items.map((b, i) => (
        <div key={b.id} className="contents">
          {withLogo && i === half && <LogoCard />}
          <BookCard book={b} />
        </div>
      ))}
    </div>
  );
  return (
    <div className="books-row flex overflow-hidden py-3">
      <div className={cn("books-track flex w-max", reverse && "books-track-reverse")}>
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}

export function BooksSection() {
  return (
    <section id="libros" aria-labelledby="libros-title" className="relative overflow-hidden bg-edu-paper py-14 md:py-20">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-cuc" />
      <div className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end md:px-8">
        <div>
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            <span className="h-px w-10 bg-edu-gold" /> Nuestro catálogo
          </div>
          <h2 id="libros-title" className="mt-3 font-display text-[clamp(1.6rem,4vw,2.9rem)] font-bold leading-[1.08] tracking-tight text-edu-dark">
            Libros que <em className="font-medium text-primary">transforman</em> el conocimiento
          </h2>
        </div>
        <div>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            Obras publicadas por EDUCOSTA, de acceso abierto. Pasa el cursor para detener el carrusel y haz clic en una portada para leerla.
          </p>
          <div className="mt-4 flex items-center gap-4">
            <Button asChild variant="edu" size="ctaCompact">
              <a href="https://repositorio.cuc.edu.co" target="_blank" rel="noopener noreferrer">Explorar el catálogo <ArrowUpRight /></a>
            </Button>
            <span className="font-display text-sm font-bold text-edu-dark"><span className="text-2xl text-edu-gold">{books.length}</span> títulos</span>
          </div>
        </div>
      </div>

      <div className="books-fade mt-8 md:mt-12">
        <Row items={bookRows[0]!} />
        <Row items={bookRows[1]!} reverse withLogo />
        <Row items={bookRows[2]!} />
      </div>
    </section>
  );
}
