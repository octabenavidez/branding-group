import { Link } from "wouter";
import { Home, ChevronRight } from "lucide-react";

/**
 * Breadcrumbs navigation component.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.area - Work area name (e.g., 'BWORK', 'BALUMINUM', 'BPLAC').
 * @param {string} props.project - Current project name.
 * @param {string} props.areaSlug - Area slug for the link (e.g., 'bwork').
 * @param {string} props.className - Optional additional classes.
 * @returns {JSX.Element} Rendered component.
 */
export default function Breadcrumbs({
  area = "AREA",
  project = "Project",
  areaSlug = "",
  className = "",
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`
        flex flex-nowrap items-center gap-1 sm:gap-2 
        text-xs sm:text-sm
        overflow-hidden
        animate-fade-in
        ${className}
      `}
    >
      {/* Home */}
      <Link
        href="/"
        className="
          inline-flex items-center gap-1 sm:gap-1.5
          text-gray-500 hover:text-orange-600
          transition-colors duration-200
          group shrink-0
        "
      >
        <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform duration-200" />
        <span className="font-medium hidden sm:inline">Inicio</span>
      </Link>

      {/* Separator */}
      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 shrink-0" />

      {/* Work Area */}
      <Link
        href={`/service/${areaSlug}`}
        className="
          block overflow-hidden text-ellipsis whitespace-nowrap
          text-gray-500 hover:text-orange-600
          font-medium
          transition-colors duration-200
          hover:underline underline-offset-4
          max-w-[70px] sm:max-w-[140px] md:max-w-none
        "
      >
        {area}
      </Link>

      {/* Separator */}
      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 shrink-0" />

      {/* Current Project (no link) */}
      <span className="block overflow-hidden text-ellipsis whitespace-nowrap text-gray-900 font-semibold max-w-[90px] sm:max-w-[180px] md:max-w-md">
        {project}
      </span>
    </nav>
  );
}
