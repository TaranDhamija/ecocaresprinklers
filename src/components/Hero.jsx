import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

const HERO_IMAGE = "/assets/images/hero.png";

const Hero = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) {
      return undefined;
    }

    const isMobile = window.matchMedia("(max-width: 767px)");
    let frameId = 0;

    const updateContent = () => {
      frameId = 0;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const progress = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(rect.height - viewportHeight, 1))
      );
      const translateY = isMobile.matches ? progress * 20 : progress * 40;
      const opacity = isMobile.matches ? 1 - progress * 0.3 : 1 - progress * 0.6;

      content.style.transform = `translate3d(0, ${translateY}px, 0)`;
      content.style.opacity = `${opacity}`;
    };

    const onScroll = () => {
      if (frameId) {
        return;
      }

      frameId = window.requestAnimationFrame(updateContent);
    };

    updateContent();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <section id="home" ref={sectionRef} className="hero">
      <div className="hero-inner">
        <div
          className="hero-media"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
          aria-hidden="true"
        />
        <div className="hero-overlay" aria-hidden="true" />

        <div ref={contentRef} className="hero-content">
          <div className="mx-auto max-w-5xl">
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="hero-title"
            >
              ECO CARE IRRIGATION
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="hero-subtitle"
            >
              Lawn Sprinklers
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
