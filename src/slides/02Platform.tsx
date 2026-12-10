import { motion } from "framer-motion";
import { FaCheckDouble, FaLock, FaUserCheck } from "react-icons/fa";
import { SlideFrame } from "../components/SlideFrame";
import { IconCircle } from "../components/ui/IconCircle";
import { SlideHeader } from "../components/ui/SlideHeader";
import { StatCard } from "../components/ui/StatCard";
import { platform } from "../data/proposal";
import { rise } from "../motion";

const principleIcons = [FaUserCheck, FaLock, FaCheckDouble] as const;

export function PlatformSlide() {
  return (
    <SlideFrame slideNumber={5} title={platform.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
      >
        <motion.div variants={rise}>
          <SlideHeader
            eyebrow={platform.eyebrow}
            title={platform.title}
            subtitle={platform.definition}
          />
        </motion.div>

        <motion.p
          variants={rise}
          className="mt-4 max-w-[1100px] text-body font-medium text-navy"
        >
          {platform.lead}
        </motion.p>

        <motion.div variants={rise} className="mt-8 grid grid-cols-3 gap-8">
          <StatCard value="200+" label="Sales agents" variant="dark" />
          <StatCard value="6" label="Guiding principles" />
          <StatCard value="4" label="Rollout stages" />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-12 grid flex-1 grid-cols-3 content-start gap-10"
        >
          {platform.principles.map((item, i) => {
            const Icon = principleIcons[i]!;
            return (
              <div key={item.title} className="flex flex-col gap-5">
                <IconCircle icon={Icon} />
                <h3 className="text-card-title font-bold text-navy">
                  {item.title}
                </h3>
                <p className="text-body leading-snug text-slate">{item.body}</p>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </SlideFrame>
  );
}
