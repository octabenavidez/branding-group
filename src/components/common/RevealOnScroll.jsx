/* eslint-disable no-unused-vars */
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const RevealOnScroll = ({ children, direction = "bottom", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [shouldAnimate, setShouldAnimate] = useState(true);

  // Detectar si el elemento estaba arriba del punto de recarga
  useEffect(() => {
    // Esperar a que el navegador restaure la posición de scroll
    const timer = setTimeout(() => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const elementTop = rect.top + window.scrollY;
        const currentScroll = window.scrollY;

        // Si el elemento está completamente arriba del punto donde se hizo recarga, no animar
        if (elementTop + rect.height < currentScroll) {
          setShouldAnimate(false);
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Define variants for different directions
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "bottom" ? 75 : direction === "top" ? -75 : 0,
      x: direction === "left" ? -75 : direction === "right" ? 75 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.5,
        delay: delay,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial={shouldAnimate ? "hidden" : "visible"}
      animate={
        isInView && shouldAnimate
          ? "visible"
          : shouldAnimate
          ? "hidden"
          : "visible"
      }
    >
      {children}
    </motion.div>
  );
};

export default RevealOnScroll;
