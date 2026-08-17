import { Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "@/components/logo"
import { ADVISOR, PROJECTS } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Lotes para casa de campo desde 200 m². Te acompañamos a encontrar el
            lugar ideal para tu segundo hogar.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-navy">
            Proyectos
          </h3>
          <ul className="mt-4 space-y-2.5">
            {PROJECTS.map((p) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-brand"
                >
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-navy">
            Contacto
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-brand" />
              {ADVISOR.phone}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-brand" />
              {ADVISOR.email}
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-brand" />
              Lima, Perú
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {ADVISOR.company}. Todos los derechos
            reservados.
          </p>
          <p>Lotes para casa de campo · Perú</p>
        </div>
      </div>
    </footer>
  )
}
