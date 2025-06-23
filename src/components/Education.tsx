import { motion } from "framer-motion";
import educationEn from "../data/en/education.json";
import educationTr from "../data/tr/education.json";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";

function Education() {
    const { t } = useTranslation();
    const education = i18n.language === "en" ? educationEn : educationTr;
    return (
        <section id="education" className="px-4 py-12">
            <h3 className="text-4xl text-center mb-6 text-blue-500">{t("education")}</h3>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12"></p>
            <div className="space-y-6 max-w-7xl mx-auto">
                {education.map((education, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.1 }}
                        className="border border-gray-100 dark:border-gray-800 hover:border-blue-500 rounded-xs p-6 bg-gray-100 dark:bg-gray-900 hover:scale-103 transition-all duration-400"
                        >
                        <div className="flex flex-row gap-2 items-center mb-2 w-full">
                            <h4 className="text-xl font-mono font-bold">{education.school}</h4>
                            <a href={education.link} target="_blank" rel="noopener noreferrer" className="ml-auto">
                                <img src={education.icon} alt={""} className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                            </a>
                        </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 flex justify-between mt-2">
                            <span>{education.location}</span>
                            <span>{education.period}</span>
                        </div>
                        <p className="italic text-sm text-gray-500 dark:text-gray-400">{education.degree} {education.gpa!=="" ? `- GPA: ${education.gpa}` : ""}</p>
                        <ul className="list-disc pl-5 mt-4 space-y-1">
                            {education.description.map((line, idx) => (
                                <li key={idx}>{line}</li>
                            ))}
                        </ul>
                    </motion.div>   
                ))}
            </div>
        </section>
    )
}

export default Education;