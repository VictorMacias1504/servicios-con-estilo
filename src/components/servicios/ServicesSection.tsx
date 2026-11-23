import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { services } from "./services-data";

const AUTOPLAY_MS = 7000;

export function ServicesSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const dragStart = useRef<number | null>(null);
  const total = services.length;

  const goTo = useCallback(
    (i: number) => {
      setIndex(((i % total) + total) % total);
      setCycle((c) => c + 1);
    },
    [total],
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Pause autoplay when the tab is hidden
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  };

  const current = services[index] ?? services[0]!;

  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative bg-background">
      {/* Red band */}
      <div className="bg-cuc relative overflow-hidden pb-44 pt-16 text-primary-foreground md:pb-56 md:pt-20">
        <div aria-hidden className="bg-ruled absolute inset-0" />
        <span
          aria-hidden
          className="text-outline-gold pointer-events-none absolute -right-6 -top-10 select-none font-display text-[11rem] font-black leading-none opacity-20 md:text-[18rem]"
        >
          {current.number}
        </span>

        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-edu-gold">
            <span className="h-px w-10 bg-edu-gold" />
            Nuestros servicios
          </div>
          <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end">
            <h2
              id="servicios-title"
              className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
            >
              Servicios editoriales que <em className="font-medium text-edu-gold">impulsan</em> tu
              investigación
            </h2>
            <p className="max-w-md text-base leading-relaxed text-primary-foreground/80 md:text-lg">
              Te acompañamos en cada etapa: desde el manuscrito hasta el impacto de tu obra en la
              comunidad científica.
            </p>
          </div>

          {/* Service tabs */}
          <div role="tablist" aria-label="Servicios" className="mt-10 grid grid-cols-3 gap-2 md:gap-4">
            {services.map((s, i) => (
              <button
                key={s.number}
                role="tab"
                aria-selected={i === index}
                aria-controls={`servicio-${s.number}`}
                onClick={() => goTo(i)}
                className={cn(
                  "group flex min-w-0 flex-col items-start gap-1 border-t-2 pt-3 text-left transition-colors",
                  i === index
                    ? "border-edu-gold"
                    : "border-primary-foreground/20 hover:border-primary-foreground/60",
                )}
              >
                <span
                  className={cn(
                    "font-display text-sm font-black tracking-widest",
                    i === index ? "text-edu-gold" : "text-primary-foreground/60",
                  )}
                >
                  {s.number}
                </span>
                <span
                  className={cn(
                    "hidden truncate text-sm font-medium sm:block md:text-base",
                    i === index ? "text-primary-foreground" : "text-primary-foreground/60",
                  )}
                >
                  {s.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Carousel — one card per screen */}
      <div className="relative mx-auto -mt-32 max-w-6xl px-5 pb-20 md:-mt-40 md:px-8">
        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label="Servicios editoriales"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          data-paused={paused}
          className="touch-pan-y overflow-hidden rounded-md bg-card shadow-edu-card outline-none ring-edu-gold focus-visible:ring-2"
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {services.map((s, i) => (
              <article
                key={s.number}
                id={`servicio-${s.number}`}
                role="tabpanel"
                aria-roledescription="diapositiva"
                aria-label={`${s.number} de ${String(total).padStart(2, "0")}: ${s.title}`}
                aria-hidden={i !== index}
                inert={i !== index}
                data-active={i === index}
                className="svc-slide grid w-full shrink-0 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
              >
                {/* Photo */}
                <figure className="relative h-64 overflow-hidden bg-edu-dark sm:h-80 md:h-auto md:min-h-[34rem]">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading={i === 0 ? "eager" : "lazy"}
                    draggable={false}
                    className="svc-photo absolute inset-0 h-full w-full object-cover"
                  />
                  <div aria-hidden className="svc-photo-tone absolute inset-0" />
                  <div aria-hidden className="absolute inset-4 border border-edu-gold/60 md:inset-6" />
                  <span className="absolute left-7 top-7 rounded-sm bg-primary px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-primary-foreground md:left-10 md:top-10">
                    {s.tag}
                  </span>
                  <span
                    aria-hidden
                    className="text-outline-gold absolute bottom-4 left-7 font-display text-7xl font-black leading-none md:bottom-8 md:left-10 md:text-9xl"
                  >
                    {s.number}
                  </span>
                </figure>

                {/* Content */}
                <div className="relative flex flex-col justify-center bg-card px-6 pb-10 pt-14 md:px-12 md:py-14">
                  <span
                    aria-hidden
                    className="svc-ribbon absolute right-8 top-0 flex h-14 w-11 items-start justify-center bg-primary pt-3 font-display text-sm font-black text-primary-foreground md:right-12"
                  >
                    {s.number}
                  </span>

                  <p className="svc-reveal text-xs font-semibold uppercase tracking-[0.28em] text-edu-gold">
                    Servicio {s.number} / {String(total).padStart(2, "0")}
                  </p>
                  <h3 className="svc-reveal mt-3 font-display text-2xl font-bold leading-tight text-edu-dark md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="svc-reveal mt-4 leading-relaxed text-muted-foreground">{s.description}</p>
                  <ul className="svc-reveal mt-6 grid gap-3">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-edu-dark md:text-base">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-edu-gold/15 text-edu-gold">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div aria-hidden className="svc-reveal mt-8 h-px w-full bg-border" />
                  <div className="svc-reveal mt-6 flex flex-wrap gap-3">
                    <Button asChild variant="edu" size="cta">
                      <a href="#contacto">
                        Solicitar servicio <ArrowRight />
                      </a>
                    </Button>
                    <Button asChild variant="eduOutline" size="cta">
                      <a href={`#servicio-${s.number}`}>Ver detalles</a>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-center gap-5 md:gap-8">
          <Button variant="eduRoundOutline" size="round" onClick={prev} aria-label="Servicio anterior">
            <ChevronLeft />
          </Button>

          <div className="flex items-center gap-2" data-paused={paused}>
            {services.map((s, i) => (
              <button
                key={s.number}
                onClick={() => goTo(i)}
                aria-label={`Ir al servicio ${s.number}`}
                aria-current={i === index}
                className={cn(
                  "relative h-1.5 overflow-hidden rounded-full bg-edu-silver transition-all duration-500",
                  i === index ? "w-14" : "w-6 hover:bg-edu-gray",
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

          <Button variant="eduRound" size="round" onClick={next} aria-label="Servicio siguiente">
            <ChevronRight />
          </Button>
        </div>
        <p className="mt-3 text-center text-xs font-medium tracking-widest text-muted-foreground" aria-live="polite">
          {current.number} / {String(total).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}
