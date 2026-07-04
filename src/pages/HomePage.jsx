import React from "react";
import CitiesWeServe from "../components/CitiesWeServe";
import CoreValuesSection from "../components/CoreValuesSection";
import Hero from "../components/Hero";
import ProjectsShowcase from "../components/ProjectsShowcase";
import ServicesGrid from "../components/ServicesGrid";
import TestimonialsSection from "../components/TestimonialsSection";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProjectsShowcase />

      <ServicesGrid />
      <CoreValuesSection />
      <CitiesWeServe />
      <TestimonialsSection />

      <Contact />
    </>
  );
}
