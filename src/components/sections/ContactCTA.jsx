import { useContact } from "../../context/ContactContext";
import RevealOnScroll from "../common/RevealOnScroll";

export default function ContactCTA() {
  const { openModal } = useContact();

  return (
    <section
      className="relative py-12 md:py-0 md:flex md:flex-col md:h-screen justify-center text-center overflow-hidden"
      id="contacto"
    >
      <RevealOnScroll delay={0.2}>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Columna izquierda - Contenido */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6 md:gap-8">
              {/* Title */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
                <span className="text-orange-600">Hablemos</span>
                <br />
                sobre tu próximo proyecto
              </h2>

              {/* Description */}
              <p className="text-gray-600 text-base md:text-lg lg:text-xl leading-relaxed">
                Transformemos tus ideas en espacios únicos. Nuestro equipo está
                listo para acompañarte desde el diseño hasta la ejecución, con
                soluciones personalizadas y resultados que inspiran.
              </p>

              {/* Button */}
              <button
                onClick={openModal}
                className="relative inline-flex items-center justify-center px-8 md:px-10 py-3 md:py-4 text-sm md:text-base font-semibold text-white bg-orange-600 rounded-full shadow-md transition-all duration-300 hover:bg-orange-500 hover:scale-105 group cursor-pointer"
              >
                <span className="relative z-10">Haz tu consulta aquí</span>
                <span className="absolute inset-0 rounded-full bg-orange-700 opacity-0 group-hover:opacity-20 transition-opacity"></span>
              </button>
            </div>

            {/* Columna derecha - Video */}
            <div className="w-full">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-xl">
                <iframe
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/RwBVkIVRl_Y?si=dP7uhFdIU6eOoVRU"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* Decorative gradient glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-orange-100/30 via-transparent to-transparent opacity-60"></div>
    </section>
  );
}
