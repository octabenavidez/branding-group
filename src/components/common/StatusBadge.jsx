import { CheckCircle, Clock, Lightbulb } from "lucide-react";

/**
 * Project Status Badge Component.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.status - Project status: "Finalizado", "En curso", or "En diseño".
 * @param {string} props.className - Optional additional classes.
 * @returns {JSX.Element} Rendered component.
 */
export default function StatusBadge({ status = "Finalizado", className = "" }) {
  // Configuration of styles and data according to status
  const statusConfig = {
    Finalizado: {
      bgColor: "bg-green-100",
      textColor: "text-green-700",
      borderColor: "border-green-200",
      icon: CheckCircle,
      emoji: "🟢",
    },
    "En curso": {
      bgColor: "bg-orange-100",
      textColor: "text-orange-700",
      borderColor: "border-orange-200",
      icon: Clock,
      emoji: "🟠",
    },
    "En diseño": {
      bgColor: "bg-blue-100",
      textColor: "text-blue-700",
      borderColor: "border-blue-200",
      icon: Lightbulb,
      emoji: "🔵",
    },
  };

  // Get configuration for current status (with fallback to "Finalizado")
  const config = statusConfig[status] || statusConfig["Finalizado"];
  const IconComponent = config.icon;

  return (
    <span
      className={`
        inline-flex items-center gap-2 
        px-3 py-1.5 
        rounded-full 
        text-xs font-semibold 
        border
        ${config.bgColor} 
        ${config.textColor} 
        ${config.borderColor}
        hover:opacity-80 
        hover:shadow-md
        transition-all duration-300
        ${className}
      `}
    >
      {/* lucide-react Icon */}
      <IconComponent className="w-3.5 h-3.5" />

      {/* Status Text */}
      <span>{status}</span>
    </span>
  );
}
