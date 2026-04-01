import React from "react";
import { motion } from "framer-motion";
import AnimatedText from "./AnimatedText";
import { fadeUp } from "../utils/animations";

export default function SectionHeader({
  tag,
  tagIcon: TagIcon,
  title,
  subtitle,
  center = true,
  light = false,
}) {
  return (
    <div className={`mb-14 ${center ? "text-center" : ""}`}>
      {tag && (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className={`${center ? "flex justify-center" : ""} mb-4`}
        >
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium ${
              light
                ? "border-white/20 bg-white/10 text-white"
                : "border-forest-200 bg-forest-50 text-forest-700"
            }`}
          >
            {TagIcon && <TagIcon size={14} />}
            {tag}
          </span>
        </motion.div>
      )}
      <motion.div
        variants={fadeUp}
        custom={1}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <AnimatedText
          as="h2"
          text={title.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "")}
          className={`font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
            light ? "text-white" : "text-forest-900"
          }`}
        />
      </motion.div>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className={`mt-4 max-w-2xl text-lg leading-relaxed ${
            center ? "mx-auto" : ""
          } ${light ? "text-forest-200" : "text-sage-600"}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
