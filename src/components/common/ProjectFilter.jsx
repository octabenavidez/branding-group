import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Building2,
  Calendar,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import { Link } from "wouter";

/**
 * Project filter component with Framer Motion animations.
 *
 * @param {Object} props - Component properties.
 * @param {Array} props.projects - Array of projects with structure: { id, nombre, provincia, tipo, año, imagen, slug }.
 * @param {Function} props.onFilterChange - Optional callback when filters change.
 * @param {string} props.serviceSlug - Slug of the current service to generate links.
 * @returns {JSX.Element} Rendered component.
 */
export default function ProjectFilter({
  projects = [],
  onFilterChange,
  serviceSlug = "bwork",
}) {
  const [filters, setFilters] = useState({
    province: "",
    type: "",
    year: "",
  });

  // Extract unique options from projects
  const options = useMemo(() => {
    // Note: accessing 'provincia', 'tipo', 'año' because the data source likely still uses Spanish keys.
    // If the data source is updated to English, these keys should be updated.
    // Assuming input 'projects' still has Spanish keys based on current usage.
    const provinces = [...new Set(projects.map((p) => p.provincia))]
      .filter(Boolean)
      .sort();
    const types = [...new Set(projects.map((p) => p.tipo))]
      .filter(Boolean)
      .sort();
    const years = [...new Set(projects.map((p) => p.año))]
      .filter(Boolean)
      .sort((a, b) => b - a);

    return { provinces, types, years };
  }, [projects]);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesProvince =
        !filters.province || project.provincia === filters.province;
      const matchesType = !filters.type || project.tipo === filters.type;
      const matchesYear =
        !filters.year || project.año === parseInt(filters.year);

      return matchesProvince && matchesType && matchesYear;
    });
  }, [projects, filters]);

  // Handle filter change
  const handleFilterChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);

    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  // Clear filters
  const clearFilters = () => {
    const emptyFilters = { province: "", type: "", year: "" };
    setFilters(emptyFilters);

    if (onFilterChange) {
      onFilterChange(emptyFilters);
    }
  };

  // Check if there are active filters
  const hasActiveFilters = filters.province || filters.type || filters.year;

  return (
    <div className="w-full">
      {/* Filter Bar */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-12">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-end">
          {/* Province Filter */}
          <div className="flex-1">
            <label
              htmlFor="province"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              <MapPin className="w-4 h-4 inline mr-1.5" />
              Provincia
            </label>
            <select
              id="province"
              value={filters.province}
              onChange={(e) => handleFilterChange("province", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition bg-white text-gray-900 cursor-pointer hover:border-orange-400"
            >
              <option value="">Todas las provincias</option>
              {options.provinces.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
          </div>

          {/* Project Type Filter */}
          <div className="flex-1">
            <label
              htmlFor="type"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              <Building2 className="w-4 h-4 inline mr-1.5" />
              Tipo de Proyecto
            </label>
            <select
              id="type"
              value={filters.type}
              onChange={(e) => handleFilterChange("type", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition bg-white text-gray-900 cursor-pointer hover:border-orange-400"
            >
              <option value="">Todos los tipos</option>
              {options.types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Year Filter */}
          <div className="flex-1">
            <label
              htmlFor="year"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              <Calendar className="w-4 h-4 inline mr-1.5" />
              Año
            </label>
            <select
              id="year"
              value={filters.year}
              onChange={(e) => handleFilterChange("year", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition bg-white text-gray-900 cursor-pointer hover:border-orange-400"
            >
              <option value="">Todos los años</option>
              {options.years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          {/* Clear Filters Button */}
          <div className="shrink-0">
            <button
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              className={`
                w-full lg:w-auto px-6 py-3 rounded-lg font-semibold
                inline-flex items-center justify-center gap-2
                transition-all duration-300 
                ${
                  hasActiveFilters
                    ? "bg-gray-200 hover:bg-gray-300 text-gray-800 hover:shadow-md cursor-pointer"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }
              `}
            >
              <RotateCcw className="w-4 h-4" />
              Limpiar filtros
            </button>
          </div>
        </div>

        {/* Results Counter */}
        <div className="mt-4 text-sm text-gray-600">
          {hasActiveFilters && (
            <p>
              Mostrando{" "}
              <span className="font-semibold text-orange-600">
                {filteredProjects.length}
              </span>{" "}
              de {projects.length} proyectos
            </p>
          )}
        </div>
      </div>

      {/* Projects Grid with Animations */}
      <AnimatePresence mode="wait">
        <motion.div
          key={JSON.stringify(filters)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => {
            // Generate project slug
            const projectSlug =
              project.slug || project.nombre.toLowerCase().replace(/\s+/g, "-");
            const projectLink = `/service/${serviceSlug}/${projectSlug}`;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link href={projectLink}>
                  <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group cursor-pointer">
                    {/* Project Image */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={project.imagen}
                        alt={project.nombre}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <span className="inline-flex items-center gap-2 text-sm text-orange-400 font-semibold">
                          Ver detalle
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                        {project.nombre}
                      </h3>

                      <div className="space-y-2 text-sm text-gray-600">
                        <p className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-orange-500" />
                          {project.provincia}
                        </p>
                        <p className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-orange-500" />
                          {project.tipo}
                        </p>
                        <p className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-orange-500" />
                          {project.año}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* No Results Message */}
      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
            <Building2 className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No se encontraron proyectos
          </h3>
          <p className="text-gray-600 mb-6">
            Intenta ajustar los filtros para ver más resultados
          </p>
          <button
            onClick={clearFilters}
            className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors"
          >
            Ver todos los proyectos
          </button>
        </motion.div>
      )}
    </div>
  );
}
