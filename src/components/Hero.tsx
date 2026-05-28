import { motion } from "framer-motion";
import { FiDownload, FiMail, FiArrowRight } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo, typingTexts } from "../data/portfolio";
import { useTypingEffect } from "../hooks/useTypingEffect";
import { fadeInUp, fadeInRight, staggerContainer } from "../utils/animations";

export default function Hero() {
  const displayText = useTypingEffect(typingTexts);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-primary-950/20" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary-200/30 dark:bg-primary-800/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-100/40 dark:bg-primary-900/10 rounded-full blur-3xl" />

      <div className="section-container relative z-10 w-full pt-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="flex-1 text-center lg:text-left"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
                Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.div
              variants={fadeInUp}
              className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-6 h-10"
            >
              <span className="typing-cursor">{displayText}</span>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-gray-600 dark:text-gray-400 text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
            >
              <a href="#contact" className="btn-primary">
                <FiMail size={18} />
                Contact Me
              </a>
              <a href="#projects" className="btn-outline">
                View Projects
                <FiArrowRight size={18} />
              </a>
              <a
                href="/cv.pdf"
                download
                className="btn-outline"
              >
                <FiDownload size={18} />
                Download CV
              </a>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex gap-4 justify-center lg:justify-start"
            >
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-all"
              >
                <FaGithub size={22} />
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-all"
              >
                <FaLinkedin size={22} />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeInRight}
            initial="initial"
            animate="animate"
            className="flex-shrink-0"
          >
            <div className="relative">
              <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 p-1 shadow-2xl shadow-primary-500/25">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary-50 to-white dark:from-gray-800 dark:to-gray-900 flex items-center justify-center overflow-hidden">
                  <span className="text-6xl md:text-7xl lg:text-8xl font-bold gradient-text">
                    YM
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl rotate-12 opacity-20" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-primary-300 to-primary-500 rounded-full opacity-20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
