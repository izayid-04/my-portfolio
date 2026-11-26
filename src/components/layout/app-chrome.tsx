"use client"

import { useTranslations } from "next-intl"
import { Boxes } from "lucide-react"
import { Chatbot } from "@/components/chat/chatbot"
import { Navbar } from "@/components/navbar"
import { Link, usePathname } from "@/i18n/navigation"

function Mode3DButton() {
  const t = useTranslations("hero")
  return (
    <Link
      href="/3d"
      className="fixed left-3 top-3 z-50 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-md transition-all hover:scale-105 hover:border-violet-400/70 sm:left-4 sm:top-4"
    >
      <Boxes className="size-3.5 text-violet-400" />
      {t("mode3dCta")}
    </Link>
  )
}

/** Habillage du site public (hors /admin, qui ne passe pas par ce composant). */
export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  // La scène 3D est une expérience plein écran immersive : aucun habillage du site par-dessus.
  const isImmersive = pathname === "/3d"

  if (isImmersive) {
    return <>{children}</>
  }

  return (
    <div className="relative min-h-screen">
      {/* Background ambient gradient glows matching Hero colors */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/15 blur-[120px] hero-float opacity-70" />
        <div className="absolute -right-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-violet-500/15 blur-[120px] hero-float opacity-70" />
        <div className="absolute left-1/3 bottom-10 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[120px] hero-float opacity-70" />
      </div>

      <div className="relative z-10">{children}</div>
      <Mode3DButton />
      <Chatbot />
      <Navbar />
    </div>
  )
}
