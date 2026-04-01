import React from "react";
import { motion } from "framer-motion";
import { luxuryEase } from "../utils/animations";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: "0.9em" },
  visible: {
    opacity: 1,
    y: "0em",
    transition: {
      duration: 0.9,
      ease: luxuryEase,
    },
  },
};

export default function AnimatedText({
  text,
  as: Tag = "h2",
  className = "",
  split = "words",
}) {
  const segments =
    split === "letters"
      ? text.split("")
      : text.split(" ").flatMap((word, index, array) =>
          index === array.length - 1 ? [word] : [word, " "],
        );

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      aria-label={text}
    >
      <Tag className={className}>
        {segments.map((segment, index) => (
          <span
            key={`${segment}-${index}`}
            className="inline-block overflow-hidden align-top"
          >
            {segment === " " ? (
              <span className="inline-block w-[0.35em]" aria-hidden="true" />
            ) : (
              <motion.span variants={item} className="inline-block will-change-transform">
                {segment}
              </motion.span>
            )}
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
