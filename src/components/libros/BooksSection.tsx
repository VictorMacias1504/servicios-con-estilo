import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { bookRows, books, type Book } from "./books-data";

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

/* Brand badge (not a book): recreated from the EDUCOSTA logo */
function LogoBadge() {
  return (
    <div aria-label="EDUCOSTA, Editorial Universitaria de la Costa" role="img" className="flex aspect-[2/3] w-[clamp(7.5rem,13vw,10.5rem)] shrink-0 flex-col items-center justify-center gap-3 rounded-full border-2 border-edu-gold bg-card px-3 shadow-edu-gold">
      <svg viewBox="0 0 100 100" className="h-12 w-12 text-primary md:h-16 md:w-16" aria-hidden>
        <path fill="currentColor" fillRule="evenodd" d="M12 0h22v34a20 20 0 1 0 32 0V0h22a12 12 0 0 1 12 12v76a12 12 0 0 1-12 12H12A12 12 0 0 1 0 88V12A12 12 0 0 1 12 0Z M50 44a14 14 0 1 1 0 28a14 14 0 1 1 0-28Z" />
      </svg>
      <div className="text-center leading-none">
        <p className="font-display text-base font-medium tracking-tight text-primary md:text-xl">EDUCOSTA</p>
        <p className="mt-1 text-[0.45rem] uppercase tracking-wide text-primary md:text-[0.55rem]">Editorial Universitaria<br />de la Costa</p>
      </div>
    </div>
  );
}

const SPEED = 40; // px per second

function Row({ items, reverse, withLogo }: { items: Book[]; reverse?: boolean; withLogo?: boolean }) {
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

  const list = withLogo ? [...items.slice(0, 1), "logo" as const, ...items.slice(1)] : items;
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
      className="cursor-grab touch-pan-y select-none overflow-hidden py-3 active:cursor-grabbing"
    >
      <div ref={track} className="flex w-max will-change-transform">
        {copies.map((c) => (
          <div key={c} className="flex shrink-0 gap-4 pr-4 md:gap-6 md:pr-6" aria-hidden={c > 0 || undefined} inert={c > 0 || undefined}>
            {list.map((b) => (b === "logo" ? <LogoBadge key="logo" /> : <BookCard key={b.id} book={b} />))}
          </div>
        ))}
      </div>
    </div>
  );
}

const COPIES = 4;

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

      <div className="books-fade mt-8 md:mt-12">
        <Row items={bookRows[0]!} />
        <Row items={bookRows[1]!} reverse withLogo />
        <Row items={bookRows[2]!} />
      </div>
    </section>
  );
}
