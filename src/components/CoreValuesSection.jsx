import React from "react";
import { motion } from "framer-motion";
import { luxuryEase } from "../utils/animations";

const coreValues = [
  {
    title: "Uncompromising Quality",
    description:
      "We deliver precision-driven workmanship designed to perform flawlessly and last for years.",
  },
  {
    title: "Clean. Precise. Professional.",
    description:
      "Every project is executed with meticulous attention to detail, leaving your space pristine.",
  },
  {
    title: "Customer-First Approach",
    description:
      "We don’t just meet expectations — we consistently exceed them.",
  },
  {
    title: "Tailored Solutions",
    description:
      "No two landscapes are the same. Every system we design is customized to your unique needs.",
  },
];

const reasons = [
  "Delivering exceptional irrigation solutions",
  "A strong reputation for clean, high-quality work",
  "Expertise in complex and large-scale projects",
  "Trusted by builders, landscapers, and homeowners",
  "Reliable service across Lower Mainland, Vancouver Island & Okanagan Valley",
  "A consistent commitment to timelines, precision, and performance",
];

const checkIcon = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export default function CoreValuesSection() {
  return (
    <section className="bg-background px-6 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-7xl space-y-20 md:space-y-28">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: luxuryEase }}
            className="max-w-2xl"
          >
            <p className="heading-secondary mb-3">
              
            </p>
            <h2 className="heading-primary text-3xl md:text-4xl lg:text-5xl text-center">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {coreValues.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.28 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.08,
                  ease: luxuryEase,
                }}
                whileHover={{
                  y: -4,
                  boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
                }}
                className="rounded-[2rem] border border-black/5 bg-secondary p-8 shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
              >
                <h3 className="font-display text-2xl leading-tight text-forest-900">
                  {value.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-sage-600 sm:text-base">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid gap-10 rounded-[2.2rem] border border-black/5 bg-highlight/70 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-sm md:p-10 lg:grid-cols-[0.78fr_1.22fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: luxuryEase }}
            className="max-w-2xl"
          >
            <p className="heading-secondary mb-3">
              
            </p>
            <h2 className="heading-primary text-3xl md:text-4xl lg:text-5xl text-center">
              Why Clients Choose Us
            </h2>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.28 }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.06,
                  ease: luxuryEase,
                }}
                className="flex items-start gap-4 rounded-[1.6rem] border border-black/5 bg-white px-5 py-5"
              >
                <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
                  {checkIcon}
                </div>
                <p className="text-sm leading-7 text-sage-700 sm:text-base">
                  {reason}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
