import { motion } from "framer-motion";
import {
  FaBullhorn,
  FaBuilding,
  FaChartLine,
  FaCoins,
  FaTags,
  FaUsers,
} from "react-icons/fa";
import { SlideFrame } from "../components/SlideFrame";
import { IconCircle } from "../components/ui/IconCircle";
import { SlideHeader } from "../components/ui/SlideHeader";
import { coverage } from "../data/proposal";
import { rise } from "../motion";

const icons = [
  FaUsers,
  FaBuilding,
  FaTags,
  FaCoins,
  FaBullhorn,
  FaChartLine,
] as const;

export function CoverageSlide() {
  return (
    <SlideFrame slideNumber={6} title={coverage.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={coverage.title} subtitle={coverage.lead} />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-8 grid flex-1 grid-cols-3 content-start gap-6"
        >
          {coverage.items.map((item, i) => {
            const Icon = icons[i]!;
            return (
              <div
                key={item.title}
                className="flex flex-col gap-4 rounded-card border border-border bg-panel p-7"
              >
                <IconCircle icon={Icon} size="sm" />
                <h3 className="text-[32px] font-bold leading-tight text-navy">
                  {item.title}
                </h3>
                <p className="text-[24px] leading-snug text-slate">
                  {item.body}
                </p>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </SlideFrame>
  );
}
