import { useEffect, useState } from "react";

const STAGE_W = 1920;
const STAGE_H = 1080;

export type DeckLayout = "stage" | "fluid";

interface ViewportMode {
  layout: DeckLayout;
  scale: number;
  stageW: number;
  stageH: number;
  isTouch: boolean;
}

function compute(): ViewportMode {
  const w = window.innerWidth;
  const h = window.innerHeight;
  // Leave a little breathing room so the 16:9 stage never touches chrome edges.
  const padX = 24;
  const padY = 24;
  const scale = Math.min((w - padX) / STAGE_W, (h - padY) / STAGE_H, 1);
  const portrait = h > w;
  const isTouch =
    window.matchMedia("(pointer: coarse)").matches ||
    navigator.maxTouchPoints > 0;

  // Keep a real 16:9 stage on tablets/desktops. Fluid only on tiny portrait phones.
  const layout: DeckLayout = portrait && w < 560 ? "fluid" : "stage";

  return {
    layout,
    scale: Number.isFinite(scale) && scale > 0 ? scale : 1,
    stageW: STAGE_W,
    stageH: STAGE_H,
    isTouch,
  };
}

export function useViewportMode(): ViewportMode {
  const [mode, setMode] = useState<ViewportMode>(() =>
    typeof window === "undefined"
      ? {
          layout: "stage",
          scale: 1,
          stageW: STAGE_W,
          stageH: STAGE_H,
          isTouch: false,
        }
      : compute(),
  );

  useEffect(() => {
    const update = () => setMode(compute());
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return mode;
}
