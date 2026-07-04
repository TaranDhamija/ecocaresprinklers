import React from "react";

const services = [
  {
    title: "Installation",
    image: "/assets/services/installation.jpg",
    href: "/services/installation.html",
  },
  {
    title: "Maintenance",
    image: "/assets/services/maintenance.jpg",
    href: "/services/maintenance.html",
  },
  {
    title: "Winterization",
    image: "/assets/services/winterization.jpg",
    href: "/services/winterization.html",
  },
  {
    title: "Lighting",
    image: "/assets/services/lighting.jpg",
    href: "/services/lighting.html",
  },
  {
    title: "Backflow Testing",
    image: "/assets/services/backflow.jpg",
    href: "/services/backflow.html",
  },
  {
    title: "Repairs",
    image: "/assets/services/maintenance.jpg",
    href: "/services.html",
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-highlight px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="heading-secondary mb-3">
            
          </p>
          <h2 className="heading-primary text-3xl md:text-4xl lg:text-5xl">
            Our Services
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {services.map((service, index) => (
            <a
              key={index}
              href={service.href}
              className="block"
            >
              <div className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-32 w-full object-cover transition duration-500 group-hover:scale-105 md:h-48"
                />
                <div className="p-4 text-center">
                  <h3 className="text-sm font-medium text-forest-900 md:text-base">
                    {service.title}
                  </h3>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="/services.html"
            className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition duration-300 hover:bg-accent/90"
          >
            Explore Services →
          </a>
        </div>
      </div>
    </section>
  );
}
