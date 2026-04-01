import React from "react";
import { motion } from "framer-motion";
import { revealMask } from "../utils/animations";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  amount = 0.25,
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        variants={revealMask}
        custom={delay}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount }}
      >
        {children}
      </motion.div>
    </div>
  );
}
