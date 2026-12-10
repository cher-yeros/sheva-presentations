import { motion } from 'framer-motion'
import { SlideFrame } from '../components/SlideFrame'
import { SlideHeader } from '../components/ui/SlideHeader'
import { rollout } from '../data/proposal'
import { rise } from '../motion'

export function RolloutSlide() {
  return (
    <SlideFrame slideNumber={16} title={rollout.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={rollout.title} />
        </motion.div>

        <motion.div variants={rise} className="mt-10 grid grid-cols-5 gap-4">
          {rollout.stages.map((stage) => (
            <div
              key={stage.title}
              className={`flex min-h-[260px] flex-col rounded-card border p-6 ${
                stage.dark
                  ? 'border-transparent bg-navy text-white'
                  : 'border-border bg-panel text-navy'
              }`}
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">
                {stage.timing}
              </p>
              <h3 className="mt-4 text-[22px] font-bold leading-snug">{stage.title}</h3>
              <p
                className={`mt-3 text-[15px] leading-relaxed ${
                  stage.dark ? 'text-white/75' : 'text-slate'
                }`}
              >
                {stage.body}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div variants={rise} className="mt-8 grid grid-cols-3 gap-4">
          {rollout.packageBars.map((bar) => (
            <div
              key={bar.name}
              className="rounded-card bg-gold px-6 py-5 text-navy shadow-card"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.16em]">{bar.name}</p>
              <p className="mt-1 text-xl font-bold">{bar.coverage}</p>
            </div>
          ))}
        </motion.div>

        <motion.p variants={rise} className="mt-auto pt-6 text-base text-slate">
          {rollout.footnote}
        </motion.p>
      </motion.div>
    </SlideFrame>
  )
}
