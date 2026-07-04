import React from "react";
import { motion } from "framer-motion";
import AnimatedText from "../components/AnimatedText";
import SectionHeader from "../components/SectionHeader";
import { fadeIn, fadeUp, luxuryEase } from "../utils/animations";

const differentiators = [
  {
    title: "Precision First Approach",
    copy: "Every recommendation starts with how water actually moves through your landscape, so performance feels clean, measured, and intentional.",
  },
  {
    title: "Built for Long-Term Efficiency",
    copy: "We focus on durable systems, smarter controls, and practical layouts that reduce waste without overengineering the solution.",
  },
  {
    title: "Honest, No-Pressure Advice",
    copy: "Clients come to us for clarity. We explain what matters, what does not, and what will genuinely improve the property over time.",
  },
  {
    title: "Modern Smart Systems",
    copy: "From responsive controllers to refined zoning strategies, we design around convenience, sustainability, and a better day-to-day experience.",
  },
];

const steps = [
  {
    title: "Site Assessment",
    copy: "We review the property, current irrigation conditions, and the goals you have for efficiency, planting health, and maintenance.",
  },
  {
    title: "Custom Plan",
    copy: "A tailored plan follows with practical recommendations, clear priorities, and a direction that fits the way the landscape is actually used.",
  },
  {
    title: "Installation",
    copy: "Our work is executed with a premium, low-drama process designed to feel organized, respectful, and easy to live around.",
  },
  {
    title: "Ongoing Support",
    copy: "After install, we help keep everything tuned, efficient, and reliable as seasons change and the property evolves.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-text px-6 pb-20 pt-32 text-white sm:pb-24 lg:pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_36%),linear-gradient(135deg,#2b2b2b_0%,#4f483f_52%,#6e675d_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(194,168,120,0.18),transparent_28%)]" />

        <div className="relative mx-auto max-w-6xl text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-6 inline-flex rounded-full border border-white/15 bg-white/12 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-white/76"
          >
            About Eco Cares
          </motion.div>
          <AnimatedText
            as="h1"
            text="Designed for landscapes that deserve better."
            className="font-display text-5xl leading-[0.94] text-white sm:text-6xl lg:text-7xl"
          />
          <motion.p
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            custom={4}
            className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/80 sm:text-lg"
          >
            Eco Cares builds intelligent irrigation and landscape solutions that
            use water more responsibly, simplify maintenance, and create a more
            refined outdoor experience over time.
          </motion.p>
          <motion.a
            href="services.html"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.35, ease: luxuryEase }}
            className="mt-10 inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
          >
            Explore Our Services
          </motion.a>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#f6f4ee_0%,#eff3eb_100%)] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            tag="Philosophy"
            title="Thoughtful systems, not unnecessary complexity"
            subtitle="We believe irrigation should feel precise, efficient, and quietly reliable. The goal is never to add complication for its own sake, but to create systems that perform beautifully with less waste and less friction."
          />
        </div>
      </section>

      <section className="bg-highlight px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            tag="What makes us different"
            title="A calmer, smarter way <br /> to approach outdoor systems"
            subtitle="Our work combines technical discipline with a service experience that feels clear, modern, and grounded in real-world results."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {differentiators.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.08,
                  ease: luxuryEase,
                }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 28px 80px rgba(22,49,31,0.10)",
                }}
                className="rounded-[1.75rem] border border-black/5 bg-white p-7 shadow-[0_18px_50px_rgba(22,49,31,0.06)]"
              >
                <p className="text-[0.72rem] uppercase tracking-[0.28em] text-sage-600">
                  0{index + 1}
                </p>
                <h2 className="mt-4 font-display text-2xl leading-tight text-forest-900">
                  {item.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-sage-600">
                  {item.copy}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#eef2e8_0%,#f5f2ea_100%)] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            tag="How we work"
            title="A simple process that <br /> keeps momentum clear"
            subtitle="From the first visit to long-term support, every step is designed to feel transparent, measured, and easy to understand."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.08,
                  ease: luxuryEase,
                }}
                className="rounded-[1.75rem] border border-black/5 bg-white/82 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-sm"
              >
                <p className="text-[0.72rem] uppercase tracking-[0.28em] text-forest-700">
                  Step 0{index + 1}
                </p>
                <h3 className="mt-4 font-display text-2xl text-forest-900">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-sage-600">
                  {step.copy}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <SectionHeader
            tag="Trust"
            title="Reliable work, clear communication, <br /> and systems that hold up"
            subtitle="Clients trust Eco Cares because we focus on lasting performance, honest recommendations, and a process that respects both the property and the people living or working around it."
          />
        </div>
      </section>

      <section className="bg-text px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/12 px-6 py-12 text-center shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-md sm:px-10">
          <p className="text-[0.72rem] uppercase tracking-[0.32em] text-white/60">
            Next step
          </p>
          <h2 className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl">
            Not sure where to start?
          </h2>
          <a
            href="index.html#contact"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-sm font-medium text-white shadow-md transition duration-500 hover:-translate-y-0.5 hover:bg-accent/90"
          >
            Schedule Your Free Assessment
          </a>
        </div>
      </section>
    </>
  );
}
