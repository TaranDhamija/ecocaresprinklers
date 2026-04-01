import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { luxuryEase } from "../utils/animations";

const faqs = [
  {
    question: "How much can I realistically save on my water bill?",
    answer:
      "Most residential clients see 40–60% reductions in outdoor water usage. The actual savings depend on your current system, property size, and local water rates. Our average client saves $480 per year. During your free site assessment, we'll give you a realistic savings estimate based on your specific situation — no inflated promises.",
  },
  {
    question: "How long does installation take?",
    answer:
      "Most residential installations take one to three days once scheduling begins. Larger estates, commercial properties, or projects that include lighting and drainage coordination can take longer. Before we begin, we outline the timeline clearly so you know what to expect from day one.",
  },
  {
    question: "Do I need to be home during installation?",
    answer:
      "Usually, no. As long as we have site access and a clear approval on the plan, our team can complete the work while you carry on with your day. We keep communication simple and proactive, and we’ll let you know if any onsite decisions need your input.",
  },
  {
    question: "What happens to my irrigation system in winter?",
    answer:
      "In colder months, your system should be professionally winterized to protect pipes, valves, and sprinkler heads from freeze damage. We offer seasonal shutdown and spring startup support so the system stays protected and performs properly year after year.",
  },
  {
    question: "Are there rebates available in my area?",
    answer:
      "In many regions, yes. Water districts and municipalities sometimes offer rebates for efficient nozzles, smart controllers, or full system upgrades. We can help identify what may apply in your area and point you toward the right documentation before installation begins.",
  },
  {
    question: "What warranty do you offer?",
    answer:
      "Warranty coverage depends on the equipment and scope of work, but we always explain it clearly before the project starts. In general, our installations include workmanship coverage and manufacturer-backed component warranties, so you know exactly what is protected.",
  },
  {
    question: "Can you work with my existing irrigation system?",
    answer:
      "Yes. Many clients come to us with older systems that need smarter controls, better zoning, or targeted repairs rather than a complete replacement. We start with an honest assessment and recommend whether an upgrade, retrofit, or new installation makes the most sense.",
  },
  {
    question: "Do you offer commercial and multi-family irrigation services?",
    answer:
      "Yes. We work with commercial sites, mixed-use properties, and multi-family communities that need dependable irrigation planning, maintenance, and water-efficiency improvements without disrupting tenants, guests, or daily operations.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[linear-gradient(180deg,#eff3eb_0%,#f6f4ee_100%)] px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          tag="FAQ"
          title="Everything You Want to Know"
          subtitle="We believe in total transparency. Here are the questions every new client asks — answered honestly."
        />

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.04,
                  ease: luxuryEase,
                }}
                className={`overflow-hidden rounded-[1.75rem] border bg-white/88 shadow-[0_18px_50px_rgba(22,49,31,0.06)] transition ${
                  isOpen
                    ? "border-forest-300 shadow-[0_22px_70px_rgba(37,91,52,0.10)]"
                    : "border-black/5"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-8"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-xl leading-tight text-forest-900 sm:text-2xl">
                    {item.question}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-50 text-2xl text-forest-700">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: luxuryEase }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 sm:px-8">
                        <p className="max-w-3xl text-sm leading-7 text-sage-600 sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: luxuryEase, delay: 0.08 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-sage-600">Still have a question?</p>
          <a
            href="#contact"
            className="mt-3 inline-flex items-center justify-center text-base font-medium text-forest-700 transition hover:text-forest-900"
          >
            Ask us directly →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
