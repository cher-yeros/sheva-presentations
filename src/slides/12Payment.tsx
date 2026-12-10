import { motion } from "framer-motion";
import { FaDatabase } from "react-icons/fa";
import { SlideFrame } from "../components/SlideFrame";
import { IconCircle } from "../components/ui/IconCircle";
import { SlideHeader } from "../components/ui/SlideHeader";
import { paymentFlow } from "../data/proposal";
import { rise } from "../motion";

export function PaymentSlide() {
  return (
    <SlideFrame slideNumber={12} title={paymentFlow.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={paymentFlow.title} />
        </motion.div>

        <motion.div variants={rise} className="mt-10 space-y-8">
          {paymentFlow.rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[260px_1fr] items-start gap-6"
            >
              <p className="pt-4 text-body font-bold text-navy">{row.label}</p>
              <div>
                <div className="grid grid-cols-3 gap-4">
                  {row.steps.map((step, i) => (
                    <div
                      key={step.label}
                      className="relative rounded-card border border-border bg-panel px-6 py-5"
                    >
                      {i < row.steps.length - 1 && (
                        <span
                          className="absolute -right-3 top-1/2 z-10 hidden h-0.5 w-6 -translate-y-1/2 bg-gold sm:block"
                          aria-hidden
                        />
                      )}
                      <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-gold">
                        {step.label}
                      </p>
                      <p className="mt-2 text-card-title font-bold text-navy">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-caption text-slate">{row.caption}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-auto flex items-start gap-5 rounded-card border border-border bg-panel p-7"
        >
          <IconCircle icon={FaDatabase} size="sm" />
          <div>
            <h3 className="text-card-title font-bold text-navy">
              {paymentFlow.ownership.title}
            </h3>
            <p className="mt-2 text-body leading-snug text-slate">
              {paymentFlow.ownership.body}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </SlideFrame>
  );
}
