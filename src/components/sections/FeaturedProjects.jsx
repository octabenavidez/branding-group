import { useMemo } from "react";
import { Link } from "wouter";
import { ArrowRight, MapPin, Calendar, Briefcase } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import RevealOnScroll from "../common/RevealOnScroll";
import { projectsData } from "../../data/projectsData";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";

/**
 * Shuffles an array using Fisher-Yates algorithm
 * @param {Array} array - Array to shuffle
 * @returns {Array} Shuffled array
 */
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * FeaturedProjects section component
 * Displays a grid of 4 random featured project cards with image slider, overlay, and details
 * @returns {JSX.Element} Rendered featured projects section
 */
export default function FeaturedProjects() {
  // Specific projects to show in order
  const selectedValues = useMemo(() => {
    const targetIds = [
      "banco-galicia",
      "bind-banco",
      "tarjeta-naranja",
      "hotel-los-pinos",
    ];
    const selected = [];

    targetIds.forEach((targetId) => {
      // Find the project in any category
      for (const [serviceSlug, serviceProjects] of Object.entries(
        projectsData
      )) {
        if (serviceProjects[targetId]) {
          const p = serviceProjects[targetId];
          selected.push({
            id: targetId,
            nombre: p.title,
            provincia: p.location,
            // Shuffle images for random display
            imagenes: shuffleArray([...p.images]),
            tipo: p.type,
            año: p.year,
            serviceSlug: serviceSlug,
            slug: targetId,
          });
          break; // Stop searching once found
        }
      }
    });

    return selected;
  }, []);

  return (
    <section
      id="proyectos"
      className="relative py-16 md:py-24 bg-white scroll-mt-0 overflow-hidden md:scroll-mt-40"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Title */}
        <RevealOnScroll>
          <div className="text-center mb-12">
            <h2 className="text-gray-900 text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase mb-4 md:mb-6">
              Proyectos Destacados
            </h2>
            <div className="mx-auto w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
          </div>
        </RevealOnScroll>

        {/* Projects Grid - 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {selectedValues.map((project, index) => (
            <RevealOnScroll key={project.id} delay={index * 0.1}>
              <Link
                href={`/service/${project.serviceSlug}/${project.slug}?src=featured`}
                className="group relative block rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
              >
                {/* Background Image Slider with Fade Effect */}
                <div className="relative h-[28rem] overflow-hidden">
                  <Swiper
                    modules={[EffectFade, Autoplay]}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    speed={1000}
                    loop={project.imagenes.length > 1}
                    autoplay={{
                      delay: 2500,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }}
                    className="h-full w-full"
                  >
                    {project.imagenes.map((imagen, imgIndex) => (
                      <SwiperSlide key={imgIndex}>
                        <img
                          src={imagen}
                          alt={`${project.nombre} - ${imgIndex + 1}`}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none z-10"></div>

                  {/* Content over image */}
                  <div className="absolute inset-0 flex flex-col justify-end p-5 text-white z-20 pointer-events-none">
                    {/* Featured badge */}
                    <div className="absolute top-4 right-4">
                      <span className="inline-block px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full shadow-lg">
                        Destacado
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-3 transform group-hover:translate-x-2 transition-transform duration-300">
                      {project.nombre}
                    </h3>

                    {/* Details */}
                    <div className="space-y-1.5 mb-4 opacity-90">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4" />
                        <span>{project.provincia}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Briefcase className="w-4 h-4" />
                        <span>{project.tipo}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>{project.año}</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-orange-400 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                      <span>Ver proyecto</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
