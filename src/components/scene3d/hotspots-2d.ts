import type { HotspotId } from "./types"

export interface Hotspot2D {
  id: HotspotId
  /** Centre de la zone cliquable, en % de l'image source (0-100). */
  cx: number
  cy: number
  /** Décalage du point de focus (en % de la largeur/hauteur de la fenêtre) où ramener le point ci-dessus une fois zoomé. */
  targetX: number
  targetY: number
  /** Facteur de zoom appliqué au clic. */
  zoom: number
}

/**
 * Coordonnées calibrées à la main sur /public/scene3d/room.jpg (1376x768).
 * À recalibrer si l'image de fond change.
 */
export const HOTSPOTS_2D: Record<HotspotId, Hotspot2D> = {
  // Écran du bureau (code à l'écran) → Projets
  laptop: { id: "laptop", cx: 17.2, cy: 43.6, targetX: 28, targetY: 46, zoom: 1.5 },
  // MacBook fermé + carnets au sol, sous le bureau → CV
  notebook: { id: "notebook", cx: 9.4, cy: 79.4, targetX: 26, targetY: 58, zoom: 1.4 },
  // Mug sur le bureau → Contact
  envelope: { id: "envelope", cx: 31.8, cy: 56.6, targetX: 34, targetY: 50, zoom: 1.6 },
  // Photo encadrée au mur (montagnes) → À propos
  frame: { id: "frame", cx: 65.8, cy: 11.8, targetX: 38, targetY: 30, zoom: 1.4 },
  // Diplôme encadré sur le bureau → Diplômes
  bookshelf: { id: "bookshelf", cx: 34.4, cy: 46.7, targetX: 36, targetY: 48, zoom: 1.5 },
}
