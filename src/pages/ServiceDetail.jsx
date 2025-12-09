import { useRoute } from "wouter";
import { RowsPhotoAlbum } from "react-photo-album";
import "react-photo-album/rows.css";
import ServiceLayout from "../components/layout/ServiceLayout";
import RevealOnScroll from "../components/common/RevealOnScroll";
import useFancybox from "../hooks/useFancybox";
import { projectsData } from "../data/projectsData";

/**
 * ServiceDetail page component.
 * Displays a photo gallery of all projects for a given service area
 * using react-photo-album with Fancybox lightbox integration.
 *
 * @returns {JSX.Element} Rendered ServiceDetail page.
 */
export default function ServiceDetail() {
  const [, params] = useRoute("/service/:slug");
  const { slug } = params || {};

  // Initialize Fancybox on the gallery container
  const [fancyboxRef] = useFancybox({
    Toolbar: {
      display: {
        left: ["infobar"],
        middle: [],
        right: ["slideshow", "thumbs", "download", "close"],
      },
    },
    Images: {
      protected: true,
    },
    animated: true,
    Keyboard: {
      Escape: "close",
      Delete: "close",
      Backspace: "close",
      PageUp: "next",
      PageDown: "prev",
      ArrowRight: "next",
      ArrowLeft: "prev",
    },
  });

  // Service information definitions
  const servicesInfo = {
    obras: {
      title: "Obras",
      description:
        "Construcción de proyectos empresariales y residenciales. Obras llave en mano con planificación, dirección, ejecución y entrega.",
    },
    "carpinteria-aluminio": {
      title: "Carpintería de Aluminio",
      description:
        "Carpintería de aluminio de alta precisión. Aberturas, barandas y cerramientos con diseño contemporáneo y durabilidad.",
    },
    "equipamiento-mobiliario": {
      title: "Equipamiento Mobiliario",
      description:
        "Amoblamientos personalizados para hogares, locales y oficinas. Integramos diseño, funcionalidad y estética en cada detalle.",
    },
  };

  const serviceInfo = servicesInfo[slug];
  const serviceProjectsMap = projectsData[slug] || {};

  // Collect all images from all projects along with project metadata
  const allPhotos = [];
  Object.entries(serviceProjectsMap).forEach(([projectSlug, data]) => {
    if (data.images && data.images.length > 0) {
      data.images.forEach((imgSrc, imgIndex) => {
        allPhotos.push({
          src: imgSrc,
          width: 1600,
          height: 1200,
          alt: `${data.title} - Imagen ${imgIndex + 1}`,
          title: data.title,
          location: data.location,
          projectSlug: projectSlug,
        });
      });
    }
  });

  if (!serviceInfo) {
    return (
      <ServiceLayout title="Servicio no encontrado">
        <p className="text-gray-600 text-center">
          El servicio solicitado no existe o ha sido movido.
        </p>
      </ServiceLayout>
    );
  }

  /**
   * Custom render function for photo wrapper.
   * Wraps each image in an anchor tag for Fancybox gallery support.
   */
  const renderPhoto = (props, { photo, width, height }) => (
    <a
      data-fancybox="service-gallery"
      href={photo.src}
      data-caption={`${photo.title} — ${photo.location}`}
      className="block cursor-zoom-in group relative overflow-hidden"
      style={{ width, height }}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        width={width}
        height={height}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105 group-hover:brightness-90"
        style={{ display: "block" }}
      />
      {/* Hover overlay with zoom icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 pointer-events-none">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-orange-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
          </svg>
        </div>
      </div>
      {/* Project title overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-white text-sm font-medium truncate">{photo.title}</p>
        <p className="text-white/80 text-xs">{photo.location}</p>
      </div>
    </a>
  );

  return (
    <ServiceLayout
      title={serviceInfo.title}
      description={serviceInfo.description}
    >
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <p className="text-center text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed text-lg">
            Descubrí algunos de los proyectos desarrollados bajo el área{" "}
            <span className="font-semibold">{serviceInfo.title}</span>, donde el
            diseño, la innovación y la funcionalidad se integran en cada detalle
            arquitectónico.
          </p>
        </RevealOnScroll>

        {/* Gallery Hint */}
        <RevealOnScroll delay={0.1}>
          <div className="flex items-center justify-center gap-2 text-gray-600 mb-8">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-orange-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <p className="text-sm italic">
              Hacé clic en las imágenes para ver la galería completa
            </p>
          </div>
        </RevealOnScroll>

        {/* Photo Gallery using react-photo-album with Rows layout */}
        {allPhotos.length > 0 ? (
          <RevealOnScroll delay={0.2}>
            <div ref={fancyboxRef} className="mb-20">
              <RowsPhotoAlbum
                photos={allPhotos}
                render={{ photo: renderPhoto }}
                targetRowHeight={280}
                rowConstraints={{
                  minPhotos: 1,
                  maxPhotos: 4,
                }}
                spacing={8}
                padding={0}
              />
            </div>
          </RevealOnScroll>
        ) : (
          <p className="text-center text-gray-500 mb-20">
            No hay proyectos para mostrar en esta categoría por el momento.
          </p>
        )}
      </div>
    </ServiceLayout>
  );
}
