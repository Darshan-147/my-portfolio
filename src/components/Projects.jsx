import { useState, useMemo } from "react";
import { PROJECTS } from "../constants";
import { motion, AnimatePresence } from "framer-motion";

const Projects = () => {
  const [selectedTech, setSelectedTech] = useState(null);

  // Get unique technologies from all projects
  const allTechs = useMemo(() => {
    const techs = new Set();
    PROJECTS.forEach((project) => {
      project.technologies.forEach((tech) => techs.add(tech));
    });
    return Array.from(techs).sort();
  }, []);

  // Filter projects based on selected technology
  const filteredProjects = useMemo(() => {
    if (!selectedTech) return PROJECTS;
    return PROJECTS.filter((project) =>
      project.technologies.includes(selectedTech),
    );
  }, [selectedTech]);

  return (
    <section id="projects" className="border-b-2 border-neutral-500 pb-4">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative my-20 text-center"
      >
        <h2 className="text-4xl">Projects</h2>
        <motion.span
          className="absolute left-[43%] -bottom-2 h-0.5 w-[14%] bg-neutral-900 dark:bg-white rounded"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 2, ease: "backIn" }}
          style={{ transformOrigin: "center" }}
          viewport={{ amount: 0.6, once: true }}
        />
      </motion.div>

      {/* Technology Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="flex flex-wrap gap-2 justify-center mb-10 px-4"
      >
        <button
          onClick={() => setSelectedTech(null)}
          className={`px-4 py-2 rounded-full transition-all ${
            selectedTech === null
              ? "bg-purple-600 text-white"
              : "bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-700"
          }`}
          aria-pressed={selectedTech === null}
        >
          All Projects
        </button>
        {allTechs.map((tech) => (
          <button
            key={tech}
            onClick={() => setSelectedTech(tech)}
            className={`px-4 py-2 rounded-full transition-all ${
              selectedTech === tech
                ? "bg-purple-600 text-white"
                : "bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-neutral-700"
            }`}
            aria-pressed={selectedTech === tech}
          >
            {tech}
          </button>
        ))}
      </motion.div>

      {/* Projects Grid */}
      <AnimatePresence mode="wait">
        {filteredProjects.length > 0 ? (
          <motion.div
            key={selectedTech || "all"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto px-4 pb-12"
          >
            {filteredProjects.map((project, index) => (
              <motion.a
                key={`${project.title}-${index}`}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group flex flex-col bg-black text-white rounded-xl overflow-hidden border border-neutral-800 hover:border-purple-500/60 shadow-lg hover:shadow-purple-500/10 transition-all duration-300"
                aria-label={`Visit ${project.title} project`}
              >
                {/* 50% Image */}
                <div className="w-full h-56 sm:h-64 overflow-hidden bg-neutral-950">
                  <img
                    src={project.image}
                    alt={`${project.title} — project by Darshan Soni`}
                    width={640}
                    height={360}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* 50% Content: Name, Description, Technologies */}
                <div className="flex-1 p-6 flex flex-col justify-between bg-black">
                  <div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-purple-400 transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed line-clamp-4 mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="rounded bg-neutral-900 border border-neutral-800 px-2.5 py-1 text-xs font-medium text-yellow-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-10 text-neutral-600 dark:text-neutral-400"
          >
            No projects found with {selectedTech}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
