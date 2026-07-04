import React from "react";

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

const whatsappIcon = (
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
    <path d="M20.52 3.48A11.79 11.79 0 0 0 12.07 0C5.49 0 .12 5.35.12 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.25-1.64a11.89 11.89 0 0 0 5.82 1.49h.01c6.58 0 11.95-5.35 11.95-11.95 0-3.19-1.24-6.19-3.51-8.42Z" />
    <path d="M17.16 14.44c-.28-.14-1.64-.81-1.89-.9-.25-.09-.44-.14-.63.14-.18.28-.72.9-.88 1.09-.16.18-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.36-.82-.73-1.37-1.63-1.53-1.91-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.18-.28.28-.46.09-.18.05-.35-.02-.49-.07-.14-.63-1.51-.86-2.07-.23-.55-.46-.48-.63-.49h-.53c-.18 0-.49.07-.74.35s-.98.95-.98 2.32 1 2.68 1.14 2.86c.14.18 1.96 2.99 4.76 4.2.67.29 1.19.47 1.59.6.67.21 1.29.18 1.78.11.54-.08 1.64-.67 1.88-1.32.23-.65.23-1.21.16-1.32-.07-.12-.25-.18-.53-.32Z" />
  </svg>
);

const facebookIcon = (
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
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
  </svg>
);

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/ecocaresprinklers?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    icon: instagramIcon,
  },
  {
    label: "Facebook",
    href: "https://facebook.com/",
    icon: facebookIcon,
  },
];

const quickLinks = [
  { label: "Home", href: "/index.html" },
  { label: "About", href: "/about.html" },
  { label: "Services", href: "/services.html" },
  { label: "Contact", href: "/index.html#contact" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E8E4DC] bg-[#FAF8F3] px-6 pb-16 pt-16 text-[#2B2B2B]">
      <div className="mx-auto max-w-7xl rounded-t-[2rem]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl tracking-[0.08em] text-[#2B2B2B]">
              Eco Cares
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#2B2B2B]">
              Premium irrigation solutions designed for modern landscapes.
            </p>
          </div>

          <div>
            <p className="heading-secondary mb-3">
              Quick Links
            </p>
            <div className="mt-5 flex flex-col gap-4 text-sm text-[#2B2B2B]">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition hover:text-[#6B6B6B]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="heading-secondary mb-3">
              Contact
            </p>
            <div className="mt-5 space-y-4 text-sm leading-7 text-[#2B2B2B]">
              <p>+1 (800) ECO-CARE</p>
              <a
                href="mailto:info.ecocareconstructions@gmail.com"
                className="block break-words transition hover:text-[#6B6B6B]"
              >
                info.ecocareconstructions@gmail.com
              </a>
              <p>Mon–Fri: 8am–6pm</p>
            </div>
            <div className="mt-6 flex items-center justify-center gap-4 md:justify-end">
              <a
                href={socialLinks[0].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={socialLinks[0].label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0D9CC] bg-white text-[#2B2B2B] transition duration-500 hover:scale-105 hover:bg-[#F4EFE6]"
              >
                {socialLinks[0].icon}
              </a>
              <a
                href="https://wa.me/17782451919"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C2A878] px-5 py-3 text-sm font-medium text-white shadow-md transition duration-500 hover:scale-105 hover:bg-[#ae9468]"
              >
                {whatsappIcon}
                <span>Get in touch</span>
              </a>
              <a
                href={socialLinks[1].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={socialLinks[1].label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0D9CC] bg-white text-[#2B2B2B] transition duration-500 hover:scale-105 hover:bg-[#F4EFE6]"
              >
                {socialLinks[1].icon}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-[#E8E4DC] pt-6 text-center md:flex-row md:text-left">
          <p className="text-sm text-[#2B2B2B]">
            © 2026 Eco Cares. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
