import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { journals } from "./journals-data";

const AUTOPLAY_MS = 7000;

export function JournalsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const dragStart = useRef<number | null>(null);
  const total = journals.length;
  const pad = (n: number) => String(n).padStart(2, "0");

  const goTo = useCallback((i: number) => {
    setIndex(((i % total) + total) % total);
    setCycle((c) => c + 1);
  }, [total]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => { dragStart.current = e.clientX; };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  };

  const current = journals[index] ?? journals[0]!;

  return (
    <section
      id="revistas"
      aria-labelledby="revistas-title"
      className="jr-bg relative overflow-hidden bg-background py-10 md:py-14"
      style={{ ["--jr-tone" as string]: current.tone }}
    >
      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          <span className="h-px w-10 bg-edu-gold" />
          Revistas científicas
        </div>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <h2 id="revistas-title" className="font-display text-[clamp(1.5rem,4vw,2.6rem)] font-bold leading-[1.08] tracking-tight text-edu-dark">
            Revistas que <em className="font-medium text-primary">divulgan</em> el conocimiento
          </h2>
          <p className="font-display text-sm font-bold tracking-widest text-edu-gray">
            <span className="text-primary">{pad(index + 1)}</span> / {pad(total)}
          </p>
        </div>

        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label="Revistas científicas"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          data-paused={paused}
          className="mt-6 touch-pan-y overflow-hidden rounded-xl bg-card shadow-edu-card outline-none ring-edu-gold focus-visible:ring-2"
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {journals.map((j, i) => (
              <article
                key={j.title}
                aria-roledescription="diapositiva"
                aria-label={`${pad(i + 1)} de ${pad(total)}: ${j.title}`}
                aria-hidden={i !== index}
                inert={i !== index}
                data-active={i === index}
                className="svc-slide grid w-full shrink-0 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
                style={{ ["--jr-tone" as string]: j.tone }}
              >
                <figure className="jr-cover-panel relative flex items-center justify-center p-6 md:p-8">
                  <a href={j.href} target="_blank" rel="noopener noreferrer" draggable={false} className="jr-cover block w-[min(52vw,15rem)] sm:w-full sm:max-w-[16rem]">
                    <img src={j.cover} alt={`Portada de la revista ${j.title}`} loading={i === 0 ? "eager" : "lazy"} draggable={false} className="aspect-[798/1034] w-full rounded-sm object-cover" />
                  </a>
                </figure>
                <div className="relative flex flex-col justify-center px-5 pb-6 pt-5 sm:px-7 md:px-10 md:py-8">
                  <span aria-hidden className="svc-ribbon absolute right-5 top-0 flex h-11 w-9 items-start justify-center bg-primary pt-2 font-display text-xs font-black text-primary-foreground md:right-8">
                    {pad(i + 1)}
                  </span>
                  <p className="svc-reveal text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-edu-gold">{j.area}</p>
                  <h3 className="svc-reveal mt-2 pr-10 font-display text-xl font-bold leading-tight text-edu-dark sm:text-2xl lg:text-3xl">{j.title}</h3>
                  <p className="svc-reveal mt-3 text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">{j.description}</p>
                  <div aria-hidden className="svc-reveal jr-rule mt-5 h-1 w-16 rounded-full" />
                  <div className="svc-reveal mt-5">
                    <Button asChild variant="edu" size="ctaCompact">
                      <a href={j.href} target="_blank" rel="noopener noreferrer">
                        Visitar revista <ArrowUpRight />
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-4 md:gap-6">
          <Button variant="eduRoundOutline" size="round" onClick={prev} aria-label="Revista anterior">
            <ChevronLeft />
          </Button>
          <div className="flex flex-wrap items-center justify-center gap-2" data-paused={paused}>
            {journals.map((j, i) => (
              <button
                key={j.title}
                onClick={() => goTo(i)}
                aria-label={`Ir a ${j.title}`}
                aria-current={i === index}
                className={cn(
                  "relative h-1 overflow-hidden rounded-full bg-edu-silver transition-all duration-500",
                  i === index ? "w-10" : "w-3 hover:bg-edu-gray sm:w-4",
                )}
              >
                {i === index && (
                  <span
                    key={cycle}
                    className="svc-progress absolute inset-0 rounded-full bg-edu-gold"
                    style={{ ["--svc-duration" as string]: `${AUTOPLAY_MS}ms` }}
                    onAnimationEnd={next}
                  />
                )}
              </button>
            ))}
          </div>
          <Button variant="eduRound" size="round" onClick={next} aria-label="Revista siguiente">
            <ChevronRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
