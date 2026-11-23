import { HERO_CONTENT } from "../constants";
import profilePic from "../assets/images/profile_pic.jpeg";
import { motion } from "framer-motion";

const animation1 = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 1, delay: delay } },
});

const Hero = () => {
  return (
    <section id="hero" className="border-b-2 border-neutral-500 pb-4">
      <div className="flex flex-wrap justify-center lg:justify-between">
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start">
            <motion.h1
              variants={animation1(0)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="pb-16 text-6xl font-extralight tracking-tight lg:mt-16 lg:text-7xl"
            >
              Darshan Soni
            </motion.h1>

            <motion.h2
              variants={animation1(0.5)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text text-4xl tracking-tight text-transparent"
            >
              AI powered Full Stack Developer
            </motion.h2>

            <motion.p
              variants={animation1(1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="my-2 max-w-xl py-6 font-light text-justify"
            >
              {HERO_CONTENT}
            </motion.p>
          </div>
        </div>
        <div className="flex items-center w-64 lg:w-1/3 lg:ml-32 lg:p-4">
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            whileInView={{
              x: 0,
              opacity: 1,
              transition: { duration: 1, delay: 1.2 },
            }}
            viewport={{ once: true }}
            className="neon-profile-frame h-80 w-80"
          >
            <div className="h-full w-full overflow-hidden rounded-full bg-neutral-900">
              <img
                src={profilePic}
                alt="Darshan Soni - Full Stack Developer"
                decoding="async"
                loading="lazy"
                className="h-full w-full scale-150 object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
