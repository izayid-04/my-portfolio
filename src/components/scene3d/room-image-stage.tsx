"use client"

import { useLayoutEffect, useMemo, useRef, useState } from "react"
import { motion } from "motion/react"
import { useTranslations } from "next-intl"
import { HOTSPOTS_2D, type Hotspot2D } from "./hotspots-2d"
import { useSceneSelection } from "./scene-selection-context"

const IMAGE_SRC = "/scene3d/room.jpg"

interface Rect {
  left: number
  top: number
  width: number
  height: number
}

function clamp(value: number, a: number, b: number) {
  const lo = Math.min(a, b)
  const hi = Math.max(a, b)
  return Math.min(Math.max(value, lo), hi)
}

/** Rectangle occupé par l'image centrée en "contain" dans la fenêtre, selon son ratio naturel. */
function computeContainRect(vw: number, vh: number, imgW: number, imgH: number): Rect {
  const containerRatio = vw / vh
  const imageRatio = imgW / imgH
  let width: number
  let height: number

  if (imageRatio > containerRatio) {
    width = vw
    height = vw / imageRatio
  } else {
    height = vh
    width = vh * imageRatio
  }

  return {
    left: (vw - width) / 2,
    top: (vh - height) / 2,
    width,
    height,
  }
}

export function RoomImageStage() {
  const { selected } = useSceneSelection()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [viewport, setViewport] = useState({ width: 0, height: 0 })
  const [naturalSize, setNaturalSize] = useState<{ width: number; height: number } | null>(null)

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return

    function measure() {
      if (!wrapper) return
      setViewport({ width: wrapper.clientWidth, height: wrapper.clientHeight })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(wrapper)
    return () => observer.disconnect()
  }, [])

  const rect = useMemo<Rect | null>(() => {
    if (!naturalSize || viewport.width === 0 || viewport.height === 0) return null
    return computeContainRect(viewport.width, viewport.height, naturalSize.width, naturalSize.height)
  }, [viewport, naturalSize])

  const hotspot = selected ? HOTSPOTS_2D[selected] : null

  let x = 0
  let y = 0
  let scale = 1

  if (hotspot && rect && viewport.width > 0) {
    const px = rect.left + (hotspot.cx / 100) * rect.width
    const py = rect.top + (hotspot.cy / 100) * rect.height
    const targetX = (hotspot.targetX / 100) * viewport.width
    const targetY = (hotspot.targetY / 100) * viewport.height
    scale = hotspot.zoom
    x = targetX - scale * px
    y = targetY - scale * py

    // Empêche le zoom de révéler le fond derrière les bords de l'image.
    x = clamp(x, viewport.width - scale * (rect.left + rect.width), -scale * rect.left)
    y = clamp(y, viewport.height - scale * (rect.top + rect.height), -scale * rect.top)
  }

  return (
    <div ref={wrapperRef} className="absolute inset-0 overflow-hidden bg-[#0b0d14]">
      <motion.div
        className="absolute inset-0"
        style={{ originX: 0, originY: 0 }}
        animate={{ x, y, scale }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="absolute"
          style={
            rect
              ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
              : { inset: 0 }
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- image locale zoomée via transform CSS, non via next/image */}
          <img
            src={IMAGE_SRC}
            alt="Chambre de développeur, en 3D interactive"
            draggable={false}
            className="h-full w-full select-none object-cover"
            onLoad={(event) => {
              const img = event.currentTarget
              setNaturalSize({ width: img.naturalWidth, height: img.naturalHeight })
            }}
            ref={(img) => {
              if (img && img.complete && img.naturalWidth > 0) {
                setNaturalSize((current) =>
                  current ? current : { width: img.naturalWidth, height: img.naturalHeight }
                )
              }
            }}
          />

          {!selected &&
            rect &&
            Object.values(HOTSPOTS_2D).map((h) => <HotspotButton key={h.id} hotspot={h} />)}
        </div>
      </motion.div>
    </div>
  )
}

function HotspotButton({ hotspot }: { hotspot: Hotspot2D }) {
  const { hovered, select, setHovered } = useSceneSelection()
  const t = useTranslations("scene3d.hotspots")
  const isHovered = hovered === hotspot.id

  return (
    <button
      type="button"
      onClick={() => select(hotspot.id)}
      onPointerOver={() => setHovered(hotspot.id)}
      onPointerOut={() => setHovered(null)}
      className="absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-white/30 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-transform duration-200 hover:bg-primary/80"
      style={{
        left: `${hotspot.cx}%`,
        top: `${hotspot.cy}%`,
        transform: `translate(-50%, -50%) scale(${isHovered ? 1.08 : 1})`,
      }}
    >
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/80 opacity-75" />
        <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
      </span>
      {t(hotspot.id)}
    </button>
  )
}
