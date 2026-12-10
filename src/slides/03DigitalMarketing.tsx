import { motion } from 'framer-motion'
import { FaBullhorn, FaChartLine, FaShareAlt, FaSitemap } from 'react-icons/fa'
import { SlideFrame } from '../components/SlideFrame'
import { IconCircle } from '../components/ui/IconCircle'
import { SlideHeader } from '../components/ui/SlideHeader'
import { Strip } from '../components/ui/Strip'
import { digitalMarketing } from '../data/proposal'
import { rise } from '../motion'

const icons = [FaSitemap, FaShareAlt, FaBullhorn, FaChartLine] as const

export function DigitalMarketingSlide() {
  return (
    <SlideFrame slideNumber={3} title={digitalMarketing.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
      >
        <motion.div variants={rise}>
          <SlideHeader
            eyebrow={digitalMarketing.eyebrow}
            title={digitalMarketing.title}
            subtitle={digitalMarketing.lead}
          />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-10 grid flex-1 grid-cols-2 content-start gap-6"
        >
          {digitalMarketing.offerings.map((item, i) => {
            const Icon = icons[i]!
            return (
              <div
                key={item.title}
                className="flex gap-5 rounded-card border border-border bg-panel p-7"
              >
                <IconCircle icon={Icon} size="sm" />
                <div>
                  <h3 className="text-[26px] font-bold leading-tight text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-slate">
                    {item.body}
                  </p>
                </div>
              </div>
            )
          })}
        </motion.div>

        <motion.div variants={rise} className="mt-6">
          <Strip>{digitalMarketing.strip}</Strip>
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
