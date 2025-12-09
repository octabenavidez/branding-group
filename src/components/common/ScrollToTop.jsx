import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * ScrollToTop component
 * Automatically scrolls to the top of the page when the route changes
 * Uses instant scroll to avoid visible animation during navigation
 */
export default function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    // 1. If no hash, scroll to top instantly
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    // 2. If there is a hash, try to scroll to the element
    const hash = window.location.hash;
    const id = hash.replace("#", "");

    const scrollToElement = () => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    // Attempt immediately
    scrollToElement();

    // Attempt again after a short delay to ensure DOM is ready (useful for navigation between pages)
    const timeoutId = setTimeout(scrollToElement, 100);

    return () => clearTimeout(timeoutId);
  }, [location]);

  return null; 
}
