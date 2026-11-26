import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { services } from "./services-data";

const AUTOPLAY_MS = 7000;

export function ServicesSection() {
  const [pos, setPos] = useState(0);
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const dragStart = useRef<number | null>(null);
  const total = services.length;

  const mod = (n: number) => ((n % total) + total) % total;
  const index = mod(pos);
  // Unbounded position: tabs show a sliding window of 3 that loops forever
  const goPos = useCallback((p: number) => {
    setPos(p);
    setStart((s) => (p > s + 2 ? p - 2 : p < s ? p : s));
    setCycle((c) => c + 1);
  }, []);
  const goTo = useCallback(
    (i: number) => {
      let d = mod(i - pos);
      if (d > total / 2) d -= total;
      goPos(pos + d);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pos, total, goPos],
  );
  const next = useCallback(() => goPos(pos + 1), [goPos, pos]);
  const prev = useCallback(() => goPos(pos - 1), [goPos, pos]);
  const windowTabs = [0, 1, 2].map((k) => ({ p: start + k, s: services[mod(start + k)]! }));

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
      <div className="bg-edu-night relative overflow-hidden pb-24 pt-8 text-primary-foreground md:pb-28 md:pt-12 short:pb-22 short:pt-7">
        <div aria-hidden className="bg-ruled absolute inset-0" />
        <span
          aria-hidden
          className="text-outline-gold pointer-events-none absolute -right-4 -top-6 select-none font-display text-[7rem] font-black leading-none opacity-20 md:text-[12rem]"
        >
          {current.number}
        </span>

        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-edu-gold">
            <span className="h-px w-10 bg-edu-gold" />
            Nuestros servicios
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end">
            <h2
              id="servicios-title"
              className="font-display text-[clamp(1.5rem,4vw,2.9rem)] font-bold short:text-[clamp(1.4rem,3.2vw,2.3rem)] leading-[1.08] tracking-tight"
            >
              Servicios editoriales que <em className="font-medium text-edu-gold">impulsan</em> tu
              investigación
            </h2>
            <p className="hidden max-w-md text-sm leading-relaxed text-primary-foreground/80 sm:block md:text-base short:md:text-sm max-md:short:hidden">
              Te acompañamos en cada etapa: desde el manuscrito hasta el impacto de tu obra en la
              comunidad científica.
            </p>
          </div>

          {/* Service tabs */}
          <div role="tablist" aria-label="Servicios" className="mt-5 grid grid-cols-3 gap-2 md:gap-4 short:mt-4">
            {windowTabs.map(({ p, s }) => {
              const i = p === pos ? index : -1;
              return (
              <button
                key={p}
                role="tab"
                aria-selected={i === index}
                aria-controls={`servicio-${s.number}`}
                onClick={() => goPos(p)}
                className={cn(
                  "svc-tab group flex min-w-0 flex-col items-start gap-1 border-t-2 pt-2 text-left transition-colors",
                  i === index
                    ? "border-edu-gold"
                    : "border-primary-foreground/20 hover:border-primary-foreground/60",
                )}
              >
                <span
                  className={cn(
                    "font-display text-xs font-black tracking-widest",
                    i === index ? "text-edu-gold" : "text-primary-foreground/60",
                  )}
                >
                  {s.number}
                </span>
                <span
                  className={cn(
                    "hidden max-w-full truncate text-sm font-medium sm:block",
                    i === index ? "text-primary-foreground" : "text-primary-foreground/60",
                  )}
                >
                  {s.title}
                </span>
              </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Carousel — one card per screen */}
      <div className="relative mx-auto -mt-16 max-w-6xl px-4 pb-8 sm:px-5 md:-mt-20 md:px-8">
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
                className="svc-slide grid w-full shrink-0 sm:min-h-[clamp(18rem,55svh,26rem)] sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
              >
                {/* Photo */}
                <figure className="relative h-[clamp(7rem,19svh,12rem)] overflow-hidden bg-edu-dark sm:h-auto">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    loading={i === 0 ? "eager" : "lazy"}
                    draggable={false}
                    className="svc-photo absolute inset-0 h-full w-full object-cover"
                  />
                  <div aria-hidden className="svc-photo-tone absolute inset-0" />
                  <div aria-hidden className="absolute inset-3 border border-edu-gold/60 md:inset-4" />
                  <span className="absolute left-6 top-6 rounded-sm bg-primary px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-primary-foreground md:left-8 md:top-8">
                    {s.tag}
                  </span>
                  <span
                    aria-hidden
                    className="text-outline-gold absolute bottom-4 left-6 font-display text-5xl font-black leading-none md:bottom-6 md:left-8 md:text-7xl lg:text-8xl"
                  >
                    {s.number}
                  </span>
                </figure>

                {/* Content */}
                <div className="relative flex flex-col justify-center bg-card px-5 pb-5 pt-6 sm:px-6 sm:py-6 md:px-9 md:py-7 lg:px-10 short:md:py-6">
                  <span
                    aria-hidden
                    className="svc-ribbon absolute right-5 top-0 flex h-11 w-9 items-start justify-center bg-primary pt-2 font-display text-xs font-black text-primary-foreground md:right-8"
                  >
                    {s.number}
                  </span>

                  <p className="svc-reveal text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-edu-gold">
                    Servicio {s.number} / {String(total).padStart(2, "0")}
                  </p>
                  <h3 className="svc-reveal mt-2 pr-10 font-display text-xl font-bold leading-tight text-edu-dark sm:text-2xl lg:text-3xl">
                    {s.title}
                  </h3>
                  <p className="svc-reveal mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground md:mt-3 lg:line-clamp-none md:text-[0.95rem] max-sm:short:line-clamp-2 short:md:text-sm">{s.description}</p>
                  <ul className="svc-reveal mt-3 grid gap-1.5 md:mt-4 md:gap-2 lg:grid-cols-2 lg:gap-x-5">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[0.8rem] leading-snug text-edu-dark md:text-sm">
                        <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-edu-gold/15 text-edu-gold">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div aria-hidden className="svc-reveal mt-4 h-px w-full bg-border md:mt-5 short:md:mt-4" />
                  <div className="svc-reveal mt-4 flex flex-wrap gap-2 md:gap-3">
                    <Button asChild variant="edu" size="ctaCompact">
                      <a href="#contacto">
                        Solicitar servicio <ArrowRight />
                      </a>
                    </Button>
                    <Button asChild variant="eduOutline" size="ctaCompact">
                      <a href={`#servicio-${s.number}`}>Ver detalles</a>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-4 flex items-center justify-center gap-4 md:mt-5 md:gap-6">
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
                  "relative h-1 overflow-hidden rounded-full bg-edu-silver transition-all duration-500",
                  i === index ? "w-12" : "w-5 hover:bg-edu-gray",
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
        <p className="sr-only" aria-live="polite">
          {current.number} / {String(total).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}
