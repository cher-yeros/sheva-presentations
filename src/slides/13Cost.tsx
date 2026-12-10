import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SlideFrame } from "../components/SlideFrame";
import { SlideHeader } from "../components/ui/SlideHeader";
import { costGlance } from "../data/proposal";
import { rise } from "../motion";

const chartData = costGlance.categories.map((category, i) => ({
  name: category,
  oneTime: costGlance.series[0]!.values[i]!,
  subscription: costGlance.series[1]!.values[i]!,
}));

export function CostSlide() {
  return (
    <SlideFrame slideNumber={14} title={costGlance.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={costGlance.title} />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-8 grid flex-1 grid-cols-[1.4fr_1fr] gap-8"
        >
          <div className="rounded-card border border-border bg-panel p-6">
            <p className="mb-4 text-eyebrow font-semibold uppercase tracking-eyebrow text-gold">
              {costGlance.chartTitle}
            </p>
            <div className="h-[520px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barGap={8} barCategoryGap="28%">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#DDE3EA"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#17304D", fontSize: 18, fontWeight: 600 }}
                    axisLine={{ stroke: "#DDE3EA" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#5B7083", fontSize: 17 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value) =>
                      typeof value === "number"
                        ? value.toLocaleString("en-US")
                        : String(value)
                    }
                  />
                  <Legend wrapperStyle={{ paddingTop: 16, fontSize: 18 }} />
                  <Bar
                    dataKey="oneTime"
                    name={costGlance.series[0]!.name}
                    fill={costGlance.series[0]!.color}
                    radius={[6, 6, 0, 0]}
                    label={{
                      position: "top",
                      formatter: (v) =>
                        v == null ? "" : Number(v).toLocaleString("en-US"),
                      fill: "#17304D",
                      fontSize: 16,
                      fontWeight: 600,
                    }}
                  />
                  <Bar
                    dataKey="subscription"
                    name={costGlance.series[1]!.name}
                    fill={costGlance.series[1]!.color}
                    radius={[6, 6, 0, 0]}
                    label={{
                      position: "top",
                      formatter: (v) =>
                        v == null ? "" : Number(v).toLocaleString("en-US"),
                      fill: "#17304D",
                      fontSize: 16,
                      fontWeight: 600,
                    }}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            {costGlance.insights.map((insight) => (
              <div
                key={insight.title}
                className={`rounded-card border p-7 ${
                  insight.dark
                    ? "border-transparent bg-navy text-white"
                    : "border-border bg-panel text-navy"
                }`}
              >
                <h3
                  className={`text-card-title font-bold leading-tight ${
                    insight.dark ? "text-gold" : "text-navy"
                  }`}
                >
                  {insight.title}
                </h3>
                <p
                  className={`mt-3 text-body leading-snug ${
                    insight.dark ? "text-white/75" : "text-slate"
                  }`}
                >
                  {insight.body}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.p variants={rise} className="mt-4 text-caption text-slate">
          {costGlance.footnote}
        </motion.p>
      </motion.div>
    </SlideFrame>
  );
}
