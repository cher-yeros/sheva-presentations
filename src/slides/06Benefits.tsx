import { motion } from 'framer-motion'
import {
  FaAndroid,
  FaApple,
  FaCreditCard,
  FaDatabase,
  FaFileAlt,
  FaGlobe,
  FaSyncAlt,
  FaUserFriends,
} from 'react-icons/fa'
import { SlideFrame } from '../components/SlideFrame'
import { IconCircle } from '../components/ui/IconCircle'
import { SlideHeader } from '../components/ui/SlideHeader'
import { benefits } from '../data/proposal'
import { rise } from '../motion'

const icons = [FaFileAlt, FaSyncAlt, FaCreditCard, FaDatabase, FaUserFriends] as const
const platformIcons = [FaGlobe, FaAndroid, FaApple] as const

export function BenefitsSlide() {
  return (
    <SlideFrame slideNumber={8} title={benefits.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.06 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={benefits.title} />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-10 grid flex-1 grid-cols-3 content-start gap-6"
        >
          {benefits.items.map((item, i) => {
            const Icon = icons[i]!
            return (
              <div
                key={item.title}
                className="flex flex-col gap-4 rounded-card border border-border bg-panel p-7"
              >
                <IconCircle icon={Icon} size="sm" />
                <h3 className="text-[26px] font-bold leading-tight text-navy">
                  {item.title}
                </h3>
                <p className="text-lg text-slate">{item.body}</p>
              </div>
            )
          })}

          <div className="flex flex-col gap-4 rounded-card border border-border bg-navy p-7 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              Available on
            </p>
            <div className="mt-2 flex flex-col gap-4">
              {benefits.availableOn.map((label, i) => {
                const Icon = platformIcons[i]!
                return (
                  <div key={label} className="flex items-center gap-3 text-lg">
                    <Icon className="text-gold" />
                    <span>{label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        <motion.p variants={rise} className="mt-6 text-base text-slate">
          {benefits.footnote}
        </motion.p>
      </motion.div>
    </SlideFrame>
  )
}
