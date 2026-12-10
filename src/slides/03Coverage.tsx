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

const coverage = [
  {
    icon: FaUsers,
    title: "Leads and follow-up",
    body: "One owner per lead, with reminders and scoring",
  },
  {
    icon: FaBuilding,
    title: "Units and booking",
    body: "Live stock, instant holds, no double-selling",
  },
  {
    icon: FaTags,
    title: "Price control",
    body: "Price changes only through approval",
  },
  {
    icon: FaCoins,
    title: "Commissions and claims",
    body: "Clear schemes, statements and a visible trail",
  },
  {
    icon: FaBullhorn,
    title: "Materials and messaging",
    body: "One library, plus WhatsApp and Telegram",
  },
  {
    icon: FaChartLine,
    title: "Management dashboards",
    body: "Live views for every role, agent to top",
  },
] as const;

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function CoverageSlide() {
  return (
    <SlideFrame slideNumber={3} title="What the platform covers">
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.07 }}
      >
        <motion.h2
          variants={rise}
          className="text-slide-title font-bold text-navy"
        >
          What the platform covers
        </motion.h2>

        <motion.div
          variants={rise}
          className="mt-12 grid flex-1 grid-cols-3 gap-8"
        >
          {coverage.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-4 rounded-card border border-border bg-panel p-8 shadow-card"
            >
              <IconCircle icon={item.icon} size="sm" />
              <h3 className="text-card-title font-bold text-navy">
                {item.title}
              </h3>
              <p className="text-lg text-slate">{item.body}</p>
            </div>
          ))}
        </motion.div>

        <motion.p
          variants={rise}
          className="mt-6 rounded-card border border-dashed border-border bg-panel/60 px-5 py-3 text-sm text-slate"
        >
          Placeholder slide 3 of 3 — remaining slides (4–14) land in step 2.
        </motion.p>
      </motion.div>
    </SlideFrame>
  );
}
