"use client"

import { createContext, useContext, useMemo, useState } from "react"
import type { HotspotId } from "./types"

interface SceneSelectionValue {
  selected: HotspotId | null
  hovered: HotspotId | null
  select: (id: HotspotId | null) => void
  setHovered: (id: HotspotId | null) => void
}

const SceneSelectionContext = createContext<SceneSelectionValue | null>(null)

export function SceneSelectionProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<HotspotId | null>(null)
  const [hovered, setHovered] = useState<HotspotId | null>(null)

  const value = useMemo<SceneSelectionValue>(
    () => ({
      selected,
      hovered,
      select: setSelected,
      setHovered,
    }),
    [selected, hovered]
  )

  return <SceneSelectionContext.Provider value={value}>{children}</SceneSelectionContext.Provider>
}

export function useSceneSelection() {
  const ctx = useContext(SceneSelectionContext)
  if (!ctx) {
    throw new Error("useSceneSelection doit être utilisé dans SceneSelectionProvider")
  }
  return ctx
}
