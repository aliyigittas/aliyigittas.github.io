import { useState, useEffect } from "react";
import ProfileInfo from "./components/ProfileInfo";
import Experiences from "./components/Experiences";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Topbar from "./components/Topbar";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import i18n from "./i18n";

const Portfolio = () => {
  const { t } = useTranslation();
  const [currentSection, setCurrentSection] = useState("profile");

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setCurrentSection(sectionId);
    }
  };
  
  useEffect(() => {
    // URL parametresinden dil bilgisini al
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    
    if (langParam === 'tr') {
      i18n.changeLanguage('tr');
    } else {
      i18n.changeLanguage('en');
    }
  }, []);

  // URL değişikliklerini dinle (browser back/forward butonları için)
  useEffect(() => {
    const handlePopState = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const langParam = urlParams.get('lang');
      
      if (langParam === 'tr') {
        i18n.changeLanguage('tr');
      } else {
        i18n.changeLanguage('en');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  

  // Update currentSection based on scroll position, so nav highlighting works.
  useEffect(() => {
    const sections = ["profile", "experience", "skills", "projects", "education", "contact"];

    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 3;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (scrollY >= offsetTop && scrollY < offsetTop + offsetHeight) {
            setCurrentSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-gray-50 dark:bg-gray-950 text-black dark:text-white min-h-screen transition-colors">
      <Topbar 
        onSectionChange={scrollToSection} 
        currentSection={currentSection} 
      />
      <div className="pt-12">
        <section id="profile" className="flex flex-col justify-between min-h-screen">
          <ProfileInfo />
          <div className="flex justify-end md:justify-center pr-4 md:pr-0 mb-4 sticky bottom-8">
            <motion.button
              onClick={() => scrollToSection("experience")}
              className="bg-primary bg-primary-hover text-white px-2 md:px-4 py-2 rounded-xs flex flex-row items-center gap-1 md:gap-2 cursor-pointer"
              animate={{ y: [0, -10, 0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              <div className="flex flex-row items-center gap-1 md:gap-2">
                <p className="hidden md:block text-sm font-bold">{t("view-my-experience")}</p>
                <ArrowDown className="w-4 h-4 md:w-6 md:h-6" />
              </div>
            </motion.button>
          </div>
        </section>
        <section id="experience">
          <Experiences />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="education">
          <Education />
        </section>
        <section id="contact">
          <Contact />
        </section>
        <Footer />
      </div>
    </main>
  );
};

export default Portfolio;
