import { createContext, useContext, useState } from "react";

/**
 * Context for managing contact modal state across the application
 */
const ContactContext = createContext();

/**
 * Hook to access contact modal state and controls
 * @returns {Object} Contact context value with isOpen state and setIsOpen function
 */
export const useContact = () => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error("useContact must be used within a ContactProvider");
  }
  return context;
};

/**
 * Provider component for contact modal state
 * @param {Object} props - Component properties
 * @param {React.ReactNode} props.children - Child components
 * @returns {JSX.Element} Provider component
 */
export const ContactProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const value = {
    isOpen,
    setIsOpen,
    openModal: () => setIsOpen(true),
    closeModal: () => setIsOpen(false),
  };

  return (
    <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
  );
};
