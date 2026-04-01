export const luxuryEase = [0.22, 1, 0.36, 1];
export const softEase = [0.45, 0.03, 0.25, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: delay * 0.12,
      ease: luxuryEase,
    },
  }),
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: luxuryEase },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 1,
      delay: delay * 0.12,
      ease: softEase,
    },
  }),
};

export const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

export const revealMask = {
  hidden: { opacity: 0, y: 42, scale: 1.08 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.3,
      delay: delay * 0.12,
      ease: luxuryEase,
    },
  }),
};

export const cardLift = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0 18px 50px rgba(17, 24, 39, 0.06)",
  },
  hover: {
    y: -8,
    scale: 1.01,
    boxShadow: "0 28px 80px rgba(17, 24, 39, 0.14)",
    transition: {
      duration: 0.45,
      ease: softEase,
    },
  },
};
