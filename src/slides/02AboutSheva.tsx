import { motion } from 'framer-motion'
import {
  FaBullhorn,
  FaLaptopCode,
  FaLightbulb,
  FaPaintBrush,
} from 'react-icons/fa'
import { SlideFrame } from '../components/SlideFrame'
import { IconCircle } from '../components/ui/IconCircle'
import { SlideHeader } from '../components/ui/SlideHeader'
import { StatCard } from '../components/ui/StatCard'
import { aboutSheva } from '../data/proposal'
import { rise } from '../motion'

const pillarIcons = [FaLightbulb, FaPaintBrush, FaBullhorn, FaLaptopCode] as const

export function AboutShevaSlide() {
  return (
    <SlideFrame slideNumber={2} title={aboutSheva.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.06 }}
      >
        <motion.div variants={rise}>
          <SlideHeader
            eyebrow={aboutSheva.eyebrow}
            title={aboutSheva.title}
            subtitle={aboutSheva.lead}
          />
        </motion.div>

        <motion.p
          variants={rise}
          className="mt-3 max-w-[1400px] text-[18px] leading-relaxed text-slate"
        >
          {aboutSheva.support}
        </motion.p>

        <motion.div
          variants={rise}
          className="mt-7 grid grid-cols-3 gap-5"
        >
          {aboutSheva.stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              variant={i === 0 ? 'dark' : 'light'}
            />
          ))}
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-7 grid flex-1 grid-cols-4 content-start gap-5"
        >
          {aboutSheva.pillars.map((pillar, i) => {
            const Icon = pillarIcons[i]!
            return (
              <div
                key={pillar.title}
                className="flex flex-col gap-3 rounded-card border border-border bg-panel p-6"
              >
                <IconCircle icon={Icon} size="sm" />
                <h3 className="text-[22px] font-bold leading-tight text-navy">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-slate">
                  {pillar.body}
                </p>
              </div>
            )
          })}
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-6 border-l-[3px] border-gold bg-panel px-6 py-4"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold">
            Our commitment
          </p>
          <p className="mt-2 text-[17px] leading-snug text-navy">
            {aboutSheva.commitment}
          </p>
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
