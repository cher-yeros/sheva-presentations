import { motion } from 'framer-motion'
import { SlideFrame } from '../components/SlideFrame'
import { SlideHeader } from '../components/ui/SlideHeader'
import { Strip } from '../components/ui/Strip'
import { productionService } from '../data/proposal'
import { rise } from '../motion'

export function ProductionSlide() {
  return (
    <SlideFrame slideNumber={4} title={productionService.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div variants={rise}>
          <SlideHeader
            eyebrow={productionService.eyebrow}
            title={productionService.title}
            subtitle={productionService.lead}
          />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-10 grid flex-1 grid-cols-3 content-start gap-7"
        >
          {productionService.stages.map((stage, i) => (
            <div
              key={stage.title}
              className={`flex flex-col rounded-card border p-7 ${
                i === 0
                  ? 'border-transparent bg-navy text-white'
                  : 'border-border bg-panel text-navy'
              }`}
            >
              <span className="text-eyebrow font-semibold uppercase tracking-eyebrow text-gold">
                {stage.label}
              </span>
              <h3
                className={`mt-4 text-card-title font-bold ${
                  i === 0 ? 'text-white' : 'text-navy'
                }`}
              >
                {stage.title}
              </h3>
              <ul className="mt-6 space-y-4">
                {stage.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg leading-snug">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden />
                    <span className={i === 0 ? 'text-white/85' : 'text-slate'}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.div variants={rise} className="mt-6">
          <Strip>{productionService.strip}</Strip>
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
