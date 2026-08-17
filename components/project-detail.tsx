import { CalendarClock, Check, CircleCheck, Ruler } from "lucide-react"
import { LinkButton } from "@/components/link-button"
import type { Project } from "@/lib/site"

export function ProjectDetail({
  project,
  reversed = false,
  gallery,
}: {
  project: Project
  reversed?: boolean
  gallery?: { src: string; alt: string }[]
}) {
  const entregado = project.status === "Entregado"

  return (
    <section
      id={project.id}
      className="scroll-mt-16 border-t border-border py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
        <div className={reversed ? "lg:order-2" : ""}>
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <img
              src={project.image || "/placeholder.svg"}
              alt={project.imageAlt}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
          {gallery && gallery.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-4">
              {gallery.map((img) => (
                <div
                  key={img.src}
                  className="overflow-hidden rounded-xl border border-border shadow-sm"
                >
                  <img
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={reversed ? "lg:order-1" : ""}>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              entregado
                ? "bg-accent text-accent-foreground"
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

          <h2 className="mt-4 text-balance font-display text-3xl font-bold text-navy sm:text-4xl">
            {project.name}
          </h2>
          <p className="mt-1 text-lg text-brand">{project.tagline}</p>

          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground">
              <Ruler className="h-4 w-4 text-brand" />
              {project.lotSize}
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground">
              <CalendarClock className="h-4 w-4 text-brand" />
              {project.delivery}
            </span>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-foreground">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/15">
                  <Check className="h-3.5 w-3.5 text-brand" strokeWidth={3} />
                </span>
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <LinkButton
              href="#agendar"
              size="lg"
              className="bg-navy text-navy-foreground hover:bg-navy/90"
            >
              Agendar visita a {project.name}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  )
}
