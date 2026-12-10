import type { ComponentType } from "react";
import type { SlideId } from "../data/proposal";
import { CoverageSlide } from "./03Coverage";
import { PlatformSlide } from "./02Platform";
import { TitleSlide } from "./01Title";

/** Step 1: three placeholders. Step 2 wires the remaining 11. */
export const slideComponents: Partial<Record<SlideId, ComponentType>> = {
  title: TitleSlide,
  platform: PlatformSlide,
  coverage: CoverageSlide,
};

export function resolveSlide(id: SlideId): ComponentType {
  const Comp = slideComponents[id];
  if (!Comp) {
    throw new Error(`Slide component missing for id: ${id}`);
  }
  return Comp;
}
