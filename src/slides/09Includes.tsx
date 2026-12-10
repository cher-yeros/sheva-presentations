import { motion } from 'framer-motion'
import { SlideFrame } from '../components/SlideFrame'
import { SlideHeader } from '../components/ui/SlideHeader'
import { Strip } from '../components/ui/Strip'
import { packageIncludes } from '../data/proposal'
import { rise } from '../motion'

export function IncludesSlide() {
  return (
    <SlideFrame slideNumber={10} title={packageIncludes.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={packageIncludes.title} />
        </motion.div>

        <motion.div variants={rise} className="mt-10 grid flex-1 grid-cols-3 gap-7">
          {packageIncludes.packages.map((pkg, i) => (
            <div
              key={pkg.name}
              className={`flex flex-col rounded-card border p-8 ${
                i === 1
                  ? 'border-transparent bg-navy text-white'
                  : 'border-border bg-panel text-navy'
              }`}
            >
              <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-gold">
                {pkg.name}
              </p>
              <h3 className="mt-3 text-card-title font-bold leading-tight">{pkg.subtitle}</h3>
              <ul className="mt-6 space-y-3">
                {pkg.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-body leading-snug">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden />
                    <span className={i === 1 ? 'text-white/85' : 'text-slate'}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.div variants={rise} className="mt-6">
          <Strip>{packageIncludes.strip}</Strip>
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
