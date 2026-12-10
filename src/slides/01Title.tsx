import { motion } from "framer-motion";
import { ClientLogo } from "../components/brand/ClientLogo";
import { ShevaLogo } from "../components/brand/ShevaLogo";
import { SlideFrame } from "../components/SlideFrame";
import { client, company, coverMeta } from "../data/proposal";
import { rise } from "../motion";

/**
 * Cover — 16:9 proposal opener with dual-brand lockup.
 */
export function TitleSlide() {
  return (
    <SlideFrame
      slideNumber={1}
      title="Title"
      dark
      showFooter={false}
      className="!bg-transparent"
    >
      <motion.div
        className="relative flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        {/* Brand row — Sheva left, DMC presented-to lockup right */}
        <motion.div
          variants={rise}
          className="flex items-center justify-between gap-10"
        >
          <div className="flex items-center gap-5">
            <ShevaLogo variant="white" size={64} />
            <div>
              <p className="text-[15px] font-semibold uppercase tracking-[0.22em] text-white">
                {company.name}
              </p>
              <p className="mt-1.5 text-base italic text-white/50">
                {company.tagline}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-6 rounded-card bg-white py-4 pl-6 pr-8 shadow-elevated">
            <div className="flex flex-col justify-center border-r border-border pr-6">
              <p className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                {client.presentedLabel}
              </p>
              <p className="mt-1 whitespace-nowrap text-sm font-semibold text-navy">
                {client.name}
              </p>
            </div>
            <ClientLogo height={72} maxWidth={260} />
          </div>
        </motion.div>

        {/* Hero */}
        <div className="mt-auto mb-auto max-w-[1280px] pt-8">
          <motion.p
            variants={rise}
            className="text-[15px] font-semibold uppercase tracking-[0.28em] text-gold"
          >
            Commercial proposal · Packages and pricing
          </motion.p>

          <motion.h1
            variants={rise}
            className="mt-6 text-[68px] font-bold leading-[1.05] tracking-tight text-white"
          >
            Real Estate Sales Operation Platform{" "}
            <span className="text-gold">(RESOP)</span>
          </motion.h1>

          <motion.p
            variants={rise}
            className="mt-7 max-w-[980px] text-[26px] leading-snug text-white/72"
          >
            One platform to follow up leads, control stock and pay commissions,
            for sales teams of 50 to 1,000+ agents.
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-10 border-l-[3px] border-gold pl-7"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-gold">
              {client.presentedLabel}
            </p>
            <p className="mt-1 text-[30px] font-bold tracking-tight text-white">
              {client.name}
            </p>
          </motion.div>
        </div>

        {/* Meta strip */}
        <motion.div
          variants={rise}
          className="mt-10 grid grid-cols-4 overflow-hidden rounded-card bg-white text-navy shadow-elevated"
        >
          {coverMeta.map((item, i) => (
            <div
              key={item.label}
              className={`px-8 py-7 ${i > 0 ? "border-l border-border" : ""}`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                {item.label}
              </p>
              <p className="mt-2 text-lg font-bold leading-snug">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </SlideFrame>
  );
}
