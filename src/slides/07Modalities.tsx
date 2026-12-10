import { motion } from "framer-motion";
import { SlideFrame } from "../components/SlideFrame";
import { SlideHeader } from "../components/ui/SlideHeader";
import { modalities } from "../data/proposal";
import { rise } from "../motion";

export function ModalitiesSlide() {
  return (
    <SlideFrame slideNumber={8} title={modalities.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={modalities.title} />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-12 grid flex-1 grid-cols-2 gap-8"
        >
          {modalities.items.map((item) => (
            <div
              key={item.title}
              className={`flex flex-col rounded-card border p-10 ${
                item.dark
                  ? "border-transparent bg-navy text-white"
                  : "border-border bg-panel text-navy"
              }`}
            >
              <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-gold">
                {item.label}
              </p>
              <h3 className="mt-4 text-[44px] font-bold tracking-tight">
                {item.title}
              </h3>
              <p
                className={`mt-2 text-body ${
                  item.dark ? "text-white/70" : "text-slate"
                }`}
              >
                {item.subtitle}
              </p>
              <ul className="mt-8 space-y-4">
                {item.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-body leading-snug"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold"
                      aria-hidden
                    />
                    <span
                      className={item.dark ? "text-white/85" : "text-slate"}
                    >
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </SlideFrame>
  );
}
