import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { luxuryEase } from "../utils/animations";

const testimonials = [
  {
    text: "From consultation to installation, the experience felt effortless.",
    name: "Daniel P.",
    location: "Victoria, BC",
  },
  {
    text: "Attention to detail and true care about long-term performance.",
    name: "Marcus D.",
    location: "Vancouver, BC",
  },
  {
    text: "They brought structure, precision, and professionalism.",
    name: "Sarah L.",
    location: "Kelowna, BC",
  },
];

const variants = {
  enter: (dir) => ({
    x: dir > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: () => ({
    x: 0,
    opacity: 1,
  }),
  exit: (dir) => ({
    x: dir > 0 ? -100 : 100,
    opacity: 0,
  }),
};

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => next(), 4000);
    return () => window.clearInterval(timer);
  }, [index]);

  return (
    <section className="relative overflow-hidden bg-secondary px-6 py-20 md:px-16 md:py-28">
      
      {/* Background quote */}
      <div className="absolute inset-0 opacity-[0.08]">
        <div className="absolute left-1/2 top-20 -translate-x-1/2 font-display text-[18rem] leading-none text-forest-900">
          ”
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* HEADING BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: luxuryEase }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="heading-primary text-3xl md:text-4xl lg:text-5xl mb-4">
            Client Experiences
          </h2>

          <p className="heading-secondary max-w-xl mx-auto">
            Trusted by Homeowners & Commercial Spaces Across British Columbia
          </p>
        </motion.div>

        {/* TESTIMONIAL CARD */}
        <div className="mt-12 flex justify-center overflow-hidden">
          <div className="relative w-full max-w-xl px-10 sm:px-12">
            
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="rounded-2xl border border-text/8 bg-white/88 p-8 text-center shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-md"
              >
                <div className="mb-4 text-yellow-500">★★★★★</div>

                <p className="text-lg leading-relaxed text-forest-900">
                  “{testimonials[index].text}”
                </p>

                <p className="mt-6 font-medium text-forest-900">
                  {testimonials[index].name}
                </p>

                <p className="text-sm text-text/50">
                  {testimonials[index].location}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* NAV BUTTONS */}
            <button
              onClick={prev}
              className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-text/8 p-2 text-text transition hover:bg-text/12"
              aria-label="Previous testimonial"
            >
              ←
            </button>

            <button
              onClick={next}
              className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-text/8 p-2 text-text transition hover:bg-text/12"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>

        {/* DOTS */}
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-accent" : "w-2 bg-text/20"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}