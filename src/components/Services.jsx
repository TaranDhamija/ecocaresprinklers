import React from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { fadeUp, stagger } from "../utils/animations";
import SectionHeader from "./SectionHeader";

const services = [
  {
    title: "Estate Irrigation",
    copy: "Tailored water plans that preserve lush grounds while reducing invisible waste behind the scenes.",
  },
  {
    title: "Drip Precision",
    copy: "Low-profile delivery systems that protect delicate planting palettes and keep the landscape quietly consistent.",
  },
  {
    title: "Climate Automation",
    copy: "Responsive controls tuned to weather, seasonality, and occupancy patterns for a polished guest experience.",
  },
  {
    title: "Stewardship Audits",
    copy: "Periodic refinement that maintains efficiency, elegance, and long-term resilience across the property.",
  },
];

const Services = () => (
  <section
    id="Services"
    className="bg-[linear-gradient(180deg,#f6f4ee_0%,#f3f5ef_100%)] py-20 sm:py-24"
  >
    <div className="mx-auto max-w-7xl px-6">
      <SectionHeader
        tag="The collection"
        title="Services built around <br /> serene, sustainable luxury"
        subtitle="Every touchpoint is designed to feel measured and unobtrusive, with motion that supports the atmosphere rather than interrupting it."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
      >
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            variants={fadeUp}
            whileHover={{
              y: -8,
              boxShadow: "0 28px 80px rgba(17, 24, 39, 0.12)",
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="group rounded-[1.75rem] border border-black/5 bg-white/80 p-3 shadow-[0_18px_50px_rgba(17,24,39,0.06)] backdrop-blur-sm"
          >
            <Reveal delay={index + 1} className="rounded-[1.25rem]">
              <div className="flex h-full min-h-[18rem] flex-col justify-between rounded-[1.25rem] bg-[linear-gradient(180deg,#ffffff_0%,#f3f5ef_100%)] p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[0.72rem] uppercase tracking-[0.28em] text-sage-600">
                    0{index + 1}
                  </span>
                  <div className="h-10 w-10 rounded-full border border-forest-200 bg-forest-50 transition duration-500 group-hover:scale-110 group-hover:bg-forest-900" />
                </div>
                <div className="mt-12">
                  <h3 className="font-display text-2xl text-forest-900">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-sage-600">
                    {service.copy}
                  </p>
                </div>
              </div>
            </Reveal>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Services;
