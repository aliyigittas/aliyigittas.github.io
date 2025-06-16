import skills from "../data/skills.json";
import TechnologyPill from "./TechnologyPill";

function Skills() {
  return (
    <section id="skills" className="px-4 py-12 max-w-7xl mx-auto">
      <h3 className="text-4xl text-center mb-6 text-blue-500">
        Skills
      </h3>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-6">
        Here are some of the technologies I've worked with.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="border border-gray-100 dark:border-gray-800 hover:border-blue-500 rounded-xs p-6 bg-gray-100 dark:bg-gray-900 hover:scale-103 transition-all duration-400 w-full"
          >
            <h4 className="text-lg font-bold mb-4">{skill.name}</h4>


            <div className="flex flex-wrap gap-2 items-center w-fit">
              {skill.content.map((content) => (
                <TechnologyPill
                  key={content.name}
                  name={content.name}
                  icon={content.icon}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
