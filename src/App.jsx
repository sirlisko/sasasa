import { useEffect } from "react";
import Home from "./Home/Home";
import Footer from "./Footer/Footer";
import ContactForm from "./Contacts/Contacts";
import useLang from "./hooks/useLang";

const App = () => {
  const lang = useLang();

  useEffect(() => {
    document.documentElement.lang = lang === "it" ? "it" : "en";
  }, [lang]);

  return (
    <>
      <Home />
      <ContactForm />
      <Footer />
    </>
  );
};

export default App;
