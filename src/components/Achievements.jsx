import { ACHIEVEMENTS } from "../constants";
import { motion } from "framer-motion";

const Achievements = () => {
  return (
    <section id="achievements" className="border-b-2 border-neutral-500 pb-4">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative my-20 text-center"
      >
        <h2 className="text-4xl">Achievements</h2>
        <motion.span
          className="absolute left-[40%] -bottom-2 h-0.5 w-[20%] bg-neutral-900 dark:bg-white rounded"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 2, ease: "backIn" }}
          style={{ transformOrigin: "center" }}
          viewport={{ amount: 0.6, once: true }}
        />
      </motion.div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto px-4 pb-12">
        {ACHIEVEMENTS.map((achievement, index) => (
          <motion.article
            key={index}
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group flex flex-col bg-black text-white rounded-xl overflow-hidden border border-neutral-800 hover:border-purple-500/60 shadow-lg hover:shadow-purple-500/10 transition-all duration-300"
          >
            {/* 50% Image */}
            <div className="w-full h-56 sm:h-64 overflow-hidden bg-neutral-950">
              {achievement.image ? (
                <img
                  src={achievement.image}
                  alt={`${achievement.title} — Darshan Soni`}
                  width={640}
                  height={360}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.target.src =
                      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect fill='%23171717' width='128' height='128'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='12' fill='%23737373'%3ENo Image%3C/text%3E%3C/svg%3E";
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-neutral-950 text-neutral-500 text-sm">
                  No Image
                </div>
              )}
            </div>

            {/* 50% Content: Title, Date, Description */}
            <div className="flex-1 p-6 flex flex-col justify-between bg-black">
              <div>
                <h3 className="text-xl font-semibold text-white group-hover:text-purple-400 transition-colors mb-2">
                  {achievement.title}
                </h3>
                <p className="text-sm text-cyan-400 font-medium mb-3">
                  {achievement.date}
                </p>
                {achievement.description && (
                  <p className="text-sm text-neutral-400 leading-relaxed line-clamp-4">
                    {achievement.description}
                  </p>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
