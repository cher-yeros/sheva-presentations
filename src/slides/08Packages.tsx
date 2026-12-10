import { motion } from 'framer-motion'
import { SlideFrame } from '../components/SlideFrame'
import { SlideHeader } from '../components/ui/SlideHeader'
import { packagesMatrix } from '../data/proposal'
import { rise } from '../motion'

function CellValue({ value }: { value: string }) {
  if (value === '✓') {
    return <span className="font-bold text-green">✓</span>
  }
  if (value === '—') {
    return <span className="text-muted">—</span>
  }
  return <span className="font-medium text-navy">{value}</span>
}

export function PackagesSlide() {
  return (
    <SlideFrame slideNumber={10} title={packagesMatrix.title}>
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.05 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={packagesMatrix.title} />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-8 overflow-hidden rounded-card border border-border"
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-navy text-white">
                <th className="px-6 py-5 text-base font-semibold">Feature</th>
                {packagesMatrix.columns.map((col, i) => (
                  <th
                    key={col}
                    className={`px-5 py-5 text-center text-base font-semibold ${
                      i === packagesMatrix.highlightColumn ? 'bg-navy-deep' : ''
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {packagesMatrix.rows.map((row, ri) => (
                <motion.tr
                  key={row.feature}
                  variants={rise}
                  className={ri % 2 === 0 ? 'bg-white' : 'bg-panel'}
                >
                  <td className="px-6 py-4 text-[17px] text-navy">{row.feature}</td>
                  {row.values.map((value, ci) => (
                    <td
                      key={`${row.feature}-${ci}`}
                      className={`px-5 py-4 text-center text-[17px] ${
                        ci === packagesMatrix.highlightColumn ? 'bg-gold-soft/40' : ''
                      }`}
                    >
                      <CellValue value={value} />
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </motion.div>
    </SlideFrame>
  )
}
