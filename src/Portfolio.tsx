import { ThemeToggle } from "./components/ThemeToggle";
import ProfileInfo from "./components/ProfileInfo";
import Experiences from "./components/Experiences";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const Portfolio = () => {
  return (
    <main className="bg-white dark:bg-black text-black dark:text-white min-h-screen transition-colors">
      <nav className="flex justify-between items-center px-4 py-2 border-b border-gray-300 dark:border-gray-700">
        <h1 className="text-lg font-bold text-red-600 dark:text-red-400">
          🚧 !!! THIS WEBSITE IS STILL UNDER CONSTRUCTION !!! 🚧
        </h1>
        <div className="space-x-2">
          <ThemeToggle />
        </div>
      </nav>
      <section className="flex flex-col justify-between min-h-screen">
        <ProfileInfo />
        <div className="flex justify-center mb-4 sticky bottom-8">
          <motion.button
            onClick={() => {
              document
                .getElementById("experience")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded-xs flex flex-row items-center gap-2 cursor-pointer"
            animate={{ y: [0, -10, 0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            <div className="flex flex-row items-center gap-2">
              <p className="text-sm font-bold">View My Experience</p>
              <ArrowDown className="w-6 h-6" />
            </div>
          </motion.button>
        </div>
      </section>
      <Experiences />
      <Skills />
      <Projects />
      <Education />
    </main>
  );
};

export default Portfolio;
