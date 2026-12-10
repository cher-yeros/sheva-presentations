import { motion } from "framer-motion";
import { Badge } from "../components/ui/Badge";
import { SlideFrame } from "../components/SlideFrame";
import { SlideHeader } from "../components/ui/SlideHeader";
import { Strip } from "../components/ui/Strip";
import { formatEtb, subscriptionPricing } from "../data/proposal";
import { rise } from "../motion";

export function SubscriptionSlide() {
  return (
    <SlideFrame slideNumber={12} title={subscriptionPricing.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={subscriptionPricing.title} />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-8 grid flex-1 grid-cols-3 items-stretch gap-6"
        >
          {subscriptionPricing.packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col rounded-card border p-8 ${
                pkg.featured
                  ? "-mt-2 border-transparent bg-navy text-white shadow-elevated"
                  : "border-border bg-panel text-navy"
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge>Most chosen</Badge>
                </div>
              )}
              <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-gold">
                {pkg.name}
              </p>
              <h3
                className={`mt-2 text-card-title font-bold ${
                  pkg.featured ? "text-white" : "text-navy"
                }`}
              >
                {pkg.subtitle}
              </h3>
              <p className="mt-6 text-[40px] font-bold tabular-nums tracking-tight text-gold">
                {formatEtb(pkg.price)}
              </p>
              <p
                className={`mt-1 text-caption uppercase tracking-[0.14em] ${
                  pkg.featured ? "text-white/55" : "text-muted"
                }`}
              >
                {pkg.priceLabel}
              </p>
              <p
                className={`mt-2 text-caption font-medium ${
                  pkg.featured ? "text-white/75" : "text-slate"
                }`}
              >
                + {formatEtb(subscriptionPricing.setupFee)} one-time setup
              </p>
              <ul className="mt-6 space-y-3">
                {pkg.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-body leading-snug"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold"
                      aria-hidden
                    />
                    <span
                      className={pkg.featured ? "text-white/85" : "text-slate"}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.div variants={rise} className="mt-5">
          <Strip>{subscriptionPricing.strip}</Strip>
        </motion.div>
        <motion.p variants={rise} className="mt-3 text-caption text-slate">
          {subscriptionPricing.footnote}
        </motion.p>
      </motion.div>
    </SlideFrame>
  );
}
