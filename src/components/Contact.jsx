import React, { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const serviceOptions = [
  "Drip Irrigation System",
  "Lawn Sprinkler System",
  "Smart Wi-Fi Controller Upgrade",
  "Water Audit",
  "Landscape Design",
  "System Maintenance / Repair",
  "Commercial / Multi-family",
  "Not sure — need advice",
];

const propertyOptions = [
  "Single-family home",
  "Multi-family / Apartment",
  "Commercial property",
  "HOA / Community",
  "Restaurant / Retail",
  "Other",
];

const infoCards = [
  { label: "Phone", value: "+1 (800) ECO-CARE" },
  { label: "Email", value: "hello@ecocares.com" },
  {
    label: "Hours",
    value: "Mon–Fri: 8am–6pm",
    secondary: "Sat: 9am–3pm",
  },
  {
    label: "Service Area",
    value: "Greater Metro Area & Surrounding Suburbs",
  },
];

const consultationPromise = [
  "Honest, pressure-free advice",
  "Detailed written proposal within 48hrs",
  "No obligation, ever",
  "Rebate research included",
];

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mgopzbpr";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  propertyType: "",
  description: "",
};

const inputBaseClass =
  "w-full rounded-2xl border bg-white/88 p-4 text-forest-900 outline-none transition duration-500 focus:-translate-y-0.5 focus:border-forest-500 focus:shadow-[0_12px_30px_rgba(79,138,91,0.12)]";

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({
    type: "",
    message: "",
    submitting: false,
  });

  const handleChange = (field) => (event) => {
    const value =
      field === "description"
        ? event.target.value.slice(0, 500)
        : event.target.value;

    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    }

    if (form.phone.trim() && !/^[+()\d\s-]{7,}$/.test(form.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (!form.service) {
      nextErrors.service = "Please select a service you're interested in.";
    }

    if (!form.propertyType) {
      nextErrors.propertyType = "Please select your property type.";
    }

    if (!form.description.trim()) {
      nextErrors.description = "Please describe your project goals.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState({ type: "", message: "", submitting: false });
      return;
    }

    setSubmitState({ type: "", message: "", submitting: true });

    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setForm(initialForm);
      event.currentTarget.reset();
      setSubmitState({
        type: "success",
        message: "Thank you! Your request has been submitted.",
        submitting: false,
      });
    } catch (error) {
      setSubmitState({
        type: "error",
        message: "Something went wrong. Please try again.",
        submitting: false,
      });
    }
  };

  const fieldClassName = (field) =>
    `${inputBaseClass} ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:shadow-[0_12px_30px_rgba(220,38,38,0.12)]"
        : "border-forest-200"
    }`;

  return (
    <section
      id="contact"
      className="overflow-hidden bg-[linear-gradient(180deg,#f3f5ef_0%,#ebe7de_100%)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          tag="Consultation"
          title="Request a Free Site Assessment"
          subtitle="A modern consultation process designed to give you clarity quickly, without pressure or guesswork."
        />

        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {infoCards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-[1.6rem] border border-black/5 bg-white/82 p-6 shadow-[0_18px_50px_rgba(22,49,31,0.06)]"
                >
                  <p className="text-[0.72rem] uppercase tracking-[0.28em] text-sage-600">
                    {card.label}
                  </p>
                  <p className="mt-3 font-display text-2xl leading-tight text-forest-900">
                    {card.value}
                  </p>
                  {card.secondary ? (
                    <p className="mt-2 text-sm leading-7 text-sage-600">
                      {card.secondary}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="rounded-[1.9rem] bg-[linear-gradient(180deg,#255b34_0%,#16311f_100%)] p-7 text-white shadow-[0_24px_70px_rgba(22,49,31,0.18)]">
              <p className="text-[0.72rem] uppercase tracking-[0.3em] text-forest-200">
                Our Consultation Promise
              </p>
              <h3 className="mt-4 font-display text-3xl leading-tight">
                Clear advice from the first conversation
              </h3>
              <div className="mt-6 space-y-3">
                {consultationPromise.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-forest-200" />
                    <p className="text-sm leading-7 text-forest-50">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <Reveal className="rounded-[2rem]" delay={1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-white/70 bg-white/86 p-6 shadow-[0_26px_90px_rgba(33,46,38,0.10)] backdrop-blur-md sm:p-8"
              noValidate
            >
              <input
                type="hidden"
                name="_subject"
                value="New Inquiry - Eco Cares"
              />
              <div className="border-b border-black/5 pb-6">
                <h2 className="font-display text-3xl leading-tight text-forest-900 sm:text-4xl">
                  Request a Free Site Assessment
                </h2>
                <p className="mt-3 text-sm leading-7 text-sage-600">
                  All fields marked with * are required.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="full-name"
                    className="mb-2 block text-sm font-medium text-forest-900"
                  >
                    Full Name *
                  </label>
                  <input
                    id="full-name"
                    name="Full Name"
                    value={form.fullName}
                    onChange={handleChange("fullName")}
                    className={fieldClassName("fullName")}
                    placeholder="Your full name"
                  />
                  {errors.fullName ? (
                    <p className="mt-2 text-sm text-red-500">{errors.fullName}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="email-address"
                    className="mb-2 block text-sm font-medium text-forest-900"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email-address"
                    name="Email Address"
                    type="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    className={fieldClassName("email")}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p className="mt-2 text-sm text-red-500">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-forest-900"
                  >
                    Phone Number{" "}
                    <span className="text-xs font-normal text-sage-600">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="phone"
                    name="Phone Number"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange("phone")}
                    className={fieldClassName("phone")}
                    placeholder="+1 (555) 000-0000"
                  />
                  <p className="mt-2 text-sm text-sage-600">
                    We'll only call if needed to clarify your request.
                  </p>
                  {errors.phone ? (
                    <p className="mt-2 text-sm text-red-500">{errors.phone}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="service-needed"
                    className="mb-2 block text-sm font-medium text-forest-900"
                  >
                    Service Needed *
                  </label>
                  <select
                    id="service-needed"
                    name="Service Needed"
                    value={form.service}
                    onChange={handleChange("service")}
                    className={fieldClassName("service")}
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <p className="mt-2 text-sm text-red-500">{errors.service}</p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="property-type"
                    className="mb-2 block text-sm font-medium text-forest-900"
                  >
                    Property Type *
                  </label>
                  <select
                    id="property-type"
                    name="Property Type"
                    value={form.propertyType}
                    onChange={handleChange("propertyType")}
                    className={fieldClassName("propertyType")}
                  >
                    <option value="">Select your property type</option>
                    {propertyOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.propertyType ? (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.propertyType}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <label
                      htmlFor="project-description"
                      className="block text-sm font-medium text-forest-900"
                    >
                      Project Description *
                    </label>
                    <p className="text-sm text-sage-600">
                      {form.description.length}/500
                    </p>
                  </div>
                  <textarea
                    id="project-description"
                    name="Project Details"
                    value={form.description}
                    onChange={handleChange("description")}
                    rows="6"
                    className={fieldClassName("description")}
                    placeholder="Describe your property, current irrigation setup, and what you're hoping to achieve..."
                  />
                  {errors.description ? (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.description}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-sm leading-7 text-sage-600">
                  We’ll review your request, research any relevant local rebates,
                  and follow up with next steps quickly.
                </p>
                <button
                  type="submit"
                  disabled={submitState.submitting}
                  className="inline-flex items-center justify-center rounded-full bg-forest-900 px-8 py-4 text-sm font-medium text-white shadow-[0_18px_40px_rgba(22,49,31,0.20)] transition duration-500 hover:-translate-y-1 hover:bg-forest-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  Send My Request
                </button>
              </div>
              {submitState.message ? (
                <p
                  className={`mt-4 text-sm ${
                    submitState.type === "success"
                      ? "text-forest-700"
                      : "text-red-500"
                  }`}
                >
                  {submitState.message}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
