import type { ReactNode } from "react"

/**
 * Clearly marked stand-in for content PromoShop hasn't supplied yet. The
 * dashed amber frame and "Placeholder" tag make sure it can't slip through
 * review looking like finished copy. Search for <Placeholder to find them.
 */
export function Placeholder({ children, label = "Placeholder", className = "" }: { children: ReactNode; label?: string; className?: string }) {
  return (
    <div className={`relative rounded-xl border-2 border-dashed border-amber-400/70 bg-amber-400/5 p-5 ${className}`}>
      <span className="absolute -top-3 left-4 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-black">
        {label}
      </span>
      {children}
    </div>
  )
}

/** A 16:9 frame where a video will go. */
export function VideoPlaceholder({ caption }: { caption: string }) {
  return (
    <Placeholder label="Video placeholder" className="p-0">
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 text-white/60" aria-hidden="true">▶</span>
        <p className="max-w-xs px-4 text-sm text-white/60">{caption}</p>
      </div>
    </Placeholder>
  )
}

/** An inline value still to be supplied (a price, a minimum). */
export function PlaceholderValue({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-dashed border-amber-400/80 bg-amber-400/10 px-1.5 py-0.5 font-bold text-amber-200" title="Placeholder: to be supplied">
      {children}
    </span>
  )
}
