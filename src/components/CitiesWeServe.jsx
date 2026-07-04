import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { luxuryEase } from "../utils/animations";

const regions = [
  {
    name: "Lower Mainland",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1800&q=80",
  },
  {
    name: "Fraser Valley",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=80",
  },
  {
    name: "Vancouver Island",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80",
  },
  {
    name: "Okanagan Region",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1800&q=80",
  },
  {
    name: "Sea-to-Sky Corridor",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=80",
  },
  {
    name: "Sunshine Coast",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80",
  },
];

export default function CitiesWeServe() {
  const [activeRegion, setActiveRegion] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActiveRegion((current) => (current + 1) % regions.length);
    }, 3400);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="bg-highlight px-6 py-20 md:px-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: luxuryEase }}
          className="max-w-4xl"
        >
          <p className="Service Coverage">
            
          </p>
          <h2 className="heading-primary text-3xl md:text-4xl lg:text-5xl text-center">
            Service Coverage
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-sage-600 md:text-lg">
            We regularly support projects across key regions throughout the
            province, bringing the same level of precision, care, and premium
            execution to every landscape we touch.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.08, ease: luxuryEase }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative mt-12 overflow-hidden rounded-[2rem] bg-text shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
        >
          <div className="relative min-h-[28rem] sm:min-h-[34rem] lg:min-h-[42rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={regions[activeRegion].name}
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1.05 }}
                exit={{ opacity: 0, scale: 1.005 }}
                transition={{ duration: 0.95, ease: luxuryEase }}
                className="absolute inset-0"
              >
                <img
                  src={regions[activeRegion].image}
                  alt={regions[activeRegion].name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,43,43,0.12)_0%,rgba(43,43,43,0.22)_32%,rgba(43,43,43,0.54)_100%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(43,43,43,0.42)_0%,rgba(43,43,43,0.22)_36%,rgba(43,43,43,0.12)_100%)]" />
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 flex min-h-[28rem] items-end p-6 sm:min-h-[34rem] sm:p-8 lg:min-h-[42rem] lg:p-10">
              <div className="max-w-3xl text-left text-white">
                <motion.h3
                  key={`region-${activeRegion}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: luxuryEase, delay: 0.04 }}
                  className="font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.03em]"
                >
                  {regions[activeRegion].name}
                </motion.h3>

                <motion.p
                  key={`region-copy-${activeRegion}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: luxuryEase, delay: 0.08 }}
                  className="mt-5 max-w-2xl text-base leading-8 text-white/76 md:text-lg"
                >
                  We support projects beyond these regions based on scope and
                  requirements.
                </motion.p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2 md:bottom-8">
            {regions.map((region, index) => (
              <button
                key={region.name}
                type="button"
                aria-label={`Show ${region.name}`}
                onClick={() => setActiveRegion(index)}
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  index === activeRegion
                    ? "w-10 bg-white"
                    : "w-2.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
