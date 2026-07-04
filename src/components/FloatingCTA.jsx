import React from "react";

const assessmentIcon = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
    <path d="m13 5 7 7-7 7" />
  </svg>
);

const phoneIcon = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.61 2.62a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6.09 6.09l1.46-1.27a2 2 0 0 1 2.11-.45c.84.28 1.72.49 2.62.61A2 2 0 0 1 22 16.92z" />
  </svg>
);

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-5 right-4 z-[90] flex flex-col gap-3 rounded-full border border-accent/30 bg-white/90 p-2 shadow-lg backdrop-blur-md sm:bottom-6 sm:right-6">
      <a
        href="#contact"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white shadow-md transition duration-500 hover:-translate-y-1 hover:bg-accent/90 sm:px-6"
      >
        {assessmentIcon}
        <span>Schedule Free Assessment</span>
      </a>

      <a
        href="tel:+17782451919"
        className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/40 bg-white px-5 py-3 text-sm font-medium text-text shadow-md transition duration-500 hover:-translate-y-1 hover:bg-highlight sm:px-6"
      >
        {phoneIcon}
        <span>Speak with an Expert</span>
      </a>
    </div>
  );
}
