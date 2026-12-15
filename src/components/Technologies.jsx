import { useState } from "react";
import { motion } from "framer-motion";
import { FaAws, FaCss3Alt, FaNodeJs } from "react-icons/fa";
import { RiOpenaiFill, RiReactjsLine } from "react-icons/ri";
import {
  SiClaudecode,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiHtml5,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiGit,
  SiSupabase,
  SiVuedotjs,
} from "react-icons/si";
import { TECHNOLOGIES } from "../constants";
import PythonLogo from "./PythonLogo";
import AntigravityLogo from "./AntigravityLogo";
import "../index.css";

const iconComponents = {
  html: <SiHtml5 />,
  css: <FaCss3Alt />,
  mongodb: <SiMongodb />,
  express: <SiExpress />,
  react: <RiReactjsLine />,
  node: <FaNodeJs />,
  git: <SiGit />,
  python: <PythonLogo />,
  vue: <SiVuedotjs />,
  nextjs: <SiNextdotjs />,
  fastapi: <SiFastapi />,
  supabase: <SiSupabase />,
  postgres: <SiPostgresql />,
  aws: <FaAws />,
  docker: <SiDocker />,
  "claude-mcp": <SiClaudecode />,
  codex: <RiOpenaiFill />,
  antigravity: <AntigravityLogo />,
};

const iconVariants = (duration) => ({
  initial: { y: -6 },
  animate: {
    y: [6, -6],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const Technologies = () => {
  const [hoveredTech, setHoveredTech] = useState(null);

  return (
    <section id="tech" className="border-b-2 border-neutral-500 pb-32">
      {/* Heading */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative my-20 text-center"
      >
        <h2 className="text-4xl">Technologies</h2>
        <motion.span
          className="absolute left-[40%] -bottom-2 h-0.5 w-[20%] bg-neutral-900 dark:bg-white rounded"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 2, ease: "backIn" }}
          style={{ transformOrigin: "center" }}
          viewport={{ amount: 0.6, once: true }}
        />
      </motion.div>
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-5 sm:gap-6"
      >
        {/* Technologies */}
        {TECHNOLOGIES.map((tech, index) => (
          <motion.div
            key={tech.id}
            variants={iconVariants(1.5 + (index % 6) * 0.4)}
            initial="initial"
            animate="animate"
            className={`relative rounded-2xl border-2 border-neutral-500 ${
              tech.id === "python" ? "python-border" : tech.hoverBorderClass
            } p-3 transition-colors ${hoveredTech === tech.id ? "z-20" : ""}`}
            onMouseEnter={() => setHoveredTech(tech.id)}
            onMouseLeave={() => setHoveredTech(null)}
          >
            <div
              className={`text-4xl sm:text-5xl ${tech.id === "python" ? "" : tech.textClass}`}
              aria-hidden="true"
            >
              {iconComponents[tech.id]}
            </div>
            {hoveredTech === tech.id && (
              <span
                className={`pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-center text-sm font-medium ${tech.textClass}`}
              >
                {tech.id === "python" ? (
                  <>
                    <span className="text-[#306998]">Py</span>
                    <span className="text-[#FFD43B]">thon</span>
                  </>
                ) : (
                  tech.name
                )}
              </span>
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Technologies;
