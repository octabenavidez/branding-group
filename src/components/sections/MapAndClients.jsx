import { useState } from "react";
import RevealOnScroll from "../common/RevealOnScroll";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

/**
 * Combined section displaying national project presence map and client logos
 * Optimized layout to reduce scroll and improve user experience
 * @returns {JSX.Element} Combined map and clients section
 */
export default function MapAndClients() {
  // Controls which pin is being hovered
  const [hoveredPin, setHoveredPin] = useState(null);

  /**
   * Calculates tooltip styles based on pin configuration
   * @param {Object} pin - Pin object with position and tooltip config
   * @returns {Object} Style object for tooltip positioning
   */
  const getTooltipStyle = (pin) => {
    const offsetY = pin.tooltip?.offset || "28px";
    const offsetX = pin.tooltip?.offsetX || 0;

    return {
      top: `calc(${pin.top} - ${offsetY})`,
      left: pin.left,
      transform: `translate(calc(-50% + ${offsetX}px), -50%)`,
    };
  };

  // Map pins with positions and project counts
  const pins = [
    {
      id: 1,
      name: "Córdoba",
      projects: 19,
      top: "33%",
      left: "47%",
      right: "49%",
    },
    {
      id: 2,
      name: "Formosa",
      projects: 2,
      top: "14%",
      left: "56%",
      right: "59%",
    },
    {
      id: 3,
      name: "Santa Fe",
      projects: 3,
      top: "28%",
      left: "54%",
      right: "41%",
    },
    {
      id: 4,
      name: "Santiago del Estero",
      projects: 1,
      top: "20%",
      left: "48%",
      right: "48%",
    },
    {
      id: 5,
      name: "Tucumán",
      projects: 2,
      top: "18%",
      left: "44%",
      right: "49%",
    },
    {
      id: 6,
      name: "Mendoza",
      projects: 2,
      top: "39%",
      left: "48%",
      right: "23%",
      tooltip: {
        offsetX: -60,
      },
    },
    {
      id: 7,
      name: "La Pampa",
      projects: 3,
      top: "47%",
      left: "45%",
      right: "45%",
      tooltip: {
        offsetX: -10,
      },
    },
    {
      id: 8,
      name: "Buenos Aires",
      projects: 13,
      top: "45%",
      left: "53%",
      right: "53%",
    },
    {
      id: 9,
      name: "Catamarca",
      projects: 2,
      top: "18%",
      left: "38%",
      right: "58%",
    },
    {
      id: 10,
      name: "Río Negro",
      projects: 2,
      top: "56%",
      left: "52%",
      right: "17%",
      tooltip: {
        offsetX: -70,
      },
    },
    {
      id: 11,
      name: "Neuquén",
      projects: 2,
      top: "50%",
      left: "47%",
      right: "19%",
      tooltip: {
        offsetX: -80,
      },
    },
    {
      id: 12,
      name: "Chubut",
      projects: 2,
      top: "66%",
      left: "47%",
      right: "23%",
      tooltip: {
        offsetX: -50,
      },
    },
    {
      id: 13,
      name: "Misiones",
      projects: 1,
      top: "18%",
      left: "69%",
      right: "28%",
    },
    {
      id: 14,
      name: "Salta",
      projects: 2,
      top: "13%",
      left: "44%",
      right: "49%",
    },
    {
      id: 15,
      name: "Jujuy",
      projects: 1,
      top: "6%",
      left: "43%",
      right: "49%",
    },
    {
      id: 16,
      name: "San Luis",
      projects: 1,
      top: "38%",
      left: "48%",
      right: "35%",
      tooltip: {
        offsetX: -30,
      },
    },
    {
      id: 17,
      name: "San Juan",
      projects: 2,
      top: "29%",
      left: "43%",
      right: "35%",
      tooltip: {
        offsetX: -50,
      },
    },
    {
      id: 18,
      name: "La Rioja",
      projects: 1,
      top: "26%",
      left: "43%",
      right: "45%",
      tooltip: {
        offsetX: -20,
      },
    },
    {
      id: 19,
      name: "Santa Cruz",
      projects: 1,
      top: "78%",
      left: "46%",
      right: "23%",
      tooltip: {
        offsetX: -60,
      },
    },
    {
      id: 20,
      name: "Chaco",
      projects: 1,
      top: "18%",
      left: "53%",
      right: "59%",
    },
    {
      id: 21,
      name: "Entre Ríos",
      projects: 2,
      top: "32%",
      left: "57%",
      right: "41%",
    },
  ];

  // Client logos data
  const clients = [
    {
      id: 1,
      name: "Banco Industrial",
      logo: "/src/assets/images/clientes/banco-industrial.png",
      width: "150px",
    },
    {
      id: 2,
      name: "Municipalidad de Córdoba",
      logo: "/src/assets/images/clientes/municba.png",
      width: "520px",
    },
    {
      id: 3,
      name: "Plaza Música",
      logo: "/src/assets/images/clientes/plaza-musica.png",
      width: "140px",
    },
    {
      id: 4,
      name: "Universidad Siglo 21",
      logo: "/src/assets/images/clientes/siglo21.png",
      width: "140px",
    },
    {
      id: 5,
      name: "Tarjeta Naranja",
      logo: "/src/assets/images/clientes/tarjeta-n.png",
      width: "140px",
    },
    {
      id: 6,
      name: "Manantiales",
      logo: "/src/assets/images/clientes/manantiales.png",
      width: "120px",
    },
    {
      id: 7,
      name: "Hotel Los Pinos",
      logo: "/src/assets/images/clientes/hotel-los-pinos.png",
      width: "140px",
    },
    {
      id: 8,
      name: "Allianz",
      logo: "/src/assets/images/clientes/allianz.png",
      width: "160px",
    },
    {
      id: 9,
      name: "Estudio Rosellini",
      logo: "/src/assets/images/clientes/estudio-rosellini.png",
      width: "160px",
    }
  ];

  return (
    <section
      className="py-12 md:py-20 relative 3xl:scroll-mt-10"
      id="mapa-clientes"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Main Title */}
        <div className="text-center mb-12 md:mb-16">
          <RevealOnScroll>
            <h2 className="text-gray-900 text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase">
              Nuestra Trayectoria
            </h2>
            <div className="mx-auto mt-3 w-24 h-1 bg-orange-600"></div>
            <p className="mt-4 text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
              Proyectos a lo largo de todo el país y la confianza de grandes
              marcas
            </p>
          </RevealOnScroll>
        </div>

        {/* Two Column Layout - Desktop / Stacked - Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN - Map Section */}
          <RevealOnScroll delay={0.1}>
            <div className="space-y-6">
              {/* Map Title */}
              <div className="text-center lg:text-left">
                <h3 className="text-gray-900 text-2xl md:text-3xl font-bold">
                  Presencia Nacional
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base">
                  Más de 60 proyectos en 21 provincias argentinas
                </p>
              </div>

              {/* Map Container */}
              <div className="relative mx-auto w-full max-w-[500px] aspect-square">
                {/* Map Image */}
                <img
                  src="/src/assets/images/argentina.png"
                  alt="Mapa de Argentina"
                  className="absolute top-0 left-0 w-full h-full object-contain"
                />

                {/* Tooltips Container */}
                <div className="absolute inset-0 pointer-events-none z-100">
                  {pins.map(
                    (pin) =>
                      hoveredPin === pin.id && (
                        <div
                          key={`tooltip-${pin.id}`}
                          className="absolute bg-black/90 text-white text-xs px-3 py-1.5 rounded-full
                               whitespace-nowrap shadow-lg transition-all duration-200 ease-out"
                          style={{
                            ...getTooltipStyle(pin),
                          }}
                        >
                          {pin.name} — {pin.projects} proyecto
                          {pin.projects > 1 ? "s" : ""}
                        </div>
                      )
                  )}
                </div>

                {/* Map Pins */}
                {pins.map((pin) => (
                  <div
                    key={pin.id}
                    className="absolute"
                    style={{
                      top: pin.top,
                      left: pin.left,
                      right: pin.right,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <div
                      onMouseEnter={() => setHoveredPin(pin.id)}
                      onMouseLeave={() => setHoveredPin(null)}
                      className="relative w-4 h-4 bg-orange-600 rounded-full shadow-lg cursor-pointer hover:scale-125 transition-transform duration-300"
                    >
                      <span className="absolute inset-0 w-full h-full rounded-full border-2 border-orange-400 animate-slow-ping opacity-75"></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* RIGHT COLUMN - Clients Section */}
          <RevealOnScroll delay={0.2}>
            <div className="space-y-6">
              {/* Clients Title */}
              <div className="text-center lg:text-left">
                <h3 className="text-gray-900 text-2xl md:text-3xl font-bold">
                  Nuestros Clientes
                </h3>
                <p className="mt-2 text-gray-600 text-sm md:text-base">
                  Empresas e instituciones que eligen nuestra experiencia
                </p>
              </div>

              {/* Mobile Carousel */}
              <div className="lg:hidden">
                <style>{`
                  .clients-swiper .swiper-wrapper {
                    align-items: center;
                  }
                  .clients-swiper .swiper-slide {
                    display: flex;
                    justify-content: center;
                    width: calc((100% - 16px) / 2) !important;
                  }
                  @media (min-width: 480px) {
                    .clients-swiper .swiper-slide {
                      width: calc((100% - 24px) / 2) !important;
                    }
                  }
                `}</style>
                <Swiper
                  modules={[Autoplay]}
                  spaceBetween={16}
                  slidesPerView={2}
                  loop={true}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                  }}
                  breakpoints={{
                    480: {
                      slidesPerView: 2,
                      spaceBetween: 24,
                    },
                  }}
                  className="py-4 clients-swiper"
                >
                  {clients.map((client) => (
                    <SwiperSlide key={client.id}>
                      <div
                        className="flex justify-center items-center h-full min-h-[120px] w-full group 
                                   grayscale hover:grayscale-0 
                                   opacity-80 hover:opacity-100 
                                   transition-all duration-300 ease-out"
                      >
                        <img
                          src={client.logo}
                          alt={client.name}
                          style={{
                            width: client.width,
                            maxWidth: "100%",
                            height: "auto",
                            objectFit: "contain",
                          }}
                          className="mix-blend-multiply"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* Desktop Grid */}
              <div className="hidden lg:grid grid-cols-2 xl:grid-cols-3 gap-8 items-center justify-items-center">
                {clients.map((client) => (
                  <div
                    key={client.id}
                    className="flex justify-center items-center group 
                               grayscale hover:grayscale-0 
                               opacity-80 hover:opacity-100 
                               transition-all duration-300 ease-out
                               w-full h-24"
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      style={{
                        width: client.width,
                        maxWidth: "100%",
                      }}
                      className="object-contain mix-blend-multiply"
                    />
                  </div>
                ))}
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-200">
                <div className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-orange-600">
                    60+
                  </div>
                  <div className="text-sm md:text-base text-gray-600 mt-1">
                    Proyectos
                  </div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-3xl md:text-4xl font-bold text-orange-600">
                    21
                  </div>
                  <div className="text-sm md:text-base text-gray-600 mt-1">
                    Provincias
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
