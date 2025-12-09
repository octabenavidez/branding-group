import { useRoute, useSearch, Link } from "wouter";
import {
  ArrowLeft,
  Maximize2,
  Calendar,
  MapPin,
  Package,
  Download,
  Home,
  ChevronRight,
} from "lucide-react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import ProjectPDF from "../components/common/ProjectPDF";
import ServiceLayout from "../components/layout/ServiceLayout";
import RevealOnScroll from "../components/common/RevealOnScroll";
import StatusBadge from "../components/common/StatusBadge";
import WhatsAppButton from "../components/common/WhatsAppButton";
import Breadcrumbs from "../components/common/Breadcrumbs";
import useFancybox from "../hooks/useFancybox";
import { projectsData } from "../data/projectsData";

export default function ProjectDetail() {
  const [, params] = useRoute("/service/:slug/:project");
  const search = useSearch();
  const { slug, project } = params || {};
  const [fancyboxRef] = useFancybox();

  const currentProject = projectsData[slug]?.[project];
  const isFeaturedSource = search.includes("src=featured");

  if (!currentProject) {
    return (
      <ServiceLayout title="Proyecto no encontrado">
        <p className="text-gray-600 text-center mt-12">
          El proyecto solicitado no existe o ha sido movido.
        </p>
      </ServiceLayout>
    );
  }

  // Custom Breadcrumb for Featured Projects navigation
  const FeaturedBreadcrumb = () => (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-nowrap items-center gap-1 sm:gap-2 text-xs sm:text-sm overflow-hidden animate-fade-in"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1 sm:gap-1.5 text-gray-500 hover:text-orange-600 transition-colors duration-200 group shrink-0"
      >
        <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform duration-200" />
        <span className="font-medium hidden sm:inline">Inicio</span>
      </Link>
      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 shrink-0" />
      <a
        href="/#proyectos"
        className="block overflow-hidden text-ellipsis whitespace-nowrap text-gray-500 hover:text-orange-600 font-medium transition-colors duration-200 hover:underline underline-offset-4 max-w-[70px] sm:max-w-[140px] md:max-w-none"
      >
        Proyectos Destacados
      </a>
      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 shrink-0" />
      <span className="block overflow-hidden text-ellipsis whitespace-nowrap text-gray-900 font-semibold max-w-[90px] sm:max-w-[180px] md:max-w-md">
        {currentProject.title}
      </span>
    </nav>
  );

  return (
    <ServiceLayout
      title={currentProject.title}
      description={`${
        currentProject.location
      } — Proyecto desarrollado por el área ${slug.toUpperCase()}`}
      breadcrumb={
        isFeaturedSource ? (
          <FeaturedBreadcrumb />
        ) : (
          <Breadcrumbs
            area={slug.toUpperCase()}
            project={currentProject.title}
            areaSlug={slug}
          />
        )
      }
    >
      {/* === Botón de descarga PDF === */}
      <div className="flex justify-center mb-8">
        <PDFDownloadLink
          document={<ProjectPDF project={currentProject} slug={slug} />}
          fileName={`${slug}-${project}.pdf`}
          className="inline-flex items-center gap-2 px-6 py-3 bg-orange-600 text-white font-semibold rounded-full shadow-lg hover:bg-orange-700 hover:shadow-xl transition-all transform hover:-translate-y-1"
        >
          {({ loading }) => (
            <>
              <Download className="w-5 h-5" />
              {loading ? "Generando PDF..." : "Descargar Ficha PDF"}
            </>
          )}
        </PDFDownloadLink>
      </div>

      {/* === Hero principal === */}
      <RevealOnScroll>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <img
            src={currentProject.images[0]}
            className="rounded-xl shadow-lg"
            alt={currentProject.title}
          />
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                {currentProject.title}
              </h2>
              <StatusBadge status={currentProject.estado} />
            </div>
            <p className="text-gray-600 leading-relaxed">
              {currentProject.description}
            </p>
            {isFeaturedSource ? (
              <a
                href="/#proyectos"
                className="inline-flex items-center gap-2 mt-6 text-orange-600 font-semibold hover:underline transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver a Inicio
              </a>
            ) : (
              <Link
                href={`/service/${slug}`}
                className="inline-flex items-center gap-2 mt-6 text-orange-600 font-semibold hover:underline transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver a {slug.toUpperCase()}
              </Link>
            )}
          </div>
        </div>
      </RevealOnScroll>

      {/* === Especificaciones técnicas === */}
      <RevealOnScroll delay={0.15}>
        <div className="mt-16 border-t border-gray-200 pt-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Especificaciones del Proyecto
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-gray-700">
            <p className="flex items-center gap-3">
              <Maximize2 className="w-5 h-5 text-orange-600 shrink-0" />
              <span>
                <span className="font-semibold">Área:</span>{" "}
                {currentProject.area}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-orange-600 shrink-0" />
              <span>
                <span className="font-semibold">Año:</span>{" "}
                {currentProject.year}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-orange-600 shrink-0" />
              <span>
                <span className="font-semibold">Ubicación:</span>{" "}
                {currentProject.location}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Package className="w-5 h-5 text-orange-600 shrink-0" />
              <span>
                <span className="font-semibold">Tipo:</span>{" "}
                {currentProject.type}
              </span>
            </p>
          </div>
        </div>
      </RevealOnScroll>

      {/* === Galería con Fancybox === */}
      <RevealOnScroll delay={0.3}>
        <div
          ref={fancyboxRef}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {currentProject.images.map((img, i) => (
            <a
              key={i}
              data-fancybox="gallery"
              href={img}
              data-caption={`${currentProject.title} — ${currentProject.location}`}
              className="block group overflow-hidden rounded-xl shadow-md hover:shadow-xl transition duration-500"
            >
              <img
                src={img}
                alt={`${currentProject.title}-${i}`}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </a>
          ))}
        </div>
      </RevealOnScroll>

      {/* === Timeline horizontal con íconos personalizados === */}
      <RevealOnScroll delay={0.2}>
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-gray-900 mb-10">
            Etapas del Proyecto
          </h3>

          <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-6">
            {currentProject.timeline.slice(0, 3).map((step, i) => (
              <div
                key={i}
                className="relative flex-1 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6 text-center"
              >
                {/* Ícono personalizado */}
                <div className="flex justify-center mb-3">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-orange-500 overflow-hidden bg-white">
                    <img
                      src={step.icon}
                      alt={step.phase}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                </div>

                {/* Fase */}
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.phase}
                </h4>

                {/* Descripción */}
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  {step.description}
                </p>

                {/* Fecha */}
                <p className="text-xs text-gray-400 uppercase tracking-wide">
                  {step.date}
                </p>

                {/* Línea conectora */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-24 w-[6%] h-0.5 bg-orange-400 translate-y-[-50%]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>

      {/* === Botón CTA de Consulta === */}
      <RevealOnScroll delay={0.35}>
        <div className="mt-16 flex justify-center">
          <WhatsAppButton
            projectName={currentProject.title}
            phone="+5493515208443"
          />
        </div>
      </RevealOnScroll>

      {/* === Footer === */}
      <RevealOnScroll delay={0.4}>
        <div className="mt-20 border-t border-gray-200 pt-8 text-center">
          <p className="text-sm text-gray-500">
            Proyecto desarrollado por{" "}
            <span className="font-semibold">Branding Group B</span> — ©{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </RevealOnScroll>
    </ServiceLayout>
  );
}
