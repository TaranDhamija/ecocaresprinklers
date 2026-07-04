import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const serviceOptions = [
  "Installation",
  "Maintenance",
  "Winterization",
  "Backflow Testing",
  "Landscape Lighting",
];

const infoCards = [
  { label: "Phone", value: "+1 (800) ECO-CARE" },
  { label: "Email", value: "info.ecocareconstructions@gmail.com" },
  {
    label: "Hours",
    value: "Mon–Fri: 8am–6pm",
    secondary: "Sat: 9am–3pm",
  },
];

const WHATSAPP_PHONE_NUMBER = "17782451919";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  description: "",
};

const inputBaseClass =
  "w-full rounded-2xl border bg-white/92 p-4 text-text outline-none transition duration-500 focus:-translate-y-0.5 focus:border-accent focus:shadow-[0_8px_30px_rgba(0,0,0,0.05)]";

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
    console.log("Form submit triggered");
    const submittedForm = event.currentTarget;

    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }

    if (!form.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    } else if (!/^[+()\d\s-]{7,}$/.test(form.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      console.warn("Contact form validation failed:", nextErrors);
      setSubmitState({ type: "", message: "", submitting: false });
      return;
    }

    setSubmitState({ type: "", message: "", submitting: true });

    try {
      const formData = {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        service: form.service,
        message: form.description.trim(),
      };
      const message = `
Hi, I’d like to request a free site assessment.

Name: ${formData.fullName}
Phone: ${formData.phone}
Email: ${formData.email || "N/A"}
Service Needed: ${formData.service || "N/A"}
Project Details: ${formData.message || "N/A"}
`.trim();
      const encodedMessage = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;

      console.log("Opening WhatsApp with data:", formData);
      window.open(whatsappURL, "_blank", "noopener,noreferrer");

      setForm(initialForm);
      if (submittedForm && typeof submittedForm.reset === "function") {
        submittedForm.reset();
      } else {
        console.warn("Form reset skipped because form element was unavailable.");
      }
      setSubmitState({
        type: "success",
        message: "WhatsApp opened with your request details.",
        submitting: false,
      });
    } catch (error) {
      console.error("WhatsApp launch failed:", error);
      setSubmitState({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        submitting: false,
      });
    }
  };

  const fieldClassName = (field) =>
    `${inputBaseClass} ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:shadow-[0_12px_30px_rgba(220,38,38,0.12)]"
        : "border-primary"
    }`;

  return (
    <section
      id="contact"
      className="overflow-hidden bg-secondary py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          tag="Consultation"
          title="Request a Free Site Assessment"
          subtitle="A modern consultation process designed to give you clarity quickly, without pressure or guesswork."
        />

        <div className="space-y-8">
          <Reveal className="rounded-[2rem]" delay={1}>
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-md sm:p-8"
              noValidate
            >
              <div className="border-b border-black/5 pb-6">
                <h2 className="heading-primary text-3xl md:text-4xl lg:text-5xl">
                  Request a Free Site Assessment
                </h2>
                <p className="mt-3 text-sm leading-7 text-sage-600">
                  Only full name and phone number are required.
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
                    Email Address{" "}
                    <span className="text-xs font-normal text-sage-600">
                      (optional)
                    </span>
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
                    Phone Number *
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
                    Service Needed{" "}
                    <span className="text-xs font-normal text-sage-600">
                      (optional)
                    </span>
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
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <label
                      htmlFor="project-description"
                      className="block text-sm font-medium text-forest-900"
                    >
                      Project Description{" "}
                      <span className="text-xs font-normal text-sage-600">
                        (optional)
                      </span>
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
                  className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-medium text-white shadow-md transition duration-500 hover:-translate-y-1 hover:bg-accent/90 disabled:cursor-not-allowed"
                >
                  <FaWhatsapp className="text-base" aria-hidden="true" />
                  <span>Send My Request</span>
                </button>
              </div>
              {submitState.message ? (
                <p
                  className={`mt-4 text-sm ${
                    submitState.type === "success"
                      ? "text-accent"
                      : "text-red-500"
                  }`}
                >
                  {submitState.message}
                </p>
              ) : null}
            </form>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {infoCards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-[1.6rem] border border-black/5 bg-white/88 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
                >
                  <p className="text-[0.72rem] uppercase tracking-[0.28em] text-sage-600">
                    {card.label}
                  </p>
                  <p className="mt-3 break-words font-display text-2xl leading-tight text-forest-900">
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
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
