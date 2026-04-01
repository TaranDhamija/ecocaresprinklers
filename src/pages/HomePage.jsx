import React from "react";
import { motion } from "framer-motion";
import FAQSection from "../components/FAQSection";
import Hero from "../components/Hero";
import Contact from "../components/Contact";
import SectionHeader from "../components/SectionHeader";
import { luxuryEase } from "../utils/animations";

const highlights = [
  {
    title: "Sustainable planning",
    copy: "Outdoor systems shaped around conservation, elegant presentation, and long-term resilience.",
  },
  {
    title: "Premium execution",
    copy: "A modern, clean approach inspired by luxury hospitality and refined residential landscapes.",
  },
  {
    title: "Reliable stewardship",
    copy: "Ongoing support that keeps every installation efficient, quiet, and visually unobtrusive.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="bg-[linear-gradient(180deg,#f6f4ee_0%,#eff3eb_100%)] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            tag="Overview"
            title="Modern outdoor systems <br /> with a premium, eco-conscious lens"
            subtitle="The homepage now introduces the brand and leads clients to a dedicated services page with full details, imagery, and deeper service information."
          />

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[2rem] border border-black/5 bg-white/80 p-8 shadow-[0_22px_70px_rgba(22,49,31,0.08)]">
              <p className="text-[0.72rem] uppercase tracking-[0.3em] text-sage-600">
                Featured destination
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-forest-900 sm:text-5xl">
                Explore our complete services experience
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-sage-600">
                Residential and commercial irrigation, new installations,
                repairs, backflow testing, and landscape lighting are now
                organized on a fully separate services page for a cleaner client
                journey.
              </p>
              <motion.a
                href="services.html"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.35, ease: luxuryEase }}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-forest-900 px-7 py-3.5 text-sm font-medium text-white shadow-[0_18px_40px_rgba(22,49,31,0.18)]"
              >
                View services page
              </motion.a>
            </div>

            <div className="grid gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.12,
                    ease: luxuryEase,
                  }}
                  whileHover={{
                    y: -6,
                    boxShadow: "0 28px 80px rgba(22,49,31,0.10)",
                  }}
                  className="rounded-[1.6rem] border border-black/5 bg-white p-6 shadow-[0_18px_50px_rgba(22,49,31,0.06)]"
                >
                  <p className="text-[0.72rem] uppercase tracking-[0.28em] text-sage-600">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-forest-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-sage-600">
                    {item.copy}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection />

      <Contact />
    </>
  );
}
