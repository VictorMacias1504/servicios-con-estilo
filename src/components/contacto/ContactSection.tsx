import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contactInfo, serviceOptions } from "./contact-data";

const field =
  "peer w-full rounded-md border border-border bg-edu-paper px-3.5 pb-2 pt-5 text-sm text-edu-dark outline-none transition focus:border-edu-gold focus:bg-card focus:ring-2 focus:ring-edu-gold/30";
const label =
  "pointer-events-none absolute left-3.5 top-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-edu-gray peer-focus:text-primary";

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden bg-background">
      <div className="bg-cuc relative overflow-hidden pb-28 pt-8 text-primary-foreground md:pb-32 md:pt-10 short:pb-24 short:pt-6">
        <div aria-hidden className="bg-ruled absolute inset-0" />
        <span aria-hidden className="text-outline-gold pointer-events-none absolute -right-2 -top-4 select-none font-display text-[6rem] font-black leading-none opacity-20 md:text-[10rem]">@</span>
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <a href="#" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-4 py-1.5 text-xs font-semibold transition hover:border-edu-gold hover:text-edu-gold">
            <ArrowLeft className="h-3.5 w-3.5" /> Volver al inicio
          </a>
          <div className="mt-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-edu-gold">
            <span className="h-px w-10 bg-edu-gold" /> Canales de atención
          </div>
          <div className="mt-3 grid gap-2 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
            <h2 id="contacto-title" className="font-display text-[clamp(1.6rem,4.2vw,3rem)] font-bold leading-[1.05] tracking-tight">
              Conversemos sobre tu <em className="font-medium text-edu-gold">próxima</em> publicación
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-primary-foreground/80 md:text-base">
              ¿Tienes dudas sobre publicaciones, revistas científicas o asesorías? Escríbenos y te respondemos pronto.
            </p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto -mt-20 max-w-6xl px-4 pb-10 sm:px-5 md:-mt-24 md:px-8">
        <div className="grid overflow-hidden rounded-md bg-card shadow-edu-card lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          {/* Form */}
          <div className="relative p-5 sm:p-7 md:p-9 short:md:py-7">
            <span aria-hidden className="svc-ribbon absolute right-5 top-0 flex h-11 w-9 items-start justify-center bg-primary pt-2 text-primary-foreground md:right-8">
              <Mail className="h-4 w-4" />
            </span>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-edu-gold">Formulario</p>
            <h3 className="mt-1.5 pr-10 font-display text-xl font-bold text-edu-dark sm:text-2xl">Envíanos un mensaje</h3>

            {sent ? (
              <div role="status" className="mt-6 flex items-start gap-3 rounded-md border border-edu-gold/40 bg-edu-paper p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-edu-green" />
                <div>
                  <p className="font-semibold text-edu-dark">¡Mensaje enviado!</p>
                  <p className="mt-1 text-sm text-muted-foreground">Gracias por escribirnos. Nuestro equipo editorial te contactará pronto.</p>
                  <button onClick={() => setSent(false)} className="mt-3 text-sm font-semibold text-primary underline-offset-4 hover:underline">Enviar otro mensaje</button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-5 grid gap-3 sm:grid-cols-2 md:gap-4">
                <div className="relative"><input id="c-name" required name="nombre" placeholder=" " className={field} /><label htmlFor="c-name" className={label}>Nombre completo</label></div>
                <div className="relative"><input id="c-tel" name="telefono" type="tel" placeholder="+57 300 000 0000" className={field} /><label htmlFor="c-tel" className={label}>Teléfono</label></div>
                <div className="relative"><input id="c-mail" required name="correo" type="email" placeholder="tu@correo.com" className={field} /><label htmlFor="c-mail" className={label}>Correo electrónico</label></div>
                <div className="relative">
                  <select id="c-svc" required name="servicio" defaultValue="" className={field}>
                    <option value="" disabled>Selecciona una opción</option>
                    {serviceOptions.map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <label htmlFor="c-svc" className={label}>Servicio de interés</label>
                </div>
                <div className="relative sm:col-span-2">
                  <textarea id="c-msg" required name="mensaje" rows={3} placeholder="Cuéntanos en qué podemos ayudarte" className={`${field} min-h-[5.5rem] resize-y short:min-h-[4.5rem]`} />
                  <label htmlFor="c-msg" className={label}>Mensaje</label>
                </div>
                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground sm:col-span-2">
                  <input required type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
                  <span>Autorizo el tratamiento de mis datos según la <a href="#" className="font-semibold text-primary underline-offset-2 hover:underline">política de datos personales</a> (Ley 1581 de 2012).</span>
                </label>
                <div className="sm:col-span-2">
                  <Button type="submit" variant="edu" size="ctaCompact">Enviar mensaje <ArrowRight /></Button>
                </div>
              </form>
            )}
          </div>

          {/* Info + map */}
          <aside className="flex flex-col bg-edu-dark text-primary-foreground">
            <div className="grid gap-px bg-primary-foreground/10 sm:grid-cols-2 lg:grid-cols-1">
              <a href={contactInfo.phoneHref} className="group flex gap-3.5 bg-primary p-5 transition hover:bg-edu-red-hover md:p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-foreground/15"><Phone className="h-4.5 w-4.5" /></span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-bold">{contactInfo.phone}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-primary-foreground/80">{contactInfo.phoneNote}</span>
                </span>
              </a>
              <a href={`mailto:${contactInfo.email}`} className="group flex gap-3.5 bg-edu-dark p-5 transition hover:bg-edu-dark/90 md:p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-edu-gold/60 text-edu-gold"><Mail className="h-4.5 w-4.5" /></span>
                <span className="min-w-0">
                  <span className="block truncate font-display text-lg font-bold group-hover:text-edu-gold">{contactInfo.email}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-primary-foreground/70">{contactInfo.emailNote}</span>
                </span>
              </a>
            </div>
            <div className="relative min-h-[12rem] flex-1 border-t-2 border-edu-gold sm:min-h-[14rem]">
              <iframe title="Ubicación de EDUCOSTA" src={contactInfo.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0 grayscale-[0.35]" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-md bg-edu-dark/90 px-3 py-2 text-xs backdrop-blur">
                <span className="flex min-w-0 items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-edu-gold" /><span className="truncate">{contactInfo.address}</span></span>
                <a href={contactInfo.mapsUrl} target="_blank" rel="noreferrer" className="flex shrink-0 items-center gap-1 font-semibold text-edu-gold hover:underline">Abrir <ExternalLink className="h-3 w-3" /></a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
