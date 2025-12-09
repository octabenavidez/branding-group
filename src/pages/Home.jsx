import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import FeaturedProjects from "../components/sections/FeaturedProjects";
import Services from "../components/sections/Services";
import MapAndClients from "../components/sections/MapAndClients";
import ContactCTA from "../components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProjects />
      <Services />
      <MapAndClients />
      <ContactCTA />
    </>
  );
}
