import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";
import { FaLanguage } from "react-icons/fa";
import { education, languages } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import { fadeInUp, fadeInLeft, staggerContainer } from "../utils/animations";

export default function Education() {
  return (
    <section id="education">
      <div className="section-container">
        <SectionHeading
          title="Education & Languages"
          subtitle="My academic background and language proficiencies."
        />

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h3
              variants={fadeInUp}
              className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2"
            >
              <FiBookOpen className="text-primary-500" size={22} />
              Education
            </motion.h3>

            {education.map((edu) => (
              <motion.div
                key={edu.institution}
                variants={fadeInLeft}
                className="card p-6 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 to-primary-600" />
                <div className="pl-4">
                  <span className="inline-block px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full text-xs font-medium mb-3">
                    {edu.period}
                  </span>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {edu.institution}
                  </h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                    {edu.degree}
                  </p>
                  {edu.description && (
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h3
              variants={fadeInUp}
              className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2"
            >
              <FaLanguage className="text-primary-500" size={22} />
              Languages
            </motion.h3>

            <div className="space-y-4">
              {languages.map((lang) => (
                <motion.div
                  key={lang.name}
                  variants={fadeInUp}
                  className="card p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {lang.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {lang.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {lang.proficiency}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
