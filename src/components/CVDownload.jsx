import { motion } from "framer-motion";
import { FaFileDownload } from "react-icons/fa";

const CVDownload = () => {
  return (
    <motion.a
      href="/Resume.pdf"
      download="Darshan-Soni_Resume.pdf"
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 20px rgba(147, 51, 234, 0.5)",
      }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
      aria-label="Download Darshan Soni Resume (PDF)"
    >
      <FaFileDownload size={18} aria-hidden="true" />
      <span className="hidden sm:inline">Download CV</span>
      <span className="sm:hidden">CV</span>
    </motion.a>
  );
};

export default CVDownload;
