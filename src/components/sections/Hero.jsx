import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";

/**
 * Array of hero images displayed in the carousel.
 * @type {Array<{src: string, alt: string}>}
 */
const heroImages = [
  {
    src: "/src/assets/images/hero/foto1.jpg",
    alt: "Espacio de trabajo moderno 1",
  },
  {
    src: "/src/assets/images/hero/foto3.jpeg",
    alt: "Espacio de trabajo moderno 3",
  },
  {
    src: "/src/assets/images/hero/foto4.png",
    alt: "Espacio de trabajo moderno 4",
  },
  {
    src: "/src/assets/images/hero/foto2.png",
    alt: "Espacio de trabajo moderno 2",
  },
  {
    src: "/src/assets/images/hero/foto5.jpeg",
    alt: "Espacio de trabajo moderno 5",
  },
];

/**
 * Hero section component with a full-screen image carousel.
 * @returns {JSX.Element} The rendered Hero section
 */
export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        <Swiper
          modules={[EffectFade, Navigation, Autoplay]}
          effect="fade"
          speed={800}
          navigation={{
            prevEl: "#hero-prev",
            nextEl: "#hero-next",
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={heroImages.length > 1}
          className="h-full w-full"
        >
          {heroImages.map((image, index) => (
            <SwiperSlide key={index}>
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover"
              />
              {/* Overlay: darker on mobile (30%), lighter on desktop (20%) */}
              <div className="absolute inset-0 bg-black/30 md:bg-black/20" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-end justify-center">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pb-12 md:pb-20">
          <div className="max-w-2xl">
            <h1 className="text-balance text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.20] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
              Construimos espacios. Producimos soluciones.
            </h1>

            <a
              href="#contacto"
              className="inline-block my-4 md:my-8 rounded-full border-2 border-white bg-transparent px-6 md:px-10 py-2 text-sm md:text-base font-medium text-white transition-all hover:bg-white hover:text-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
            >
              Hablemos
            </a>
          </div>
        </div>
      </div>

      {/* 🔹 Flechas de navegación */}
      <button
        id="hero-prev"
        className="group absolute top-[60%] left-4 z-20 hidden h-14 w-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-white/20 sm:flex lg:left-8"
        aria-label="Anterior"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <button
        id="hero-next"
        className="group absolute top-[60%] right-4 z-20 hidden h-14 w-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-white/20 sm:flex lg:right-8"
        aria-label="Siguiente"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </section>
  );
}
