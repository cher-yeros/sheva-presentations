import type { ComponentType } from 'react'
import type { SlideId } from '../data/proposal'
import { TitleSlide } from './01Title'
import { AboutShevaSlide } from './02AboutSheva'
import { ServicesSlide } from './03Services'
import { PartnersSlide } from './04Partners'
import { PlatformSlide } from './02Platform'
import { CoverageSlide } from './03Coverage'
import { BenefitsSlide } from './06Benefits'
import { ModalitiesSlide } from './07Modalities'
import { PackagesSlide } from './08Packages'
import { IncludesSlide } from './09Includes'
import { OneTimeSlide } from './10OneTime'
import { SubscriptionSlide } from './11Subscription'
import { PaymentSlide } from './12Payment'
import { CostSlide } from './13Cost'
import { AddonsSlide } from './15Addons'
import { NextStepsSlide } from './16NextSteps'

export const slideComponents: Record<SlideId, ComponentType> = {
  title: TitleSlide,
  about: AboutShevaSlide,
  services: ServicesSlide,
  partners: PartnersSlide,
  platform: PlatformSlide,
  coverage: CoverageSlide,
  benefits: BenefitsSlide,
  modalities: ModalitiesSlide,
  packages: PackagesSlide,
  includes: IncludesSlide,
  oneTime: OneTimeSlide,
  subscription: SubscriptionSlide,
  payment: PaymentSlide,
  cost: CostSlide,
  addons: AddonsSlide,
  nextSteps: NextStepsSlide,
}

export function resolveSlide(id: SlideId): ComponentType {
  const Comp = slideComponents[id]
  if (!Comp) {
    throw new Error(`Slide component missing for id: ${id}`)
  }
  return Comp
}
