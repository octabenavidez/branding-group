import RevealOnScroll from "../common/RevealOnScroll";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="nosotros"
      className="relative py-12 md:py-0 md:h-screen md:flex md:items-center scroll-mt-0 md:scroll-mt-10"
    >
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center gap-6 md:gap-8 justify-center">
        {/* Left Image / Illustration */}
        <RevealOnScroll direction="left" delay={0.2}>
          <div className="w-full relative">
            <div className="w-full overflow-hidden rounded-2xl shadow-2xl md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px]">
              <img
                src="/src/assets/images/foto-grupal.jpg"
                alt="Equipo de Branding Group"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </RevealOnScroll>

        {/* Right Text */}
        <RevealOnScroll direction="right" delay={0.4}>
          <div className="w-full text-center md:text-left">
            <h2 className="text-gray-900 text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase mb-4 md:mb-6">
              Nosotros
            </h2>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4 md:mb-6">
              Somos una empresa constructora con presencia en todo el país,
              especializada en{" "}
              <motion.span
                className="font-semibold text-orange-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
              >
                arquitectura comercial:{" "}
              </motion.span>
              ejecución de obras, remodelaciones y equipamiento integral de
              espacios corporativos, comerciales e institucionales.
            </p>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4 md:mb-6">
              Nuestro diferencial: además de construir,{" "}
              <motion.span
                className="font-semibold text-orange-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              >
                producimos. <br />
              </motion.span>{" "}
              Contamos con{" "}
              <motion.span
                className="font-semibold text-orange-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              >
                3 áreas de producción,{" "}
              </motion.span>
              lo que nos permite controlar cada etapa del proyecto, optimizar
              plazos, asegurar calidad y ofrecer soluciones a medida sin
              intermediarios. Disponemos de{" "}
              <motion.span
                className="font-semibold text-orange-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              >
                planta propia de carpintería y planta propia de aberturas,{" "}
              </motion.span>
              integradas a nuestro{" "}
              <motion.span
                className="font-semibold text-orange-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              >
                equipo de obra.
              </motion.span>
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4 md:mb-6">
              Trabajamos en todo el{" "}
              <motion.span
                className="font-semibold text-orange-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              >
                territorio nacional{" "}
              </motion.span>
              con un estándar homogéneo de calidad, cumplimiento y servicio.
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4 md:mb-6">
              <motion.span
                className="font-semibold text-orange-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              >
                Estamos listos para acompañar tu próximo proyecto con la solidez
                y la dedicación que nos distinguen.
              </motion.span>
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
