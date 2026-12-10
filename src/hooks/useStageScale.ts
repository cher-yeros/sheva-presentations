import { useEffect, useState } from "react";

const STAGE_W = 1920;
const STAGE_H = 1080;

export function useStageScale() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const compute = () => {
      const next = Math.min(
        window.innerWidth / STAGE_W,
        window.innerHeight / STAGE_H,
      );
      setScale(next);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  return { scale, stageW: STAGE_W, stageH: STAGE_H };
}
