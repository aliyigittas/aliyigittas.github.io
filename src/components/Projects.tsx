import TechnologyPill from "./TechnologyPill";
import projects from "../data/projects.json";
import { motion } from "framer-motion";
import { SquareArrowOutUpRight } from "lucide-react";

function Projects() {
  return (
    <section id="projects" className="px-4 py-12 max-w-7xl mx-auto">
      <h3 className="text-4xl text-center mb-6 text-blue-500">
        Featured Projects (Open Source)
      </h3>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
        I've worked on a variety of projects.
      </p>

      <div className="space-y-6 max-w-7xl mx-auto select-none">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="border border-gray-100 dark:border-gray-800 hover:border-blue-500 rounded-xs p-6 bg-gray-100 dark:bg-gray-900 hover:scale-103 transition-all duration-400"
          >
            <div className="flex flex-row gap-4">
              <div className="flex flex-col justify-between flex-1">
                <div className="space-y-2">
                  <h4 className="text-xl font-mono font-bold">
                    {project.name}
                  </h4>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    <span>{project.description}</span>
                  </div>
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-row gap-2 items-center w-fit"
                    >
                      <p className="italic text-sm text-gray-500 dark:text-gray-400">
                        View on GitHub
                      </p>
                      <SquareArrowOutUpRight className="w-fit h-3 text-gray-500 dark:text-gray-400" />
                    </a>
                  )}
                  {project.youtubeLink && (
                    <a
                      href={project.youtubeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-row gap-2 items-center w-fit"
                    >
                      <p className="italic text-sm text-gray-500 dark:text-gray-400">Youtube</p>
                      <SquareArrowOutUpRight className="w-fit h-3 text-gray-500 dark:text-gray-400" />
                    </a>
                  )}
                  {project.details && (
                    <ul className="list-disc pl-5 space-y-1">
                      {project.details.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.technologies.map((technology, idx) => (
                    <TechnologyPill
                      key={idx}
                      name={technology.name}
                      icon={technology.icon}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 items-center justify-center">
                {project.images?.map((image, idx) => (
                  <img
                    src={image}
                    alt=""
                    className="max-w-64 max-h-64 rounded-xs"
                    key={idx}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
        <div className="flex flex-row gap-2 justify-end mt-6">
          <a
            href="https://github.com/aliyigittas?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-row gap-2 items-center w-fit hover:text-blue-500 hover:scale-105 transition-all duration-400"
          >
          <p className="italic text-sm text-gray-500 dark:text-gray-400">
            View all my open source projects on GitHub
            </p>
            <SquareArrowOutUpRight className="w-fit h-3 text-gray-500 dark:text-gray-400" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;
