import React, {useState} from "react";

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

const Navbar=({page="home"})=>{const[o,s]=useState(false);
const links=page==="services"
?[{href:"index.html",label:"Home"},{href:"about.html",label:"About"},{href:"services.html",label:"Services"},{href:"#Consultation",label:"Consultation"}]
:page==="about"
?[{href:"index.html",label:"Home"},{href:"about.html",label:"About"},{href:"services.html",label:"Services"},{href:"index.html#contact",label:"Contact"}]
:[{href:"index.html",label:"Home"},{href:"about.html",label:"About"},{href:"services.html",label:"Services"},{href:"#contact",label:"Contact"}];
return(<nav className="fixed w-full z-50">
<div className="mx-auto mt-4 flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[rgba(9,17,13,0.68)] px-4 py-4 shadow-[0_22px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:px-6">
<a href="index.html" className="font-display text-lg tracking-[0.18em] text-white">Eco Cares</a>
<div className="hidden items-center gap-6 text-sm text-stone-200 lg:flex">
{links.map(link=><a key={link.label} href={link.href} className={`transition hover:text-white ${page==="services"&&link.label==="Services"?"text-white":page==="home"&&link.label==="Home"?"text-white":page==="about"&&link.label==="About"?"text-white":""}`}>{link.label}</a>)}
</div>
<div className="hidden items-center gap-3 md:flex">
<a href="tel:+17782451919" className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-200/40 bg-white/8 px-4 py-2.5 text-sm font-medium text-forest-50 transition duration-500 hover:-translate-y-0.5 hover:bg-forest-700/60">
{phoneIcon}
<span>Speak with an Expert</span>
</a>
<a href={page==="home"?"#contact":"index.html#contact"} className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-4 py-2.5 text-sm font-medium text-white shadow-[0_18px_40px_rgba(22,49,31,0.18)] transition duration-500 hover:-translate-y-0.5 hover:bg-forest-900">
{assessmentIcon}
<span>Schedule Free Assessment</span>
</a>
<a href="https://www.instagram.com/ecocaresprinklers/" target="_blank" rel="noopener noreferrer" aria-label="Visit Eco Cares on Instagram" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-200/35 bg-white/8 text-forest-50 transition duration-500 hover:scale-110 hover:bg-forest-700/50 hover:text-white">
{instagramIcon}
</a>
</div>
<button onClick={()=>s(!o)} className="text-white md:hidden">☰</button>
</div>
{o&&<div className="mx-6 mt-3 rounded-3xl border border-white/10 bg-[rgba(9,17,13,0.88)] px-6 py-4 text-sm text-stone-200 shadow-[0_16px_60px_rgba(0,0,0,0.16)] backdrop-blur-xl md:hidden"><div className="flex flex-col gap-3">{links.map(link=><a key={link.label} href={link.href}>{link.label}</a>)}
<a href="tel:+17782451919" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-forest-200/40 bg-white/8 px-4 py-3 text-center text-sm font-medium text-forest-50">{phoneIcon}<span>Speak with an Expert</span></a>
<a href={page==="home"?"#contact":"index.html#contact"} className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-4 py-3 text-center text-sm font-medium text-white">{assessmentIcon}<span>Schedule Free Assessment</span></a>
<a href="https://www.instagram.com/ecocaresprinklers/" target="_blank" rel="noopener noreferrer" aria-label="Visit Eco Cares on Instagram" className="inline-flex h-11 w-11 items-center justify-center self-center rounded-full border border-forest-200/35 bg-white/8 text-forest-50 transition duration-500 hover:scale-110 hover:bg-forest-700/50 hover:text-white">{instagramIcon}</a>
</div></div>}
</nav>)};
export default Navbar;
