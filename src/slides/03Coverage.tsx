import { motion } from 'framer-motion'
import {
  FaBullhorn,
  FaBuilding,
  FaChartLine,
  FaCoins,
  FaTags,
  FaUsers,
} from 'react-icons/fa'
import { SlideFrame } from '../components/SlideFrame'
import { IconCircle } from '../components/ui/IconCircle'
import { SlideHeader } from '../components/ui/SlideHeader'
import { rise } from '../motion'

const coverage = [
  {
    icon: FaUsers,
    title: 'Leads and follow-up',
    body: 'One owner per lead, with reminders and scoring',
  },
  {
    icon: FaBuilding,
    title: 'Units and booking',
    body: 'Live stock, instant holds, no double-selling',
  },
  {
    icon: FaTags,
    title: 'Price control',
    body: 'Price changes only through approval',
  },
  {
    icon: FaCoins,
    title: 'Commissions and claims',
    body: 'Clear schemes, statements and a visible trail',
  },
  {
    icon: FaBullhorn,
    title: 'Materials and messaging',
    body: 'One library, plus WhatsApp and Telegram',
  },
  {
    icon: FaChartLine,
    title: 'Management dashboards',
    body: 'Live views for every role, agent to top',
  },
] as const

export function CoverageSlide() {
  return (
    <SlideFrame slideNumber={6} title="What the platform covers">
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title="What the platform covers" />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-12 grid flex-1 grid-cols-3 content-start gap-8"
        >
          {coverage.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-4 rounded-card border border-border bg-panel p-8"
            >
              <IconCircle icon={item.icon} size="sm" />
              <h3 className="text-card-title font-bold text-navy">{item.title}</h3>
              <p className="text-body text-slate">{item.body}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
