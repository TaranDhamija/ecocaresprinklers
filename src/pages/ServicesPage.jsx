import React from "react";
import { motion } from "framer-motion";
import { services } from "../data/services";
import { fadeUp, luxuryEase } from "../utils/animations";

const heroImage = "/assets/services/installation.jpg";

export default function ServicesPage() {
  return (
    <>
      <section className="relative flex h-[60vh] min-h-[28rem] items-center justify-center overflow-hidden bg-text text-white">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Eco Cares services"
            className="h-full w-full object-cover opacity-55"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,43,43,0.26)_0%,rgba(43,43,43,0.54)_100%)]" />

        <div className="relative z-10 px-6 text-center">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-display text-4xl text-white sm:text-5xl md:text-6xl"
          >
            Our Services
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mt-4 text-lg text-white/80"
          >
            Thoughtfully designed irrigation and outdoor systems.
          </motion.p>
        </div>
      </section>

      <section className="bg-secondary px-6 py-16 sm:px-8 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-16 md:space-y-24">
          {services.map((service, index) => (
            <motion.a
              key={service.title}
              href={
                service.slug === "installation"
                  ? "/services/installation.html"
                  : service.slug === "maintenance"
                    ? "/services/maintenance.html"
                    : service.slug === "winterization"
                      ? "/services/winterization.html"
                      : service.slug === "backflow-testing"
                        ? "/services/backflow.html"
                        : "/services/lighting.html"
              }
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                delay: index * 0.06,
                ease: luxuryEase,
              }}
              className={`animate-fadeUp flex flex-col items-center gap-6 md:grid md:grid-cols-2 md:gap-12 ${
                index % 2 !== 0 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="group w-full overflow-hidden rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-[260px] w-full object-cover object-center transition duration-700 group-hover:scale-105 sm:h-[300px] md:h-[420px]"
                  loading="lazy"
                />
              </div>

              <div className="w-full space-y-4 text-center md:space-y-6 md:text-left">
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-text/50">
                  Eco Cares Service
                </p>
                <h2 className="text-2xl font-display leading-tight text-text sm:text-3xl md:text-5xl">
                  {service.title}
                </h2>
                <p className="mx-auto max-w-md text-base leading-relaxed text-text/70 sm:text-lg md:mx-0">
                  {service.description}
                </p>
              </div>

              {index !== services.length - 1 ? (
                <div className="my-6 block h-[1px] w-full bg-text/10 md:hidden" />
              ) : null}
            </motion.a>
          ))}
        </div>
      </section>

      <section className="bg-highlight px-6 pb-8 pt-4 sm:pb-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.85, ease: luxuryEase }}
            className="rounded-[2rem] border border-black/5 bg-white/88 px-6 py-10 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-sm sm:px-10"
          >
            <p className="text-[0.72rem] uppercase tracking-[0.3em] text-sage-600">
              Quick help
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
              Not sure which service you need?
            </h2>
            <a
              href="tel:+17782451919"
              className="mt-8 inline-flex items-center justify-center rounded-[50px] bg-accent px-8 py-4 text-center text-sm font-medium text-white shadow-md transition duration-500 hover:-translate-y-1 hover:bg-accent/90"
            >
              Talk to an Expert — It’s Free
            </a>
          </motion.div>
        </div>
      </section>

      <section
        id="Consultation"
        className="relative overflow-hidden bg-text px-6 py-20 text-white sm:py-24"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,43,43,0.76)_0%,rgba(43,43,43,0.88)_100%)]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: luxuryEase }}
          >
            <p className="text-[0.72rem] uppercase tracking-[0.32em] text-white/70">
              Consultation
            </p>
            <h2 className="mt-5 font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              Get a Free Consultation
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
              Tell us about the property, your irrigation needs, or the outdoor
              atmosphere you want to create. We’ll help you plan the next step
              with clarity and care.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="mailto:info.ecocareconstructions@gmail.com"
                className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-sm font-medium text-white shadow-md transition hover:bg-accent/90"
              >
                info.ecocareconstructions@gmail.com
              </a>
              <a
                href="tel:+17782451919"
                className="inline-flex items-center justify-center rounded-full border border-accent/45 bg-white/10 px-8 py-3.5 text-sm font-medium text-white"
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
