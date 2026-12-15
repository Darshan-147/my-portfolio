import aboutPic from "../assets/images/about.jpg";
import { ABOUT_TEXT } from "../constants";
import { motion } from "framer-motion";
import Tilt3D from "./Tilt3D";

const About = () => {
  return (
    <section id="about" className="border-b-2 border-neutral-500 pb-4">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative my-20 text-center"
      >
        <h2 className="text-4xl">About Me</h2>
        <motion.span
          className="absolute left-[42%] -bottom-2 h-0.5 w-[16%] bg-neutral-900 dark:bg-white rounded"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 2, ease: "backIn" }}
          style={{ transformOrigin: "center" }}
          viewport={{ amount: 0.6, once: true }}
        />
      </motion.div>

      <div className="flex flex-wrap justify-evenly items-center">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="w-72 lg:w-1/3 lg:p-8"
        >
          <div className="flex items-center justify-center">
            <Tilt3D
              wrapperClassName="w-full"
              className="neon-profile-frame aspect-square w-full"
            >
              <div className="h-full w-full overflow-hidden rounded-full bg-neutral-900">
                <img
                  className="h-full w-full object-cover"
                  src={aboutPic}
                  alt="Darshan Soni — Software Engineer and Full Stack Developer"
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Tilt3D>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2"
        >
          <div className="flex justify-around lg:justify-start">
            <p className="p-11 text-justify">{ABOUT_TEXT}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
