import type { ComponentType } from 'react'
import type { SlideId } from '../data/proposal'
import { TitleSlide } from './01Title'
import { AboutShevaSlide } from './02AboutSheva'
import { DigitalMarketingSlide } from './03DigitalMarketing'
import { ProductionSlide } from './04Production'
import { ContentCreationSlide } from './05ContentCreation'
import { PlatformSlide } from './02Platform'
import { CoverageSlide } from './03Coverage'

export const slideComponents: Partial<Record<SlideId, ComponentType>> = {
  title: TitleSlide,
  about: AboutShevaSlide,
  digitalMarketing: DigitalMarketingSlide,
  production: ProductionSlide,
  contentCreation: ContentCreationSlide,
  platform: PlatformSlide,
  coverage: CoverageSlide,
}

export function resolveSlide(id: SlideId): ComponentType {
  const Comp = slideComponents[id]
  if (!Comp) {
    throw new Error(`Slide component missing for id: ${id}`)
  }
  return Comp
}
