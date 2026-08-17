import { MapPin, Ruler, CheckCircle2 } from "lucide-react"
import { LinkButton } from "@/components/link-button"

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-campo.png"
          alt="Vista aérea de un proyecto de lotes campestres con áreas verdes y casas de campo"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/70 to-navy/85" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-foreground ring-1 ring-brand/40">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Lotes para casa de campo desde 200 m²
          </span>

          <h1 className="mt-5 text-balance font-display text-4xl font-bold leading-tight text-navy-foreground sm:text-5xl lg:text-6xl">
            Tu casa de campo empieza con el lote correcto
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-navy-foreground/80 sm:text-lg">
            Te asesoro para elegir el lote ideal en nuestros tres proyectos
            campestres. Dos ya entregados y listos para estrenar, y una nueva
            ciudadela club en desarrollo. Agenda una visita guiada sin
            compromiso.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton
              href="#agendar"
              size="lg"
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              Agendar visita guiada
            </LinkButton>
            <LinkButton
              href="#proyectos"
              size="lg"
              variant="outline"
              className="border-navy-foreground/30 bg-transparent text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"
            >
              Ver proyectos
            </LinkButton>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Ruler, label: "Lotes desde", value: "200 m²" },
              { icon: CheckCircle2, label: "Proyectos entregados", value: "2 de 3" },
              { icon: MapPin, label: "Proyectos campestres", value: "3 zonas" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-navy-foreground/15 bg-navy-foreground/5 p-4 backdrop-blur-sm"
              >
                <stat.icon className="h-5 w-5 text-brand" />
                <dt className="mt-2 text-xs font-medium uppercase tracking-wide text-navy-foreground/70">
                  {stat.label}
                </dt>
                <dd className="font-display text-xl font-semibold text-navy-foreground">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
