"use client"

import { useState } from "react"
import { CalendarDays, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PROJECTS, WHATSAPP_NUMBER } from "@/lib/site"

const inputClass =
  "w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/30"

const labelClass = "mb-1.5 block text-sm font-medium text-foreground"

function formatDate(value: string) {
  if (!value) return "por definir"
  const [y, m, d] = value.split("-")
  return `${d}/${m}/${y}`
}

export function VisitForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    project: PROJECTS[0].name,
    date: "",
    people: "",
    message: "",
  })

  const today = new Date().toISOString().split("T")[0]

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const lines = [
      "Hola Daiann, quiero agendar una visita guiada.",
      "",
      `*Nombre:* ${form.name}`,
      `*Teléfono:* ${form.phone}`,
      form.email ? `*Correo:* ${form.email}` : "",
      `*Proyecto de interés:* ${form.project}`,
      `*Fecha tentativa:* ${formatDate(form.date)}`,
      form.people ? `*N.º de personas:* ${form.people}` : "",
      form.message ? `*Comentario:* ${form.message}` : "",
    ].filter(Boolean)

    const text = encodeURIComponent(lines.join("\n"))
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`

    // Si estamos dentro de un iframe (preview), abrir en una pestaña nueva.
    if (typeof window !== "undefined" && window.self !== window.top) {
      window.open(url, "_blank", "noopener,noreferrer")
    } else {
      window.location.href = url
    }
  }

  return (
    <section id="agendar" className="scroll-mt-16 py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand">
            Agenda tu visita
          </span>
          <h2 className="mt-2 text-balance font-display text-3xl font-bold text-navy sm:text-4xl">
            Reserva una visita guiada
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Déjame tus datos y la fecha tentativa que prefieras. Al enviar el
            formulario se abrirá WhatsApp con tu solicitud lista para
            confirmar la cita conmigo.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Visitas guiadas sin compromiso",
              "Te acompaño en el recorrido de cada proyecto",
              "Resolvemos precios, financiamiento y documentación",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                  <CalendarDays className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className={labelClass}>
                Nombre completo *
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Ej. María Pérez"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                Teléfono / WhatsApp *
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+51 999 999 999"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="project" className={labelClass}>
                Proyecto de interés *
              </label>
              <select
                id="project"
                required
                value={form.project}
                onChange={(e) => update("project", e.target.value)}
                className={inputClass}
              >
                {PROJECTS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="date" className={labelClass}>
                Fecha tentativa de visita *
              </label>
              <input
                id="date"
                type="date"
                required
                min={today}
                value={form.date}
                onChange={(e) => update("date", e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="people" className={labelClass}>
                ¿Cuántas personas asistirán?
              </label>
              <input
                id="people"
                type="number"
                min="1"
                value={form.people}
                onChange={(e) => update("people", e.target.value)}
                placeholder="Ej. 2"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className={labelClass}>
                Comentario (opcional)
              </label>
              <textarea
                id="message"
                rows={3}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Cuéntame qué estás buscando..."
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="mt-6 w-full bg-brand text-brand-foreground hover:bg-brand/90"
          >
            <Send className="h-4 w-4" />
            Enviar y agendar por WhatsApp
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Al enviar aceptas ser contactado(a) para coordinar tu visita.
          </p>
        </form>
      </div>
    </section>
  )
}
