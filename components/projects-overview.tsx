import { ArrowRight, CalendarClock, CircleCheck } from "lucide-react"
import { PROJECTS } from "@/lib/site"

export function ProjectsOverview() {
  return (
    <section id="proyectos" className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-wider text-brand">
          Nuestros proyectos
        </span>
        <h2 className="mt-2 text-balance font-display text-3xl font-bold text-navy sm:text-4xl">
          Tres formas de vivir el campo
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Elige entre dos proyectos ya entregados, listos para estrenar, o
          reserva tu lote en nuestra nueva ciudadela club. Todos con lotes desde
          200 m².
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {PROJECTS.map((project) => {
          const entregado = project.status === "Entregado"
          return (
            <a
              key={project.id}
              href={`#${project.id}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    entregado
                      ? "bg-brand text-brand-foreground"
                      : "bg-navy text-navy-foreground"
                  }`}
                >
                  {entregado ? (
                    <CircleCheck className="h-3.5 w-3.5" />
                  ) : (
                    <CalendarClock className="h-3.5 w-3.5" />
                  )}
                  {project.statusDetail}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-semibold text-navy">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {project.tagline}
                </p>
                <p className="mt-3 text-sm font-medium text-foreground">
                  {project.lotSize}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Ver proyecto
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
