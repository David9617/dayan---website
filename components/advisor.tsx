import { Award, HeartHandshake, MessageCircle, ShieldCheck } from "lucide-react"
import { ADVISOR } from "@/lib/site"

const POINTS = [
  {
    icon: HeartHandshake,
    title: "Asesoría personalizada",
    text: "Te acompaño en cada paso, desde la primera visita hasta la firma.",
  },
  {
    icon: ShieldCheck,
    title: "Proyectos con respaldo",
    text: "Lotes con documentación en regla y saneamiento legal.",
  },
  {
    icon: Award,
    title: "Experiencia campestre",
    text: "Especialista en lotes y casas de campo desde 200 m².",
  },
]

export function Advisor() {
  return (
    <section id="asesora" className="scroll-mt-16 bg-navy py-20 text-navy-foreground">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-2xl border border-navy-foreground/15 shadow-xl">
            <img
              src="/images/asesora-daiann.png"
              alt={`${ADVISOR.name}, ${ADVISOR.role} de ${ADVISOR.company}`}
              className="aspect-[3/4] h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand">
            Tu asesora
          </span>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold sm:text-4xl">
            Hola, soy {ADVISOR.name}
          </h2>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-navy-foreground/80">
            Como {ADVISOR.role.toLowerCase()} de {ADVISOR.company}, mi misión es
            ayudarte a encontrar el lote perfecto para tu casa de campo. Te guío
            en la visita a los proyectos, resuelvo tus dudas y te acompaño en
            todo el proceso de compra con total transparencia.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {POINTS.map((p) => (
              <div key={p.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/15 text-brand">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-display text-base font-semibold">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-foreground/70">
                  {p.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 inline-flex items-center gap-2 rounded-lg bg-navy-foreground/5 px-4 py-3 text-sm text-navy-foreground/80 ring-1 ring-navy-foreground/10">
            <MessageCircle className="h-4 w-4 text-brand" />
            Escríbeme directamente y agenda tu visita guiada sin compromiso.
          </div>
        </div>
      </div>
    </section>
  )
}
