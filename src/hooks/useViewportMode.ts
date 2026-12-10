import { useEffect, useState } from 'react'

const STAGE_W = 1920
const STAGE_H = 1080

export type DeckLayout = 'stage' | 'fluid'

interface ViewportMode {
  layout: DeckLayout
  scale: number
  stageW: number
  stageH: number
  isTouch: boolean
}

function compute(): ViewportMode {
  const w = window.innerWidth
  const h = window.innerHeight
  const scale = Math.min(w / STAGE_W, h / STAGE_H)
  const portrait = h > w
  const isTouch =
    window.matchMedia('(pointer: coarse)').matches ||
    navigator.maxTouchPoints > 0

  // Prefer fixed 16:9 stage (real PPT feel). Fluid only on narrow portrait phones.
  const layout: DeckLayout = portrait && w < 720 ? 'fluid' : 'stage'

  return { layout, scale, stageW: STAGE_W, stageH: STAGE_H, isTouch }
}

export function useViewportMode(): ViewportMode {
  const [mode, setMode] = useState<ViewportMode>(() =>
    typeof window === 'undefined'
      ? { layout: 'stage', scale: 1, stageW: STAGE_W, stageH: STAGE_H, isTouch: false }
      : compute(),
  )

  useEffect(() => {
    const update = () => setMode(compute())
    update()
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)
    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('orientationchange', update)
    }
  }, [])

  return mode
}
