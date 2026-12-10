import { motion } from 'framer-motion'
import { FaBookOpen, FaBullhorn, FaComments, FaPenFancy } from 'react-icons/fa'
import { SlideFrame } from '../components/SlideFrame'
import { IconCircle } from '../components/ui/IconCircle'
import { SlideHeader } from '../components/ui/SlideHeader'
import { Strip } from '../components/ui/Strip'
import { contentCreation } from '../data/proposal'
import { rise } from '../motion'

const icons = [FaBookOpen, FaComments, FaBullhorn, FaPenFancy] as const

export function ContentCreationSlide() {
  return (
    <SlideFrame slideNumber={5} title={contentCreation.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
      >
        <motion.div variants={rise}>
          <SlideHeader
            eyebrow={contentCreation.eyebrow}
            title={contentCreation.title}
            subtitle={contentCreation.lead}
          />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-10 grid flex-1 grid-cols-2 content-start gap-6"
        >
          {contentCreation.formats.map((item, i) => {
            const Icon = icons[i]!
            return (
              <div
                key={item.title}
                className={`flex flex-col gap-3 rounded-card border p-7 ${
                  i === 0
                    ? 'border-transparent bg-navy text-white'
                    : 'border-border bg-panel'
                }`}
              >
                <IconCircle icon={Icon} size="sm" />
                <h3
                  className={`text-[28px] font-bold leading-tight ${
                    i === 0 ? 'text-white' : 'text-navy'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-lg leading-relaxed ${
                    i === 0 ? 'text-white/80' : 'text-slate'
                  }`}
                >
                  {item.body}
                </p>
              </div>
            )
          })}
        </motion.div>

        <motion.div variants={rise} className="mt-6">
          <Strip>{contentCreation.strip}</Strip>
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
