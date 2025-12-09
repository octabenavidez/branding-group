import { useState, useEffect } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();
  const search = useSearch();

  // Detect query param for featured projects navigation
  const isFeaturedSource = search.includes("src=featured");

  // Detectar si estamos en una página de servicio o de proyecto
  const isServiceDetail = /^\/service\/[^/]+$/.test(location); // /service/obras
  const isProjectDetail = /^\/service\/[^/]+\/[^/]+$/.test(location); // /service/obras/naranja-x-hq

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menú principal (solo home)
  const navItems = [
    { label: "Nosotros", href: "#nosotros" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Servicios", href: "#servicios" },
    { label: "Clientes", href: "#mapa-clientes" },
    { label: "Contacto", href: "#contacto" },
  ];

  // Enlaces de servicios
  const serviceLinks = [
    { slug: "obras", label: "Obras" },
    { slug: "carpinteria-aluminio", label: "Carpintería de Aluminio" },
    { slug: "equipamiento-mobiliario", label: "Equipamiento Mobiliario" },
  ];

  // Detectar qué servicio está activo
  const currentService = serviceLinks.find((s) => location.includes(s.slug));
  const otherServices = serviceLinks.filter(
    (s) => s.slug !== currentService?.slug
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 transition-all duration-300 ${
        isScrolled ? "py-2 shadow-md" : "py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/src/assets/images/logos.png"
              alt="Logo"
              className="transition-all duration-300 h-50 w-auto object-contain overflow-hidden"
            />
          </Link>

          {/* ✅ Navegación condicional */}
          {/* 🏠 HOME */}
          {!isServiceDetail && !isProjectDetail && (
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="relative mt-2 text-md font-bold text-gray-900 transition-all duration-300 ease-out hover:text-orange-600 hover:-translate-y-0.5
                    after:absolute after:bottom-0 after:left-0 
                    after:h-[2px] after:w-0 after:bg-orange-600
                    after:transition-all after:duration-300 after:ease-out
                    hover:after:w-full"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}

          {/* 🧱 Vista de servicio (ServiceDetail) */}
          {isServiceDetail && !isProjectDetail && (
            <div className="hidden lg:flex items-center gap-6">
              {otherServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/service/${srv.slug}`}
                  className="text-md font-semibold text-gray-800 hover:text-orange-600 transition-all duration-300"
                >
                  {srv.label}
                </Link>
              ))}
              <span className="text-gray-300">|</span>
              <a
                href="/#servicios"
                className="text-md font-semibold flex items-center gap-2 text-gray-900 hover:text-orange-600 transition-all duration-300"
              >
                <img
                  src="/src/assets/icons/arrow-back.svg"
                  className="h-5 w-5"
                  alt=""
                />
                Volver al inicio
              </a>
            </div>
          )}

          {/* 🧱 Vista de proyecto (ProjectDetail) */}
          {isProjectDetail && (
            <div className="hidden lg:flex items-center gap-3">
              {isFeaturedSource ? (
                <a
                  href="/#proyectos"
                  className="text-md font-semibold flex items-center gap-2 text-gray-900 hover:text-orange-600 transition-all duration-300"
                >
                  <img
                    src="/src/assets/icons/arrow-back.svg"
                    className="h-5 w-5"
                    alt=""
                  />
                  Volver a Inicio
                </a>
              ) : (
                <Link
                  href={`/service/${currentService?.slug || ""}`}
                  className="text-md font-semibold flex items-center gap-2 text-gray-900 hover:text-orange-600 transition-all duration-300"
                >
                  <img
                    src="/src/assets/icons/arrow-back.svg"
                    className="h-5 w-5"
                    alt=""
                  />
                  Volver a {currentService?.label || "servicio"}
                </Link>
              )}
            </div>
          )}

          {/* Botón Mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile nav */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-2">
              {!isServiceDetail && !isProjectDetail ? (
                navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-base font-medium px-4 py-2 rounded-md text-gray-800 hover:bg-gray-100"
                  >
                    {item.label}
                  </a>
                ))
              ) : isServiceDetail && !isProjectDetail ? (
                <>
                  <a
                    href="/#servicios"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-base font-semibold px-4 py-2 text-gray-900 hover:text-orange-600"
                  >
                    ← Volver al inicio
                  </a>
                  {otherServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/service/${srv.slug}`}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-base font-medium px-4 py-2 text-gray-800 hover:bg-gray-100"
                    >
                      {srv.label}
                    </Link>
                  ))}
                </>
              ) : // --- mobile view para ProjectDetail ---
              isFeaturedSource ? (
                <a
                  href="/#proyectos"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 text-base font-semibold px-4 py-2 text-gray-900 hover:text-orange-600"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Volver al inicio
                </a>
              ) : (
                <Link
                  href={`/service/${currentService?.slug || ""}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 text-base font-semibold px-4 py-2 text-gray-900 hover:text-orange-600"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Volver a {currentService?.label || "servicio"}
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
