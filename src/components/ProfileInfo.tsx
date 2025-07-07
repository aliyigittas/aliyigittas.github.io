import { motion } from "framer-motion";
import profileEn from "../data/en/profile.json";
import profileTr from "../data/tr/profile.json";
import { SquareArrowOutUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";

function ProfileInfo() {
  const { t } = useTranslation();
  const profile = i18n.language === "en" ? profileEn : profileTr;
  return (
    <section className="flex flex-col items-center text-center justify-start sm:justify-center h-screen pt-10 sm:pt-0 mt-10 sm:mt-0">
      <div className="relative">
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          src={profile.image}
          alt={profile.name}
          className="w-32 h-32 sm:w-44 sm:h-44 rounded-full mb-6 transition-all duration-300 ease-in-out"
        />
        <div
          className="absolute top-0 left-0 w-full h-full flex items-end justify-end"
        >
          <motion.p 
          initial={{ rotate: 0 }}
          animate={{
            rotate: [0, 14, -8, 14, -4, 10, 0, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "linear",
            times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1],
          }}
          className="text-4xl sm:text-5xl justify-end items-end flex mb-8">
            👋
          </motion.p>
        </div>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl sm:text-6xl font-mono transition-all duration-300 ease-in-out"
      >
        {t("greeting")} <span className="text-blue-500">{profile.name}</span>!
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="max-w-xl mt-4 text-gray-700 dark:text-gray-300">
          {profile.description}
        </p>
        <p className="max-w-xl mt-4 text-gray-700 dark:text-gray-300">
          {profile.location}
        </p>
      </motion.div>
      {/* View CV */}
      <div className="flex flex-row gap-2 justify-center items-center">
        <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-4 flex flex-row gap-2 min-w-fit"
        >
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 ease-in-out hover:scale-105">
            <div className="flex flex-row gap-2 items-center justify-center">
              <p>{t("view-cv")} (EN)</p>
              <SquareArrowOutUpRight className="w-4 h-4" />
            </div>
          </a>
        </motion.div>
        <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-4 flex flex-row gap-2 min-w-fit"
        >
          <a href={profile.cv_tr} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 ease-in-out hover:scale-105">
            <div className="flex flex-row gap-2 items-center justify-center">
              <p>{t("view-cv")} (TR)</p>
              <SquareArrowOutUpRight className="w-4 h-4" />
            </div>
          </a>
        </motion.div>
      </div>
      {/* Socials */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="mt-6 flex flex-row gap-2">
          {profile.socials.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 ease-in-out"
            >
              <img
                src={social.icon}
                alt={social.name}
                className="w-6 h-6 dark:invert"
              />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default ProfileInfo;
