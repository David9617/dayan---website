"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { LinkButton } from "@/components/link-button"

const NAV_LINKS = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#sumaq-wasi", label: "Sumaq Wasi" },
  { href: "#fina-estampa", label: "Fina Estampa" },
  { href: "#anqari", label: "Anqari" },
  { href: "#asesora", label: "Tu asesora" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" aria-label="Emanuel Inmobiliaria - inicio">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LinkButton
            href="#agendar"
            className="bg-brand text-brand-foreground hover:bg-brand/90"
          >
            Agendar visita
          </LinkButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav
            className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
            aria-label="Navegación móvil"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {link.label}
              </a>
            ))}
            <LinkButton
              href="#agendar"
              onClick={() => setOpen(false)}
              className="mt-2 bg-brand text-brand-foreground hover:bg-brand/90"
            >
              Agendar visita
            </LinkButton>
          </nav>
        </div>
      )}
    </header>
  )
}
