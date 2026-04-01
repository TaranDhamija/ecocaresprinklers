import React, { useEffect, useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Preloader from "./Preloader";

const PRELOADER_KEY = "eco-cares-preloader-seen";
const PRELOADER_DURATION = 1800;
const PRELOADER_EXIT_DURATION = 720;

export default function SiteFrame({ children, page = "home" }) {
  const [shouldRenderPreloader, setShouldRenderPreloader] = useState(false);
  const [showPreloader, setShowPreloader] = useState(false);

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
    </>
  );
}
