import { motion } from 'framer-motion'
import { FaCheckDouble, FaLock, FaUserCheck } from 'react-icons/fa'
import { SlideFrame } from '../components/SlideFrame'
import { IconCircle } from '../components/ui/IconCircle'
import { SlideHeader } from '../components/ui/SlideHeader'
import { StatCard } from '../components/ui/StatCard'
import { rise } from '../motion'

const principles = [
  {
    icon: FaUserCheck,
    title: 'One lead, one owner',
    body: 'Every lead is recorded once, with its source, and followed up by one accountable agent.',
  },
  {
    icon: FaLock,
    title: 'Stock is never sold twice',
    body: 'A unit held or booked by one agent is instantly unavailable to everyone else.',
  },
  {
    icon: FaCheckDouble,
    title: 'Price and pay need approval',
    body: 'Every change is recorded with who asked, who approved and why.',
  },
] as const

export function PlatformSlide() {
  return (
    <SlideFrame slideNumber={6} title="One platform for the whole sales team">
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title="One platform for the whole sales team" />
        </motion.div>

        <motion.div variants={rise} className="mt-10 grid grid-cols-3 gap-8">
          <StatCard value="200+" label="Sales agents" variant="dark" />
          <StatCard value="6" label="Guiding principles" />
          <StatCard value="4" label="Rollout stages" />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-12 grid flex-1 grid-cols-3 content-start gap-10"
        >
          {principles.map((item) => (
            <div key={item.title} className="flex flex-col gap-5">
              <IconCircle icon={item.icon} />
              <h3 className="text-card-title font-bold text-navy">{item.title}</h3>
              <p className="text-lg leading-relaxed text-slate">{item.body}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
