import { motion } from 'framer-motion'
import { SlideFrame } from '../components/SlideFrame'
import { SlideHeader } from '../components/ui/SlideHeader'
import { partners } from '../data/proposal'
import { rise } from '../motion'

export function PartnersSlide() {
  return (
    <SlideFrame slideNumber={4} title={partners.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.05 }}
      >
        <motion.div variants={rise}>
          <SlideHeader
            eyebrow={partners.eyebrow}
            title={partners.title}
            subtitle={partners.lead}
          />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-10 grid flex-1 grid-cols-4 content-center gap-6"
        >
          {partners.items.map((partner) => (
            <div
              key={partner.name}
              className="flex flex-col items-center justify-center gap-4 rounded-card border border-border bg-panel px-5 py-6"
            >
              <div className="flex h-[120px] w-full items-center justify-center">
                <img
                  src={partner.logoSrc}
                  alt={`${partner.name} logo`}
                  className="max-h-[110px] max-w-[210px] object-contain"
                />
              </div>
              <p className="text-center text-[24px] font-semibold leading-snug text-navy">
                {partner.name}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
