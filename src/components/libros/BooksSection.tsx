import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { ArrowUpRight, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { bookRows, books, featuredBookSlots, type Book } from "./books-data";

function BookCard({ book }: { book: Book }) {
  return (
    <a
      href={book.href}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      aria-label={`${book.title} — ${book.author}. Abrir en el repositorio`}
      className="group block w-[clamp(7.5rem,13vw,10.5rem)] shrink-0 outline-none"
    >
      <div className="aspect-[2/3] overflow-hidden rounded-sm bg-edu-dark shadow-edu-card ring-edu-gold transition-transform duration-500 group-hover:-translate-y-2 group-focus-visible:ring-2">
        <img src={book.cover} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover" />
      </div>
    </a>
  );
}

function FeaturedBookSlot({ number }: { number: string }) {
  return (
    <article className="relative flex items-center gap-4 overflow-hidden rounded-lg border border-edu-gold/60 bg-edu-white p-4 shadow-edu-gold md:gap-5 md:p-5">
      <div aria-hidden className="relative flex aspect-[2/3] w-20 shrink-0 items-center justify-center rounded-sm bg-edu-dark md:w-24">
        <div className="absolute inset-2 border border-edu-gold/50" />
        <Star className="h-8 w-8 fill-edu-gold text-edu-gold" />
        <span className="absolute bottom-3 text-[0.45rem] font-semibold uppercase tracking-[0.2em] text-edu-white">EDUCOSTA</span>
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-edu-gold">
          <Star className="h-3.5 w-3.5 fill-edu-gold" /> Selección editorial
        </div>
        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-edu-dark md:text-2xl">
          Libro estrella <span className="text-primary">{number}</span>
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
          Un lugar de honor para una obra esencial del catálogo.
        </p>
        <p className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-primary">Portada y enlace próximamente</p>
      </div>
    </article>
  );
}

const SPEED = 40; // px per second

function Row({ items, reverse }: { items: Book[]; reverse?: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const hover = useRef(false);
  const drag = useRef<{ x: number; o: number; moved: boolean } | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = (t - last) / 1000;
      last = t;
      const el = track.current;
      if (el) {
        const set = el.scrollWidth / COPIES;
        if (!hover.current && !drag.current && !reduce && !document.hidden) offset.current += (reverse ? -1 : 1) * SPEED * dt;
        offset.current = ((offset.current % set) + set) % set;
        el.style.transform = `translate3d(${-offset.current}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const vp = viewport.current;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        offset.current += e.deltaX;
      }
    };
    vp?.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      cancelAnimationFrame(raf);
      vp?.removeEventListener("wheel", onWheel);
    };
  }, [reverse]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, o: offset.current, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    offset.current = drag.current.o - dx;
  };
  const endDrag = () => {
    setTimeout(() => (drag.current = null), 0);
  };
  const onClickCapture = (e: MouseEvent) => {
    if (drag.current?.moved) e.preventDefault();
  };

  // Enough copies of the same row to fill wide screens; no book is shared between rows
  const copies = Array.from({ length: COPIES }, (_, c) => c);

  return (
    <div
      ref={viewport}
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => {
        hover.current = false;
        endDrag();
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onClickCapture={onClickCapture}
      className="books-fade cursor-grab touch-pan-y select-none overflow-hidden py-3 active:cursor-grabbing"
    >
      <div ref={track} className="flex w-max will-change-transform">
        {copies.map((c) => (
          <div key={c} className="flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6" aria-hidden={c > 0 || undefined} inert={c > 0 || undefined}>
            {items.map((book) => <BookCard key={book.id} book={book} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

const COPIES = 4;

export function BooksSection() {
  return (
    <section id="libros" aria-labelledby="libros-title" className="relative overflow-hidden bg-edu-white py-14 md:py-20">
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
            Obras publicadas por EDUCOSTA, de acceso abierto. Pasa el cursor para detener una fila, arrástrala para recorrerla y haz clic en una portada para leerla.
          </p>
          <div className="mt-4 flex items-center gap-4">
            <Button asChild variant="edu" size="ctaCompact">
              <a href="https://repositorio.cuc.edu.co" target="_blank" rel="noopener noreferrer">Explorar el catálogo <ArrowUpRight /></a>
            </Button>
            <span className="font-display text-sm font-bold text-edu-dark"><span className="text-2xl text-edu-gold">{books.length}</span> títulos</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-5 md:mt-10 md:px-8">
        <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-edu-dark">
          <Star className="h-4 w-4 fill-edu-gold text-edu-gold" /> Libros estrella
          <span aria-hidden className="h-px flex-1 bg-edu-gold/40" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredBookSlots.map((slot) => <FeaturedBookSlot key={slot.id} number={slot.number} />)}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl space-y-5 px-5 md:mt-10 md:space-y-6 md:px-8">
        <div className="overflow-hidden rounded-md border-2 border-primary bg-edu-white">
          <Row items={bookRows[0]!} />
        </div>
        <div className="overflow-hidden rounded-md border-2 border-primary bg-edu-white">
          <Row items={bookRows[1]!} reverse />
        </div>
      </div>
    </section>
  );
}
