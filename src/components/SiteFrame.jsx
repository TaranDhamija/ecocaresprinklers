import React, { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Preloader from "./Preloader";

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

const PRELOADER_KEY = "eco-cares-preloader-seen";
const PRELOADER_DURATION = 1800;
const PRELOADER_EXIT_DURATION = 500;

export default function SiteFrame({ children, page = "home" }) {
  const [shouldRenderPreloader, setShouldRenderPreloader] = useState(false);
  const [showPreloader, setShowPreloader] = useState(false);
  const assessmentHref = page === "home" ? "#contact" : "/index.html#contact";
  const ctaActions = [
    {
      key: "call",
      href: "tel:+17782451919",
      label: "Free Call",
      icon: phoneIcon,
    },
    {
      key: "assessment",
      href: assessmentHref,
      label: "Schedule Assessment",
      icon: <FaWhatsapp className="text-base opacity-90" aria-hidden="true" />,
    },
  ];

  useEffect(() => {
    const hasSeenPreloader = sessionStorage.getItem(PRELOADER_KEY) === "true";

    if (hasSeenPreloader) {
      return undefined;
    }

    let revealTimer;
    let removeTimer;

    const startPreloader = () => {
      setShouldRenderPreloader(true);
      setShowPreloader(true);
      sessionStorage.setItem(PRELOADER_KEY, "true");
      document.body.classList.add("preloader-lock");

      revealTimer = window.setTimeout(() => {
        setShowPreloader(false);

        removeTimer = window.setTimeout(() => {
          setShouldRenderPreloader(false);
          document.body.classList.remove("preloader-lock");
        }, PRELOADER_EXIT_DURATION);
      }, PRELOADER_DURATION);
    };

    if (document.readyState === "complete") {
      startPreloader();
    } else {
      window.addEventListener("load", startPreloader, { once: true });
    }

    return () => {
      window.removeEventListener("load", startPreloader);
      window.clearTimeout(revealTimer);
      window.clearTimeout(removeTimer);
      document.body.classList.remove("preloader-lock");
    };
  }, []);

  return (
    <>
      {shouldRenderPreloader ? <Preloader visible={showPreloader} /> : null}
      <div
        className={`site-shell ${
          shouldRenderPreloader ? "is-loading" : "is-ready"
        }`}
      >
        <Navbar page={page} />
        <main>{children}</main>
        <Footer />
      </div>
      <div className="fixed bottom-4 left-1/2 z-[9999] -translate-x-1/2 rounded-full border border-accent/30 bg-white/90 p-2 shadow-lg backdrop-blur-xl transition-all duration-500">
        <div className="flex items-center gap-2 sm:gap-3">
          {ctaActions.map((cta) => (
            <a
              key={cta.key}
              href={cta.href}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium transition duration-500 sm:px-5 sm:text-sm ${
                cta.key === "call"
                  ? "border border-accent/40 bg-white text-text hover:bg-highlight"
                  : "bg-accent text-white shadow-md hover:bg-accent/90"
              }`}
            >
              {cta.icon}
              <span>{cta.label}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
