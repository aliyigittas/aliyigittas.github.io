import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  Menu,
  X,
  Moon,
  Laptop,
  Sun,
  Smartphone,
} from "lucide-react";
import { useTheme } from "../context/theme-context";
import { useColor } from "../context/color-context";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";

interface TopbarProps {
  onSectionChange: (section: string) => void;
  currentSection: string;
}

const Topbar = ({ onSectionChange, currentSection }: TopbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { colorTheme, setColorTheme, availableThemes } = useColor();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);
  const hasMounted = useRef(false);
  const { t } = useTranslation();
  const sections = [
    { id: "profile", label: t("profile") },
    { id: "experience", label: t("experience") },
    { id: "skills", label: t("skills") },
    { id: "projects", label: t("projects") },
    { id: "education", label: t("education") },
    { id: "contact", label: t("contact") },
  ];

  useEffect(() => {
    handleSectionClick("profile");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close settings when clicking outside OR when the user scrolls away.
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isSettingsOpen &&
        settingsRef.current &&
        settingsButtonRef.current &&
        !settingsRef.current.contains(event.target as Node) &&
        !settingsButtonRef.current.contains(event.target as Node)
      ) {
        setIsSettingsOpen(false);
      }
    };

    // Close settings on scroll when the user moves the page more than a
    // threshold so tiny layout shifts from theme changes do not dismiss it.
    const openScrollY = window.scrollY;
    const SCROLL_THRESHOLD = 60; // px

    const closeOnScroll = () => {
      if (Math.abs(window.scrollY - openScrollY) > SCROLL_THRESHOLD) {
        setIsSettingsOpen(false);
      }
    };

    if (isSettingsOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      window.addEventListener("scroll", closeOnScroll, { passive: true });
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", closeOnScroll);
    };
  }, [isSettingsOpen]);

  // After the first render mark component as mounted so subsequent
  // re-renders won't replay the entry animation.
  useEffect(() => {
    hasMounted.current = true;
  }, []);

  const handleSectionClick = (sectionId: string) => {
    const ANIMATION_DURATION = 250; // ms – keep in sync with motion.div transition

    // Always close any open overlays first so the page layout is final
    setIsMobileMenuOpen(false);
    setIsSettingsOpen(false);

    // If the mobile menu is currently open, wait for the collapse animation
    // to finish before scrolling. Otherwise, scroll immediately.
    if (isMobileMenuOpen) {
      setTimeout(() => {
        onSectionChange(sectionId);
      }, ANIMATION_DURATION);
    } else {
      onSectionChange(sectionId);
    }
  };

  const NavLinks = () => (
    <div className="relative flex space-x-10">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => {
            handleSectionClick(section.id);
          }}
          className={`relative text-base font-semibold text-gray-700 dark:text-gray-300 hover:text-primary transition-colors cursor-pointer`}
        >
          {section.label}
          {currentSection === section.id && (
            <motion.div
              layoutId="underline"
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );

  const MobileNavLinks = () => (
    <>
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => {
            handleSectionClick(section.id);
          }}
          className={`text-left w-full text-base font-semibold text-gray-700 dark:text-gray-300 hover:text-primary transition-colors cursor-pointer`}
        >
          {section.label}
        </button>
      ))}
    </>
  );

  const ThemeToggleSlider = ({ isMobile = false }: { isMobile?: boolean }) => {
    const themes = [
      { id: "light", label: t("light"), icon: <Sun className="w-4 h-4" /> },
      { id: "system", label: t("system"), icon: isMobile ? <Smartphone className="w-4 h-4" /> : <Laptop className="w-4 h-4" /> },
      { id: "dark", label: t("dark"), icon: <Moon className="w-4 h-4" /> },
    ];

    const currentIndex = themes.findIndex((t) => t.id === theme);
    const prevIndexRef = useRef(currentIndex);
    const prevIndex = prevIndexRef.current;
    useEffect(() => {
      prevIndexRef.current = currentIndex;
    }, [currentIndex]);
    const sliderWidth = isMobile ? "100%" : "280px";

    return (
      <div
        className="space-y-3"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {t("theme")}
        </p>
        <div
          className="relative bg-gray-200 dark:bg-gray-700 rounded-full h-fit w-fit p-1"
          style={{ width: sliderWidth }}
        >
          {/* Sliding indicator */}
          <motion.div
            layoutId="theme-slider-indicator"
            className="absolute inset-1 bg-white dark:bg-black rounded-full shadow-sm"
            style={{
              width: `calc(${100 / themes.length}% - 8px)` ,
            }}
            initial={{
              left: `calc(${(prevIndex * 100) / themes.length}% + 4px)`,
            }}
            animate={{
              left: `calc(${(currentIndex * 100) / themes.length}% + 4px)`,
            }}
            transition={{
              type: "tween",
              duration: 0.2,
              ease: "easeOut",
            }}
          />

          {/* Theme options */}
          <div className="relative flex">
            {themes.map((themeOption) => (
              <button
                key={themeOption.id}
                onClick={() =>
                  setTheme(themeOption.id as "light" | "dark" | "system")
                }
                className={`flex items-center ${
                  isMobile ? "gap-2 px-3 py-2" : "gap-1.5 px-4 py-2.5"
                } text-sm rounded-full transition-all flex-1 justify-center cursor-pointer relative z-10 ${
                  theme === themeOption.id
                    ? "text-black dark:text-white font-semibold"
                    : "text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
                }`}
              >
                {themeOption.icon}
                <span className={isMobile ? "block" : "block"}>
                  {themeOption.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const LanguageToggleSlider = ({
    isMobile = false,
  }: {
    isMobile?: boolean;
  }) => {
    const languages = [
      { id: "en", label: "English", icon: <img src="/languages/english.svg" className="w-4 h-4" /> },
      { id: "tr", label: "Türkçe", icon: <img src="/languages/turkish.svg" className="w-4 h-4" /> },
    ];

    const currentIndex = languages.findIndex((l) => l.id === i18n.language);
    const prevLangIndexRef = useRef(currentIndex);
    const prevLangIndex = prevLangIndexRef.current;
    useEffect(() => {
      prevLangIndexRef.current = currentIndex;
    }, [currentIndex]);
    const sliderWidth = isMobile ? "100%" : "280px";

    return (
      <div
        className="space-y-3"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {t("language")}
        </p>
        <div
          className="relative bg-gray-200 dark:bg-gray-700 rounded-full h-fit w-fit p-1"
          style={{ width: sliderWidth }}
        >
          <motion.div
            layoutId="language-slider-indicator"
            className="absolute inset-1 bg-white dark:bg-black rounded-full shadow-sm"
            style={{
              width: `calc(${100 / languages.length}% - 8px)` ,
            }}
            initial={{
              left: `calc(${(prevLangIndex * 100) / languages.length}% + 4px)`,
            }}
            animate={{
              left: `calc(${(currentIndex * 100) / languages.length}% + 4px)`,
            }}
            transition={{
              type: "tween",
              duration: 0.2,
              ease: "easeOut",
            }}
          />

          {/* Language options */}
          <div className="relative flex">
            {languages.map((languageOption) => (
              <button
                key={languageOption.id}
                onClick={() => {
                  i18n.changeLanguage(languageOption.id);
                  
                  // URL parametresini güncelle
                  const url = new URL(window.location.href);
                  if (languageOption.id === 'tr') {
                    url.searchParams.set('lang', 'tr');
                  } else {
                    url.searchParams.delete('lang'); // İngilizce için parametreyi kaldır
                  }
                  
                  // URL'i güncelle (sayfa yeniden yüklenmeden)
                  window.history.pushState(null, '', url.toString());
                }}
                className={`flex items-center ${
                  isMobile ? "gap-2 px-3 py-2" : "gap-1.5 px-4 py-2.5"
                } text-sm rounded-full transition-all flex-1 justify-center cursor-pointer relative z-10 ${
                  i18n.language === languageOption.id
                    ? "text-black dark:text-white font-semibold"
                    : "text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
                }`}
              >
                {languageOption.icon}
                <span className={isMobile ? "block" : "block"}>
                  {languageOption.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ColorPicker = ({ isMobile = false }: { isMobile?: boolean }) => {
    return (
      <div
        className="space-y-3"
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {t("color")}
        </p>
        <div className={`grid ${isMobile ? 'grid-cols-7' : 'grid-cols-7'} gap-2`}>
          {availableThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setColorTheme(theme.id)}
              className={`relative w-8 h-8 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                colorTheme === theme.id 
                  ? 'border-gray-800 dark:border-gray-200 shadow-lg' 
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
              }`}
              style={{ 
                backgroundColor: theme.primary.light 
              }}
              title={i18n.language === 'tr' ? theme.name : theme.nameEn}
            >
              {colorTheme === theme.id && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full shadow-sm" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      <motion.nav
        key="topbar"
        initial={hasMounted.current ? false : { y: -100 }}
        animate={{ y: 0 }}
        exit={{ y: -100 }}
        className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 backdrop-blur-md bg-white/30 dark:bg-black/30 border border-gray-200 dark:border-gray-800 shadow-lg transition-all duration-200 rounded-xl w-[95%] max-w-5xl"
      >
        <div className="px-4">
          <div className="flex items-center justify-between h-16">
            {/* Left - Hamburger Menu */}
            <div className="flex items-center w-full lg:w-auto">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors cursor-pointer rounded-full"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>

              {/* Name (Mobile) */}
              <p
                className="lg:hidden mx-auto font-bold text-lg text-gray-800 dark:text-gray-200 cursor-pointer transition-colors hover:text-primary"
                onClick={() => handleSectionClick("profile")}
              >
                Ali Taş
              </p>
            </div>

            {/* Center - Name (Desktop) + NavLinks */}
            <div className="hidden lg:flex items-center space-x-12 justify-start flex-1">
              <p
                className="text-lg font-bold text-gray-800 dark:text-gray-200 cursor-pointer transition-colors hover:text-primary"
                onClick={() => handleSectionClick("profile")}
              >
                Ali Taş
              </p>
              <NavLinks />
            </div>

            {/* Right - Settings Button */}
            <div className="flex items-center">
              <motion.button
                ref={settingsButtonRef}
                animate={{
                  rotate: isSettingsOpen ? 45 : 0,
                }}
                transition={{
                  duration: 0.1,
                  ease: "easeInOut",
                }}
                whileHover={{
                  scale: 1.1,
                }}
                onClick={() => {
                  setIsSettingsOpen(!isSettingsOpen);
                }}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <Settings className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-gray-200 dark:border-gray-800"
            >
              <div className="px-4 py-3 space-y-3">
                <MobileNavLinks />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Settings */}
        <AnimatePresence>
          {isSettingsOpen && (
            <motion.div
              ref={settingsRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-gray-200 dark:border-gray-800"
            >
              <div className="px-4 py-3 flex flex-col gap-3">
                <ThemeToggleSlider isMobile={true} />
                <LanguageToggleSlider isMobile={true} />
                <ColorPicker isMobile={true} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Desktop Settings */}
      <AnimatePresence>
        {isSettingsOpen && (
          <motion.div
            ref={settingsRef}
            className="hidden lg:block fixed top-18 left-1/2 translate-x-1/3 transform z-50 w-[95%] max-w-5xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
          >
            <div className="fixed z-40 w-fit bg-white/30 dark:bg-black/30 border border-gray-200 dark:border-gray-800 shadow-lg transition-all duration-200 rounded-xl h-fit backdrop-blur-md transform -translate-x-1/2">
              <div className="px-5 py-4">
                <ThemeToggleSlider isMobile={false} />
              </div>
              <div className="w-fit">
                <div className="px-5 py-4">
                  <LanguageToggleSlider isMobile={false} />
                </div>
              </div>
              <div className="w-fit">
                <div className="px-5 py-4">
                  <ColorPicker isMobile={false} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
};

export default Topbar;
