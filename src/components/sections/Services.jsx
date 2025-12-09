import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { projectsData } from "../../data/projectsData.js";

import RevealOnScroll from "../common/RevealOnScroll";

export default function Services() {
  // Helper to extract all images for a specific service category
  const getServiceImages = (slug) => {
    const serviceProjects = projectsData[slug];
    if (!serviceProjects) return [];

    // Collect all images from all projects in this category
    const allImages = Object.values(serviceProjects).flatMap(
      (project) => project.images || []
    );

    // Shuffle or limit if necessary, but returning all is fine for the carousel
    // A simple shuffle to vary the starting image might be nice, but simple flattening is safer for consistency
    return allImages.length > 0 ? allImages : [];
  };

  const services = [
    {
      title: "Obras",
      slug: "obras",
      description:
        "Construcción de proyectos empresariales y residenciales. Realizamos obras completas: planificación, dirección, ejecución, albañilería, terminaciones y entrega.",
      images: getServiceImages("obras"),
      icon: (
        <img
          className="h-24 w-24"
          src="/src/assets/icons/branding.svg"
          alt="Branding Group"
        />
      ),
    },
    {
      title: "Carpintería de Aluminio",
      slug: "carpinteria-aluminio",
      description:
        "Fabricamos y colocamos aberturas, ventanales, barandas y cerramientos de alta calidad con precisión y diseño contemporáneo.",
      images: getServiceImages("carpinteria-aluminio"),
      icon: (
        <img
          className="h-24 w-24"
          src="/src/assets/icons/branding.svg"
          alt="Branding Group"
        />
      ),
    },
    {
      title: "Equipamiento Mobiliario",
      slug: "equipamiento-mobiliario",
      description:
        "Diseñamos y producimos mobiliario a medida para hogares, locales y oficinas, integrando estética, funcionalidad y arquitectura.",
      images: getServiceImages("equipamiento-mobiliario"),
      icon: (
        <img
          className="h-24 w-24"
          src="/src/assets/icons/branding.svg"
          alt="Branding Group"
        />
      ),
    },
  ];

  return (
    <section
      className="bg-white py-12 md:py-20 md:flex md:flex-col md:h-screen justify-center scroll-mt-0 md:scroll-mt-18"
      id="servicios"
    >
      {/* Title */}
      <div className="text-center mb-8 md:mb-12">
        <RevealOnScroll>
          <h2 className="text-gray-900 text-3xl md:text-5xl font-extrabold tracking-tight uppercase px-4">
            Nuestros Servicios
          </h2>
          <div className="mx-auto mt-3 w-24 h-1 bg-orange-600"></div>
        </RevealOnScroll>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        {services.map((service, index) => (
          <RevealOnScroll key={service.title} delay={index * 0.2}>
            <ServiceCard service={service} />
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

/* Subcomponente para el carrusel */
function ServiceCard({ service }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % service.images.length);
    }, 3500); // cada 3.5 segundos
    return () => clearInterval(timer);
  }, [service.images.length]);

  return (
    <Link
      href={`/service/${service.slug}`}
      className="group bg-gray-50 hover:bg-white rounded-2xl border border-gray-300
                 p-4 md:p-10 text-center shadow-md hover:shadow-xl transition-all duration-500
                 hover:-translate-y-2 cursor-pointer
                 flex flex-col h-full min-h-[550px]"
    >
      {/* Carousel */}
      <div className="relative w-full h-56 md:h-48 overflow-hidden rounded-xl mb-4 md:mb-6 flex-shrink-0">
        {service.images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`${service.title} ${i}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Icon + Title */}
      <div className="flex justify-center ">{service.icon}</div>
      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3 tracking-tight">
        {service.title}
      </h3>
      <p className="text-gray-600 text-sm md:text-base leading-relaxed flex-grow">
        {service.description}
      </p>

      <div className="mt-4 md:mt-6 flex-shrink-0">
        <span className="inline-flex items-center gap-2 text-orange-600 font-semibold text-sm tracking-wide group-hover:gap-3 transition-all duration-200">
          Ver más
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
        </span>
      </div>
    </Link>
  );
}
