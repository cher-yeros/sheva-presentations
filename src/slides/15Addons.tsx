import { motion } from "framer-motion";
import { SlideFrame } from "../components/SlideFrame";
import { SlideHeader } from "../components/ui/SlideHeader";
import { addons } from "../data/proposal";
import { rise } from "../motion";

export function AddonsSlide() {
  return (
    <SlideFrame slideNumber={14} title={addons.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.06 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={addons.title} />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-10 overflow-hidden rounded-card border border-border"
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-navy text-white">
                {addons.columns.map((col) => (
                  <th key={col} className="px-8 py-5 text-body font-semibold">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {addons.rows.map((row, i) => (
                <motion.tr
                  key={row[0]}
                  variants={rise}
                  className={i % 2 === 0 ? "bg-white" : "bg-panel"}
                >
                  {row.map((cell, ci) => (
                    <td
                      key={`${row[0]}-${ci}`}
                      className={`px-8 py-5 text-body ${
                        ci === 0 ? "font-semibold text-navy" : "text-slate"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.p
          variants={rise}
          className="mt-auto pt-6 text-caption text-slate"
        >
          {addons.footnote}
        </motion.p>
      </motion.div>
    </SlideFrame>
  );
}
