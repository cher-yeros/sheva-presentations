import { motion } from 'framer-motion'
import { FaBullhorn, FaFilm, FaPenFancy } from 'react-icons/fa'
import { SlideFrame } from '../components/SlideFrame'
import { IconCircle } from '../components/ui/IconCircle'
import { SlideHeader } from '../components/ui/SlideHeader'
import { Strip } from '../components/ui/Strip'
import { services } from '../data/proposal'
import { rise } from '../motion'

const icons = [FaBullhorn, FaFilm, FaPenFancy] as const

export function ServicesSlide() {
  return (
    <SlideFrame slideNumber={3} title={services.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
      >
        <motion.div variants={rise}>
          <SlideHeader
            eyebrow={services.eyebrow}
            title={services.title}
            subtitle={services.lead}
          />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-10 grid flex-1 grid-cols-3 content-start gap-7"
        >
          {services.pillars.map((pillar, i) => {
            const Icon = icons[i]!
            const featured = i === 1
            return (
              <div
                key={pillar.title}
                className={`flex flex-col rounded-card border p-8 ${
                  featured
                    ? 'border-transparent bg-navy text-white'
                    : 'border-border bg-panel text-navy'
                }`}
              >
                <IconCircle icon={Icon} size="sm" />
                <h3
                  className={`mt-6 text-card-title font-bold leading-tight ${
                    featured ? 'text-white' : 'text-navy'
                  }`}
                >
                  {pillar.title}
                </h3>
                <ul className="mt-8 space-y-5">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-body leading-snug"
                    >
                      <span
                        className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-gold"
                        aria-hidden
                      />
                      <span className={featured ? 'text-white/90' : 'text-navy'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </motion.div>

        <motion.div variants={rise} className="mt-7">
          <Strip>{services.strip}</Strip>
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
