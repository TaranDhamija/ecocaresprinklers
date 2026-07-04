import React, { useEffect, useState } from "react";

const instagramIcon = (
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
    <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <path d="M17.5 6.5h.01" />
  </svg>
);

const NAV_SCROLL_THRESHOLD = 50;

const Navbar = ({ page = "home" }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > NAV_SCROLL_THRESHOLD);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isServicesPage = page === "services";
  const isAboutPage = page === "about";
  const isServiceDetailPage = page === "service-detail";

  const links = isServicesPage
    ? [
        { href: "/index.html", label: "Home" },
        { href: "/about.html", label: "About" },
        { href: "/services.html", label: "Services" },
        { href: "#Consultation", label: "Consultation" },
      ]
    : isAboutPage
      ? [
          { href: "/index.html", label: "Home" },
          { href: "/about.html", label: "About" },
          { href: "/services.html", label: "Services" },
          { href: "/index.html#contact", label: "Contact" },
        ]
      : isServiceDetailPage
        ? [
            { href: "/index.html", label: "Home" },
            { href: "/about.html", label: "About" },
            { href: "/services.html", label: "Services" },
            { href: "/index.html#contact", label: "Contact" },
          ]
        : [
            { href: "/index.html", label: "Home" },
            { href: "/about.html", label: "About" },
            { href: "/services.html", label: "Services" },
            { href: "#contact", label: "Contact" },
          ];

  const isLinkActive = (label) => {
    if ((isServicesPage || isServiceDetailPage) && label === "Services") {
      return true;
    }

    if (page === "home" && label === "Home") {
      return true;
    }

    if (isAboutPage && label === "About") {
      return true;
    }

    return false;
  };

  return (
    <>
      <nav className="sticky top-0 z-[70] w-full transition-all duration-500">
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
          <div className="flex items-center justify-between gap-4 rounded-full border border-accent/20 bg-white/80 px-4 py-4 text-text shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-md transition-all duration-500 sm:px-6">
            <a href="/index.html" className="font-display text-lg tracking-[0.18em] text-text transition-colors">
              Eco Cares
            </a>

            <div className="hidden items-center gap-6 text-sm text-text/70 lg:flex">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`transition hover:text-text ${isLinkActive(link.label) ? "text-text" : ""}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <a
                href="https://www.instagram.com/ecocaresprinklers/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Eco Cares on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-white text-text transition duration-500 hover:scale-110 hover:bg-highlight"
              >
                {instagramIcon}
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen((current) => !current)}
              aria-label="Toggle navigation menu"
              className="text-text transition hover:text-text/70 md:hidden"
            >
              ☰
            </button>
          </div>
        </div>

        {isMobileMenuOpen ? (
          <div className="mx-6 mt-3 rounded-3xl border border-text/10 bg-secondary/95 px-6 py-4 text-sm text-text/75 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <a key={link.label} href={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                  {link.label}
                </a>
              ))}
              <a
                href="https://www.instagram.com/ecocaresprinklers/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Eco Cares on Instagram"
                className="mt-2 inline-flex h-11 w-11 items-center justify-center self-center rounded-full border border-accent/40 bg-white text-text transition duration-500 hover:scale-110 hover:bg-highlight"
              >
                {instagramIcon}
              </a>
            </div>
          </div>
        ) : null}
      </nav>

    </>
  );
};

export default Navbar;
