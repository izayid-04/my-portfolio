"use client"

import { useTranslations } from "next-intl"
import { MonitorSmartphone, X } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { SceneSelectionProvider, useSceneSelection } from "./scene-selection-context"
import { InfoPanel } from "./info-panel"
import { RoomImageStage } from "./room-image-stage"
import type { Scene3DData } from "./types"

function TopBar() {
  const t = useTranslations("scene3d")
  const { selected, select } = useSceneSelection()

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-3 sm:p-6">
      <Link
        href="/"
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:bg-black/60"
      >
        ← {t("backToSimple")}
      </Link>

      {selected && (
        <button
          type="button"
          onClick={() => select(null)}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:bg-black/60 sm:hidden"
        >
          <X className="size-4" />
          {t("close")}
        </button>
      )}
    </div>
  )
}

function MobileHint() {
  const t = useTranslations("scene3d")
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center sm:hidden">
      <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[11px] text-white/80 backdrop-blur-md">
        <MonitorSmartphone className="size-3.5" />
        {t("mobileHint")}
      </div>
    </div>
  )
}

export function Scene3DExperience({ data }: { data: Scene3DData }) {
  return (
    <SceneSelectionProvider>
      <div className="relative h-[100svh] w-full overflow-hidden bg-[#0b0d14]">
        <RoomImageStage />
        <TopBar />
        <InfoPanel data={data} />
        <MobileHint />
      </div>
    </SceneSelectionProvider>
  )
}
