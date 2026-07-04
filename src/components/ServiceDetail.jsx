import React from "react";
import { motion } from "framer-motion";
import { luxuryEase } from "../utils/animations";

export default function ServiceDetail({
  title,
  description,
  subtitle,
  longDescription,
  introTitle,
  introDetails,
  images,
  features,
  process = [],
}) {
  return (
    <div className="bg-secondary">
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden md:min-h-screen">
        <motion.img
          src={images[0]}
          alt={title}
          initial={{ scale: 1.04, opacity: 0.78 }}
          animate={{ scale: 1.1, opacity: 1 }}
          transition={{ duration: 8, ease: luxuryEase }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,43,43,0.20)_0%,rgba(43,43,43,0.40)_50%,rgba(43,43,43,0.58)_100%)]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: luxuryEase }}
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-28 text-center md:px-16"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.32em] text-white/70">
            Our Services
          </p>
          <h1 className="font-display text-4xl leading-[0.95] text-white md:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/82 md:text-xl md:leading-9">
            {subtitle || description}
          </p>
        </motion.div>
      </section>

      <section className="px-6 py-20 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-16 md:space-y-24">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.75, ease: luxuryEase }}
              className="space-y-6"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-sage-600">
                Service Overview
              </p>
              <h2 className="font-display text-3xl leading-tight text-forest-900 md:text-5xl">
                {introTitle || `Why ${title.toLowerCase()} matters`}
              </h2>
              <div className="space-y-5 text-base leading-8 text-sage-700 md:text-lg">
                {(introDetails || longDescription)
                  .split("\n\n")
                  .map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
              </div>
              <p className="max-w-2xl text-base leading-8 text-sage-600 md:text-lg">
                {description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.75, delay: 0.08, ease: luxuryEase }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div className="overflow-hidden rounded-[2rem] shadow-[0_30px_100px_rgba(22,49,31,0.10)] sm:col-span-2">
                <img
                  src={images[1] || images[0]}
                  alt={`${title} featured detail`}
                  className="h-[22rem] w-full object-cover transition duration-700 hover:scale-[1.03] md:h-[28rem]"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden rounded-[1.75rem] shadow-[0_24px_80px_rgba(22,49,31,0.10)]">
                <img
                  src={images[2] || images[0]}
                  alt={`${title} supporting visual one`}
                  className="h-52 w-full object-cover transition duration-700 hover:scale-[1.04] md:h-64"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden rounded-[1.75rem] bg-highlight p-8 shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
                <p className="text-xs uppercase tracking-[0.26em] text-sage-600">
                  For Properties That Value
                </p>
                <p className="mt-5 font-display text-2xl leading-tight text-forest-900">
                  Precision, longevity, and a cleaner outdoor experience.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: luxuryEase }}
            className="space-y-8"
          >
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.28em] text-sage-600">
                Image Gallery
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 md:text-5xl">
                A closer look at the standard we bring to every project
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.8fr]">
              {images.map((img, i) => (
                <div
                  key={i}
                  className={`group overflow-hidden rounded-[1.75rem] shadow-[0_28px_90px_rgba(22,49,31,0.10)] ${
                    i === 0 ? "sm:col-span-2 xl:row-span-2 xl:min-h-[32rem]" : ""
                  }`}
                >
                  <img
                    src={img}
                    alt={`${title} gallery ${i + 1}`}
                    className={`w-full object-cover transition duration-700 group-hover:scale-[1.05] ${
                      i === 0 ? "h-[20rem] xl:h-full" : "h-[16rem]"
                    }`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: luxuryEase }}
            className="space-y-8"
          >
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.28em] text-sage-600">
                Why This Service Matters
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 md:text-5xl">
                Designed to create value well beyond the day of installation
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="rounded-[1.75rem] border border-primary bg-white/84 p-7 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-sm"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-sage-500">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-5 font-display text-2xl leading-tight text-forest-900">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-sage-700">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: luxuryEase }}
            className="space-y-8"
          >
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.28em] text-sage-600">
                Process
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-forest-900 md:text-5xl">
                A refined process that keeps every step clear and intentional
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {process.map((step, index) => (
                <div
                  key={step.title}
                  className="rounded-[1.75rem] bg-highlight p-7 shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-sage-500">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-5 font-display text-2xl leading-tight text-forest-900">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-sage-700">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: luxuryEase }}
            className="overflow-hidden rounded-[2rem] bg-text px-6 py-12 text-center shadow-[0_8px_30px_rgba(0,0,0,0.05)] md:px-12 md:py-16"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
              Request a Free Site Assessment
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-white md:text-5xl">
              Let’s create a cleaner, more efficient outdoor system for your property.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
              Every consultation is thoughtful, pressure-free, and focused on what will perform best for your landscape over time.
            </p>
            <a
              href="/index.html#contact"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-medium text-white shadow-md transition duration-500 hover:-translate-y-1 hover:bg-accent/90"
            >
              Schedule a Free Assessment
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
