import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import AnimatedText from "./AnimatedText";
import Reveal from "./Reveal";
import { fadeIn, fadeUp, luxuryEase } from "../utils/animations";

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    text: "Precision watering. Zero waste.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
    text: "Reduce water usage by up to 60%",
  },
  {
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
    text: "Designed for modern landscapes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    text: "Smart systems. Automated control.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
    text: "Built for long-term reliability",
  },
  {
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    text: "Efficient. Sustainable. Hassle-free.",
  },
];

const Hero = () => {
  const { scrollY } = useScroll();
  const yPrimary = useTransform(scrollY, [0, 700], [0, -70]);
  const ySecondary = useTransform(scrollY, [0, 700], [0, -36]);
  const yContent = useTransform(scrollY, [0, 700], [0, 28]);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="Home"
      className="relative overflow-hidden bg-stone-950 px-6 pb-20 pt-28 text-white sm:pb-24 lg:pb-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(197,225,201,0.18),_transparent_36%),linear-gradient(135deg,_#09110d_0%,_#132018_52%,_#20251f_100%)]" />
      <motion.div
        style={{ y: yPrimary }}
        className="absolute right-[-10%] top-16 h-72 w-72 rounded-full bg-emerald-200/12 blur-3xl md:h-[28rem] md:w-[28rem]"
      />
      <motion.div
        style={{ y: ySecondary }}
        className="absolute bottom-[-9rem] left-[-4rem] h-64 w-64 rounded-full bg-stone-100/10 blur-3xl md:h-80 md:w-80"
      />

      <div className="relative mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <motion.div style={{ y: yContent }} className="max-w-2xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-6 inline-flex items-center rounded-full border border-white/15 bg-white/8 px-4 py-1.5 text-xs uppercase tracking-[0.32em] text-stone-200"
          >
            Eco Cares Premium
          </motion.div>
          <AnimatedText
            as="h1"
            text="Cinematic eco living for refined vacation homes"
            className="font-display text-5xl leading-[0.94] text-white sm:text-6xl lg:text-7xl"
          />
          <motion.p
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            custom={5}
            className="mt-6 max-w-xl text-base leading-8 text-stone-300 sm:text-lg"
          >
            Intelligent irrigation and landscape care designed with the calm,
            restraint, and quiet confidence of a luxury retreat.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={6}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.35, ease: luxuryEase }}
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-medium text-stone-950 shadow-[0_22px_60px_rgba(255,255,255,0.12)]"
            >
              Book a private consult
            </motion.a>
            <motion.a
              href="services.html"
              whileHover={{ y: -2, backgroundColor: "rgba(255,255,255,0.12)" }}
              transition={{ duration: 0.35, ease: luxuryEase }}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-medium text-white"
            >
              Explore services
            </motion.a>
          </motion.div>
        </motion.div>

        <div className="relative">
          <Reveal className="rounded-[2rem]" delay={2}>
            <motion.div
              whileHover={{ y: -6, boxShadow: "0 34px 100px rgba(0,0,0,0.28)" }}
              transition={{ duration: 0.5, ease: luxuryEase }}
              className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#d9ddcf] p-3 shadow-[0_28px_100px_rgba(0,0,0,0.24)]"
            >
              <motion.div
                style={{ y: ySecondary }}
                className="aspect-[4/5] rounded-[1.5rem] bg-[linear-gradient(160deg,_rgba(17,24,19,0.04)_0%,_rgba(17,24,19,0.15)_100%),radial-gradient(circle_at_20%_20%,_rgba(255,255,255,0.8),_transparent_30%),linear-gradient(135deg,_#e8ebdf_0%,_#bdcbbd_45%,_#88957f_100%)]"
              >
                <div className="flex h-full flex-col rounded-[1.5rem] border border-black/5 bg-[linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.02))] p-6">
                  <div className="flex items-center justify-between text-[0.7rem] uppercase tracking-[0.3em] text-stone-700/70">
                    <span>Private Reserve</span>
                    <span>01</span>
                  </div>
                  <div className="mt-4 flex flex-1 flex-col gap-4">
                    <div className="relative min-h-[15rem] flex-1 overflow-hidden rounded-[1.5rem] shadow-inner">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSlide}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.8, ease: luxuryEase }}
                          className="absolute inset-0"
                        >
                          <motion.img
                            src={heroSlides[activeSlide].image}
                            alt={heroSlides[activeSlide].text}
                            initial={{ scale: 1 }}
                            animate={{ scale: 1.05 }}
                            transition={{ duration: 3, ease: "linear" }}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,19,0.08)_0%,rgba(17,24,19,0.56)_100%)]" />
                          <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.65,
                              ease: luxuryEase,
                              delay: 0.15,
                            }}
                            className="absolute bottom-4 left-4 max-w-[80%] font-display text-lg leading-tight text-white sm:text-xl"
                          >
                            {heroSlides[activeSlide].text}
                          </motion.p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[1.25rem] border border-black/5 bg-white/38 p-4 backdrop-blur-[2px]">
                        <p className="text-[0.68rem] uppercase tracking-[0.26em] text-stone-700/65">
                          Water Smart
                        </p>
                        <p className="mt-3 font-display text-xl leading-tight text-stone-900">
                          Smart control tuned to the landscape
                        </p>
                      </div>
                      <div className="rounded-[1.25rem] border border-white/20 bg-black/10 p-4">
                        <p className="text-[0.68rem] uppercase tracking-[0.26em] text-stone-700/65">
                          Reliable
                        </p>
                        <p className="mt-3 font-display text-xl leading-tight text-stone-900">
                          Built for every season
                        </p>
                      </div>
                    </div>
                    <div className="rounded-[1.25rem] border border-white/20 bg-white/22 p-5 backdrop-blur-sm">
                      <p className="text-[0.68rem] uppercase tracking-[0.26em] text-stone-700/65">
                        Signature Flow
                      </p>
                      <p className="mt-3 text-sm leading-7 text-stone-800">
                        Soft automation, water-aware design, and discreet
                        maintenance for homes that want the landscape to feel
                        effortless.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
