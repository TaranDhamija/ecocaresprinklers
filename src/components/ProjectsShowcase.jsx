import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { luxuryEase } from "../utils/animations";

const projects = [
  {
    name: "Project One",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Project Two",
    image:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Project Three",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Project Four",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Project Five",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Project Six",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Project Seven",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Project Eight",
    image:
      "https://images.unsplash.com/photo-1505691723518-36a5ac3b2f0c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Project Nine",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Project Ten",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function ProjectsShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setCurrentIndex((current) => (current + 1) % projects.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentIndex(
      (current) => (current - 1 + projects.length) % projects.length
    );
  };

  const nextSlide = () => {
    setCurrentIndex((current) => (current + 1) % projects.length);
  };

  return (
    <section className="bg-secondary px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: luxuryEase }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="heading-primary text-3xl md:text-4xl lg:text-5xl">
            Our Projects
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.08, ease: luxuryEase }}
          className="relative mt-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative h-[520px] w-full overflow-hidden rounded-[2rem] border border-text/10 bg-text shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
            {projects.map((project, index) => (
              <div
                key={project.name}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  index === currentIndex
                    ? "scale-100 opacity-100"
                    : "scale-105 opacity-0"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,43,43,0.08)_0%,rgba(43,43,43,0.42)_100%)]" />
              </div>
            ))}

            <div className="absolute left-1/2 top-8 z-10 -translate-x-1/2 text-center">
              <div className="font-display text-xl tracking-wide text-white sm:text-2xl">
                {projects[currentIndex].name}
              </div>
            </div>

            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-4 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-text transition-all duration-500 hover:bg-white/90"
              aria-label="Previous slide"
            >
              <span className="text-2xl leading-none">←</span>
            </button>

            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-4 top-1/2 z-20 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-text transition-all duration-500 hover:bg-white/90"
              aria-label="Next slide"
            >
              <span className="text-2xl leading-none">→</span>
            </button>

            <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/22 px-3 py-2 backdrop-blur-sm">
              {projects.map((project, index) => (
                <button
                  key={project.name}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    index === currentIndex
                      ? "w-8 bg-white"
                      : "w-2.5 bg-white/45 hover:bg-white/70"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
