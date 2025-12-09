import { MessageCircle } from "lucide-react";

/**
 * Button to initiate a WhatsApp consultation for a project.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.projectName - Name of the project to mention in the message.
 * @param {string} props.phone - WhatsApp phone number.
 * @param {string} props.className - Optional additional classes.
 * @returns {JSX.Element} Rendered button.
 */
export default function WhatsAppButton({
  projectName = "este proyecto",
  phone = "",
  className = "",
}) {
  // Generate WhatsApp link
  const generateWhatsAppLink = () => {
    const encodedMessage = encodeURIComponent(
      `Hola, me interesa un proyecto similar a ${projectName}. ¿Podrían brindarme más información?`
    );

    const whatsappNumber = phone.replace(/\+/g, "").replace(/\s/g, "");

    // Use api.whatsapp.com format for all devices
    return `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;
  };

  // Handle button click
  const handleClick = () => {
    if (!phone) {
      console.warn("WhatsApp number is missing");
      return;
    }
    window.open(generateWhatsAppLink(), "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={`
        inline-flex items-center justify-center gap-3
        px-8 py-4
        bg-orange-600 hover:bg-orange-700
        text-white font-bold text-lg
        rounded-full
        shadow-lg hover:shadow-2xl
        transform hover:-translate-y-1 hover:scale-105
        transition-all duration-300 ease-out
        active:scale-95 cursor-pointer
        ${className}
      `}
    >
      <MessageCircle className="w-6 h-6" />
      <span>Consultar sobre este proyecto</span>
    </button>
  );
}
