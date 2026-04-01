import React from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { fadeUp, luxuryEase } from "../utils/animations";

export default function ServiceCard({ service, index }) {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      custom={index}
      whileHover={{
        y: -8,
        boxShadow: "0 30px 80px rgba(22, 49, 31, 0.14)",
      }}
      transition={{ duration: 0.45, ease: luxuryEase }}
      className="group overflow-hidden rounded-[1.9rem] border border-black/5 bg-white/88 shadow-[0_22px_70px_rgba(22,49,31,0.08)] backdrop-blur-sm"
    >
      <Reveal className="h-64" delay={index}>
        <div className="relative h-64 overflow-hidden">
          <motion.img
            src={service.image}
            alt={service.title}
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 1.4, ease: luxuryEase }}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,8,0.02)_0%,rgba(5,10,8,0.42)_100%)]" />
          <div className="absolute left-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-white/15 text-lg text-white backdrop-blur-md">
            {service.icon}
          </div>
        </div>
      </Reveal>
      <div className="space-y-4 p-7">
        <div className="space-y-2">
          <p className="text-[0.72rem] uppercase tracking-[0.28em] text-sage-600">
            {service.kicker}
          </p>
          <h3 className="font-display text-2xl text-forest-900">
            {service.title}
          </h3>
        </div>
        <p className="text-sm leading-7 text-sage-600">{service.description}</p>
      </div>
    </motion.article>
  );
}
