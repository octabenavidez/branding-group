import { ContactProvider, useContact } from "../../context/ContactContext";
import FloatingContact from "../sections/FloatingContact";
import ContactModal from "../sections/ContactModal";
import Footer from "./Footer";
import Header from "./Header";

function LayoutContent({ children }) {
  const { isOpen, setIsOpen } = useContact();

  return (
    <>
      <FloatingContact />
      <ContactModal isModalOpen={isOpen} setIsModalOpen={setIsOpen} />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function Layout({ children }) {
  return (
    <ContactProvider>
      <LayoutContent>{children}</LayoutContent>
    </ContactProvider>
  );
}
