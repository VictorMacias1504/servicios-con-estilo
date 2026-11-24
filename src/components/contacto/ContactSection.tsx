import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contactInfo, serviceOptions } from "./contact-data";

const field =
  "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-edu-dark outline-none transition placeholder:text-muted-foreground/70 focus:border-edu-gold focus:ring-2 focus:ring-edu-gold/25";
const label = "mb-1.5 block text-xs font-semibold text-edu-dark";

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="bg-background text-edu-dark">
      <div className="mx-auto max-w-6xl px-5 py-7 sm:px-8 md:py-10 short:py-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Volver a servicios
        </a>

        <header className="mt-6 grid gap-4 border-b border-border pb-7 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-end md:pb-8 short:mt-4 short:pb-5">
          <div>
            <div className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-primary">
              <span className="h-px w-9 bg-primary" /> Contacto
            </div>
            <h1
              id="contacto-title"
              className="mt-3 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.03] tracking-tight short:text-[clamp(1.8rem,4vw,2.8rem)]"
            >
              Hablemos de tu <em className="font-medium text-primary">próxima</em> publicación
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:justify-self-end md:text-base">
            Resolvemos tus dudas sobre publicaciones, revistas científicas y asesorías editoriales.
          </p>
        </header>

        <div className="grid lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
          <aside aria-labelledby="canales-title" className="py-7 lg:pr-10 lg:py-8 short:py-5">
            <h2 id="canales-title" className="font-display text-lg font-bold">
              Canales directos
            </h2>
            <div className="mt-4 grid border-t border-border sm:grid-cols-3 lg:grid-cols-1">
              <a
                href={contactInfo.phoneHref}
                className="group flex gap-3 border-b border-border py-4 sm:pr-4 lg:pr-0"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Teléfono
                  </span>
                  <span className="mt-1 block text-sm font-bold transition group-hover:text-primary">
                    {contactInfo.phone}
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="group flex gap-3 border-b border-border py-4 sm:px-4 lg:px-0"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Correo
                  </span>
                  <span className="mt-1 block break-all text-sm font-bold transition group-hover:text-primary">
                    {contactInfo.email}
                  </span>
                </span>
              </a>
              <a
                href={contactInfo.mapsUrl}
                className="group flex gap-3 border-b border-border py-4 sm:pl-4 lg:pl-0"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Ubicación
                  </span>
                  <span className="mt-1 block text-sm font-bold leading-snug transition group-hover:text-primary">
                    {contactInfo.address}
                  </span>
                </span>
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{contactInfo.schedule}</p>
          </aside>

          <div className="border-t border-border py-7 lg:border-l lg:border-t-0 lg:py-8 lg:pl-10 short:py-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h2 className="font-display text-xl font-bold sm:text-2xl">Envíanos un mensaje</h2>
              <p className="text-xs text-muted-foreground">Te responderemos pronto.</p>
            </div>

            {sent ? (
              <div role="status" className="mt-6 flex items-start gap-3 rounded-md border border-edu-gold/50 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-edu-green" />
                <div>
                  <p className="font-semibold">¡Mensaje enviado!</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Gracias por escribirnos. Nuestro equipo editorial te contactará pronto.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-3 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-5 grid gap-x-4 gap-y-3 sm:grid-cols-2 short:mt-4">
                <div>
                  <label htmlFor="c-name" className={label}>Nombre completo</label>
                  <input id="c-name" required name="nombre" autoComplete="name" className={field} />
                </div>
                <div>
                  <label htmlFor="c-tel" className={label}>Teléfono</label>
                  <input
                    id="c-tel"
                    name="telefono"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+57 300 000 0000"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="c-mail" className={label}>Correo electrónico</label>
                  <input
                    id="c-mail"
                    required
                    name="correo"
                    type="email"
                    autoComplete="email"
                    placeholder="tu@correo.com"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="c-svc" className={label}>Servicio de interés</label>
                  <select id="c-svc" required name="servicio" defaultValue="" className={field}>
                    <option value="" disabled>Selecciona una opción</option>
                    {serviceOptions.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-msg" className={label}>Mensaje</label>
                  <textarea
                    id="c-msg"
                    required
                    name="mensaje"
                    rows={3}
                    placeholder="Cuéntanos en qué podemos ayudarte"
                    className={`${field} min-h-[5rem] resize-y short:min-h-[4rem]`}
                  />
                </div>
                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground sm:col-span-2">
                  <input required type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
                  <span>
                    Autorizo el tratamiento de mis datos según la{" "}
                    <a href="#" className="font-semibold text-primary underline-offset-2 hover:underline">
                      política de datos personales
                    </a>{" "}
                    (Ley 1581 de 2012).
                  </span>
                </label>
                <div className="sm:col-span-2">
                  <Button type="submit" variant="edu" size="ctaCompact">
                    Enviar mensaje <ArrowRight />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
