import { motion } from "framer-motion";
import { FaEnvelope, FaGlobe, FaPhoneAlt } from "react-icons/fa";
import { ShevaLogo } from "../components/brand/ShevaLogo";
import { SlideFrame } from "../components/SlideFrame";
import { SlideHeader } from "../components/ui/SlideHeader";
import { company, nextSteps } from "../data/proposal";
import { rise } from "../motion";

export function NextStepsSlide() {
  return (
    <SlideFrame
      slideNumber={15}
      title={nextSteps.title}
      dark
      showFooter={false}
    >
      <motion.div
        className="flex h-full flex-col"
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div variants={rise}>
          <SlideHeader title={nextSteps.title} dark />
        </motion.div>

        <motion.div
          variants={rise}
          className="mt-12 grid flex-1 grid-cols-[1.2fr_1fr] gap-10"
        >
          <div className="space-y-7">
            {nextSteps.steps.map((step) => (
              <div key={step.number} className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold text-2xl font-bold text-navy">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-card-title font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-body leading-snug text-white/70">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col rounded-card bg-white p-9 text-navy shadow-elevated">
            <ShevaLogo variant="blue" size={48} />
            <p className="mt-6 text-2xl font-bold italic text-navy">
              {company.tagline}
            </p>
            <p className="mt-3 text-card-title font-bold">
              {company.name.replace("SHEVA", "Sheva")}
            </p>
            <p className="mt-2 text-caption text-slate">
              {nextSteps.contactLine}
            </p>

            <div className="mt-8 space-y-4 text-body">
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-3 text-navy hover:text-sheva"
              >
                <FaEnvelope className="text-gold" />
                {company.email}
              </a>
              <a
                href={`tel:${company.phoneTel}`}
                className="flex items-center gap-3 text-navy hover:text-sheva"
              >
                <FaPhoneAlt className="text-gold" />
                {company.phone}
              </a>
              <a
                href={company.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-navy hover:text-sheva"
              >
                <FaGlobe className="text-gold" />
                {company.website}
              </a>
            </div>

            <p className="mt-auto pt-8 text-caption text-slate">
              {nextSteps.footnote}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </SlideFrame>
  );
}
