import { motion } from "framer-motion";
import { SlideFrame } from "../components/SlideFrame";
import { company } from "../data/proposal";

const details = [
  { label: "DOCUMENT", value: "Proposal and pricing" },
  { label: "DEVELOPED BY", value: "Sheva Technologies" },
  { label: "AUTHOR", value: "Yerosen Diriba" },
  { label: "DATE", value: "December 7, 2026" },
] as const;

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function TitleSlide() {
  return (
    <SlideFrame slideNumber={1} title="Title" dark showFooter={false}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.p
          variants={rise}
          className="text-eyebrow font-medium uppercase tracking-eyebrow text-white/80"
        >
          {company.name}
        </motion.p>

        <motion.p
          variants={rise}
          className="mt-10 text-eyebrow font-semibold uppercase tracking-eyebrow text-gold"
        >
          Commercial proposal · Packages and pricing
        </motion.p>

        <motion.h1
          variants={rise}
          className="mt-6 max-w-[1400px] text-hero font-bold leading-[1.05] text-white"
        >
          Real Estate Sales Operation Platform (RESOP)
        </motion.h1>

        <motion.p
          variants={rise}
          className="mt-8 max-w-[1100px] text-body text-white/80"
        >
          One platform to follow up leads, control stock and pay commissions,
          for sales teams of 50 to 1,000+ agents.
        </motion.p>

        <motion.div
          variants={rise}
          className="mt-auto grid grid-cols-4 gap-8 rounded-card bg-white p-10 text-navy shadow-card"
        >
          {details.map((item) => (
            <div key={item.label}>
              <p className="text-sm font-semibold uppercase tracking-eyebrow text-gold">
                {item.label}
              </p>
              <p className="mt-2 text-xl font-bold">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </SlideFrame>
  );
}
