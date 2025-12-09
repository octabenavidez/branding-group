import { Instagram, Youtube } from "lucide-react";

/**
 * Footer component with company links, contact info and social media.
 *
 * @returns {JSX.Element} Rendered component.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] text-gray-200 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
        {/* Sección Principal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Empresa */}
          <div>
            <h3 className="text-base md:text-lg font-semibold text-white mb-3 md:mb-4">
              Empresa
            </h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <a
                  href="#nosotros"
                  className="text-gray-400 hover:text-orange-500 transition text-sm md:text-base"
                >
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#proyectos"
                  className="text-gray-400 hover:text-orange-500 transition text-sm md:text-base"
                >
                  Proyectos
                </a>
              </li>
              <li>
                <a
                  href="#servicios"
                  className="text-gray-400 hover:text-orange-500 transition text-sm md:text-base"
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#clientes"
                  className="text-gray-400 hover:text-orange-500 transition text-sm md:text-base"
                >
                  Clientes
                </a>
              </li>
            </ul>
          </div>

          {/* Servicios */}
          <div className="sm:justify-self-center lg:justify-self-center">
            <h3 className="text-base md:text-lg font-semibold text-white mb-3 md:mb-4">
              Servicios
            </h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <a
                  href="/service/obras"
                  className="text-gray-400 hover:text-orange-500 transition text-sm md:text-base"
                >
                  Obras
                </a>
              </li>
              <li>
                <a
                  href="/service/carpinteria-aluminio"
                  className="text-gray-400 hover:text-orange-500 transition text-sm md:text-base"
                >
                  Carpintería de Aluminio
                </a>
              </li>
              <li>
                <a
                  href="/service/equipamiento-mobiliario"
                  className="text-gray-400 hover:text-orange-500 transition text-sm md:text-base"
                >
                  Equipamiento Mobiliario
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="sm:justify-self-start lg:justify-self-end">
            <h3 className="text-base md:text-lg font-semibold text-white mb-3 md:mb-4">
              Contacto
            </h3>
            <ul className="space-y-2 md:space-y-3 text-gray-400 text-xs md:text-sm">
              <li className="flex items-center gap-2">
                <img
                  src="/src/assets/icons/location-pin.svg"
                  className="h-5 md:h-6 flex-shrink-0"
                  alt=""
                />
                <span className="break-words">
                  Av. Velez Sarsfield 6590, Cordoba, Argentina
                </span>
              </li>
              <li className="flex items-center gap-2">
                <img
                  src="/src/assets/icons/mail.svg"
                  className="h-5 md:h-6 flex-shrink-0"
                  alt=""
                />
                <a
                  href="mailto:administracion@branding-group.com.ar"
                  className="break-all hover:text-orange-500 transition-colors"
                >
                  administracion@branding-group.com.ar
                </a>
              </li>
              <li className="flex items-start gap-2">
                <img
                  src="/src/assets/icons/phone.svg"
                  className="h-5 md:h-6 flex-shrink-0 mt-0.5"
                  alt="Phone"
                />
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:08102669224"
                    className="hover:text-orange-500 transition-colors group"
                  >
                    <span className="text-orange-500 font-medium group-hover:text-orange-400">
                      0810
                    </span>{" "}
                    – 2669224
                  </a>
                  <a
                    href="tel:035157044118"
                    className="hover:text-orange-500 transition-colors group"
                  >
                    <span className="text-orange-500 font-medium group-hover:text-orange-400">
                      0351
                    </span>{" "}
                    – 57044118
                  </a>
                </div>
              </li>
            </ul>

            {/* Redes Sociales Integradas */}
            <div className="mt-6">
              <div className="flex gap-3">
                {[
                  {
                    icon: Instagram,
                    href: "https://www.instagram.com/branding.group.obras",
                    label: "Instagram",
                  },
                  {
                    icon: Youtube,
                    href: "https://www.youtube.com/channel/UCl84bqe4RmDQNlyF_6IUtIg",
                    label: "YouTube",
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center w-10 h-10 rounded-full bg-gray-900 border border-gray-800 hover:border-orange-500 hover:bg-gray-800 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon
                      strokeWidth={1.5}
                      className="w-5 h-5 text-gray-400 group-hover:text-orange-500 transition-colors duration-300"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pie de página inferior */}
        <div className="border-t border-gray-800 pt-4 md:pt-6 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-gray-500 gap-3 md:gap-4">
          <p className="text-center md:text-left">
            © {year} Branding Group. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
