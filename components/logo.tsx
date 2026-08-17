import { Home } from "lucide-react"
import { cn } from "@/lib/utils"

export function Logo({
  className,
  onDark = false,
}: {
  className?: string
  onDark?: boolean
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand text-brand-foreground">
        <Home className="h-5 w-5" strokeWidth={2.5} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-bold tracking-tight",
            onDark ? "text-navy-foreground" : "text-navy",
          )}
        >
          EMANUEL
        </span>
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-brand">
          Inmobiliaria
        </span>
      </span>
    </div>
  )
}
