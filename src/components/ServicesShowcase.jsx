import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { services } from "../data/services";

function ServiceLayer({ service, index, total, progress }) {
  const segment = 1 / total;
  const center = segment * index + segment / 2;
  const start = Math.max(0, center - segment * 0.72);
  const end = Math.min(1, center + segment * 0.72);

  const opacity =
    index === 0
      ? useTransform(
          progress,
          [0, center + segment * 0.18, end],
          [1, 1, 0]
        )
      : index === total - 1
        ? useTransform(
            progress,
            [start, center - segment * 0.18, 1],
            [0, 1, 1]
          )
        : useTransform(
            progress,
            [start, center - segment * 0.18, center + segment * 0.18, end],
            [0, 1, 1, 0]
          );
  const scale = useTransform(progress, [start, center, end], [1.12, 1.04, 1]);
  const imageY = useTransform(progress, [start, center, end], ["-2%", "0%", "2%"]);
  const textY = useTransform(progress, [start, center, end], [36, 0, -18]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <motion.div style={{ scale, y: imageY }} className="absolute inset-0">
        <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,11,8,0.18)_0%,rgba(6,11,8,0.30)_34%,rgba(6,11,8,0.62)_100%)]" />

      <motion.div
        style={{ opacity, y: textY }}
        className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-end px-6 pb-14 pt-24 text-white md:px-10 lg:px-16 lg:pb-20"
      >
        <div className="max-w-3xl text-center md:text-left">
          <p className="text-xs uppercase tracking-[0.34em] text-white/65">
            Our Services
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.7rem,7vw,5.75rem)] leading-[0.96] tracking-[-0.03em] text-white">
            {service.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/84 sm:text-base md:mx-0 md:text-lg">
            {service.description}
          </p>
          <a
            href={
              service.slug === "installation"
                ? "/services/installation.html"
                : service.slug === "maintenance"
                  ? "/services/maintenance.html"
                  : service.slug === "winterization"
                    ? "/services/winterization.html"
                    : service.slug === "backflow-testing"
                      ? "/services/backflow.html"
                      : "/services/lighting.html"
            }
            className="mt-8 inline-flex items-center justify-center rounded-full border border-accent/40 bg-white/14 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition duration-500 hover:bg-white/20"
          >
            Explore Service →
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ServicesShowcase() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#eef3eb]"
      style={{ height: `${services.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {services.map((service, index) => (
          <ServiceLayer
            key={service.slug}
            service={service}
            index={index}
            total={services.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
