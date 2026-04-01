import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedText from "../components/AnimatedText";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import ServiceCard from "../components/ServiceCard";
import { fadeIn, fadeUp, luxuryEase, stagger } from "../utils/animations";

const heroImage =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80";

const consultationImage =
  "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80";

const audiences = [
  {
    title: "Residential estates",
    description:
      "Calm, low-visibility systems designed to protect gardens, lawns, and outdoor entertaining spaces with minimal intervention.",
  },
  {
    title: "Commercial properties",
    description:
      "Reliable, efficient infrastructure that supports hospitality, retail, and workplace landscapes without interrupting day-to-day operations.",
  },
];

const services = [
  {
    title: "Residential and Commercial Services",
    kicker: "Signature service",
    icon: "01",
    description:
      "End-to-end outdoor water management tailored for private homes, hospitality projects, and commercial landscapes that need refined performance.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Automatic Irrigation System",
    kicker: "Smart automation",
    icon: "02",
    description:
      "Weather-aware irrigation controls that adapt quietly to seasonal changes, occupancy, and planting needs while reducing unnecessary consumption.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "New System Installation",
    kicker: "New build",
    icon: "03",
    description:
      "Thoughtful system planning and installation for new properties, renovations, and landscape upgrades with an emphasis on longevity and clean execution.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Repair and Maintenance",
    kicker: "Ongoing care",
    icon: "04",
    description:
      "Fast, detail-oriented repairs and maintenance programs that keep systems efficient, discreet, and ready for peak seasonal demand.",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Backflow Testing",
    kicker: "Compliance",
    icon: "05",
    description:
      "Certified backflow testing that protects water quality, supports code compliance, and gives owners confidence in long-term system safety.",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Landscape Lighting",
    kicker: "Evening atmosphere",
    icon: "06",
    description:
      "Subtle exterior lighting design that extends the life of the landscape after dark and enhances pathways, architecture, and outdoor gathering spaces.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function ServicesPage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, -80]);
  const heroContentY = useTransform(scrollY, [0, 700], [0, 36]);

  return (
    <>
      <section
        id="Home"
        className="relative overflow-hidden bg-stone-950 px-6 pb-20 pt-32 text-white sm:pb-24 lg:pb-28"
      >
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img
            src={heroImage}
            alt="Premium outdoor living landscape"
            className="h-full w-full object-cover opacity-60"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,11,8,0.28)_0%,rgba(6,11,8,0.78)_72%,rgba(6,11,8,0.94)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(200,224,203,0.24),transparent_28%)]" />

        <motion.div
          style={{ y: heroContentY }}
          className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end"
        >
          <div className="max-w-3xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mb-6 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-stone-200"
            >
              Services
            </motion.div>
            <AnimatedText
              as="h1"
              text="Outdoor solutions crafted with eco-conscious precision"
              className="font-display text-5xl leading-[0.94] text-white sm:text-6xl lg:text-7xl"
            />
            <motion.p
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              custom={5}
              className="mt-6 max-w-2xl text-base leading-8 text-stone-200 sm:text-lg"
            >
              A dedicated services page for residential and commercial clients
              seeking sustainable irrigation, discreet technology, and a
              polished outdoor experience that feels premium at every touchpoint.
            </motion.p>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={6}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#Services"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-medium text-stone-950 shadow-[0_22px_60px_rgba(255,255,255,0.12)]"
              >
                Explore services
              </a>
              <a
                href="#Consultation"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/8 px-7 py-3.5 text-sm font-medium text-white"
              >
                Get a free consultation
              </a>
            </motion.div>
          </div>

          <Reveal className="rounded-[2rem]" delay={2}>
            <div className="rounded-[2rem] border border-white/12 bg-white/10 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.22)] backdrop-blur-md">
              <p className="text-[0.72rem] uppercase tracking-[0.3em] text-stone-300">
                Built for modern landscapes
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {audiences.map((audience) => (
                  <div
                    key={audience.title}
                    className="rounded-[1.4rem] border border-white/10 bg-black/10 p-5"
                  >
                    <h2 className="font-display text-2xl text-white">
                      {audience.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-stone-200">
                      {audience.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </motion.div>
      </section>

      <section
        id="Services"
        className="bg-[linear-gradient(180deg,#f6f4ee_0%,#eff3eb_100%)] px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            tag="What we do"
            title="A complete suite of <br /> irrigation and outdoor services"
            subtitle="Each service combines environmental responsibility, technical accuracy, and a calm visual language inspired by premium hospitality and luxury real estate."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-7 md:grid-cols-2 xl:grid-cols-3"
          >
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-[#eef2e8] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            tag="Why clients choose us"
            title="Clean execution, measured details, <br /> and long-term stewardship"
            subtitle="The page is designed to feel spacious and premium, while the service promise stays practical: reliable systems, lower waste, and beautiful outdoor performance."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Eco-led planning",
                copy: "We reduce waste at the design stage with efficient layouts, smart zoning, and system choices that align with landscape needs.",
              },
              {
                title: "Premium presentation",
                copy: "Installations are designed to feel discreet and intentional, supporting architecture and landscape design instead of competing with it.",
              },
              {
                title: "Responsive support",
                copy: "From seasonal tune-ups to urgent repairs, our maintenance approach keeps systems performing beautifully over time.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.85,
                  delay: index * 0.1,
                  ease: luxuryEase,
                }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 28px 80px rgba(22, 49, 31, 0.10)",
                }}
                className="rounded-[1.8rem] border border-black/5 bg-white p-7 shadow-[0_18px_50px_rgba(22,49,31,0.06)]"
              >
                <p className="text-[0.72rem] uppercase tracking-[0.28em] text-sage-600">
                  0{index + 1}
                </p>
                <h3 className="mt-4 font-display text-2xl text-forest-900">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-sage-600">
                  {item.copy}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#eef2e8_0%,#e6edde_100%)] px-6 pb-8 pt-4 sm:pb-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.85, ease: luxuryEase }}
            className="rounded-[2rem] border border-black/5 bg-white/80 px-6 py-10 shadow-[0_18px_50px_rgba(22,49,31,0.08)] backdrop-blur-sm sm:px-10"
          >
            <p className="text-[0.72rem] uppercase tracking-[0.3em] text-sage-600">
              Quick help
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
              Not sure which service you need?
            </h2>
            <a
              href="tel:+17782451919"
              className="mt-8 inline-flex items-center justify-center rounded-[50px] bg-forest-700 px-8 py-4 text-center text-sm font-medium text-white shadow-[0_18px_40px_rgba(37,91,52,0.20)] transition duration-500 hover:-translate-y-1 hover:bg-forest-900"
            >
              Talk to an Expert — It’s Free
            </a>
          </motion.div>
        </div>
      </section>

      <section
        id="Consultation"
        className="relative overflow-hidden bg-stone-950 px-6 py-20 text-white sm:py-24"
      >
        <div className="absolute inset-0">
          <img
            src={consultationImage}
            alt="Elegant outdoor consultation setting"
            className="h-full w-full object-cover opacity-35"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,17,13,0.72)_0%,rgba(9,17,13,0.88)_100%)]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: luxuryEase }}
          >
            <p className="text-[0.72rem] uppercase tracking-[0.32em] text-stone-300">
              Consultation
            </p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              Get a Free Consultation
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-stone-200 sm:text-lg">
              Tell us about the property, your irrigation needs, or the outdoor
              atmosphere you want to create. We’ll help you plan the next step
              with clarity and care.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="mailto:hello@ecocares.com"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-medium text-stone-950 shadow-[0_22px_60px_rgba(255,255,255,0.12)]"
              >
                hello@ecocares.com
              </a>
              <a
                href="tel:+10000000000"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/8 px-8 py-3.5 text-sm font-medium text-white"
              >
                Call for availability
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
