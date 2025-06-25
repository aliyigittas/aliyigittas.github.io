import { motion } from "framer-motion";
import experiencesEn from "../data/en/experiences.json";
import experiencesTr from "../data/tr/experiences.json";
import { SquareArrowOutUpRight } from "lucide-react";
import TechnologyPill from "./TechnologyPill";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";

function Experiences() {
  const { t } = useTranslation();
  const experiences = i18n.language === "en" ? experiencesEn : experiencesTr;
  return (
    <section id="experience" className="px-4 py-12 ">
      <h3 className="text-4xl text-center mb-6 text-blue-500">{t("experience")}</h3>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
        {t("experience-description")}
      </p>
      <div className="space-y-6 max-w-7xl mx-auto select-none">
        {experiences.map((job, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="border border-gray-100 dark:border-gray-800 hover:border-blue-500 rounded-xs p-6 bg-gray-100 dark:bg-gray-900 hover:scale-103 transition-all duration-400"
          >
            <div className="flex flex-row gap-2 items-center">
              <h4 className="text-xl font-mono font-bold">{job.title}</h4>
              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto"
              >
                <img src={job.companyIcon} alt={""} className="w-14 h-14 object-contain" />
              </a>
            </div>
            <div className="">
              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-row gap-1 items-center w-fit"
              >
                <p className="italic text-sm text-gray-500 dark:text-gray-400">{job.company}</p>
                <SquareArrowOutUpRight className="w-fit h-3 text-gray-500 dark:text-gray-400" />
              </a>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 flex justify-between mt-2">
              <span>{job.location}</span>
              <span>{job.period}</span>
            </div>
            <ul className="list-disc pl-5 mt-4 space-y-1">
              {job.description.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-4">
              {job.technologies.map((technology, idx) => (
                <TechnologyPill
                  key={idx}
                  name={technology.name}
                  icon={technology.icon}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experiences;
