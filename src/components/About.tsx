import { motion } from "framer-motion";
import { FiUser, FiCalendar, FiHeart, FiCode, FiDatabase, FiZap } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import { fadeInLeft, fadeInRight, staggerContainer } from "../utils/animations";

const highlights = [
  {
    icon: <FiCode size={24} />,
    title: "Clean Code",
    description: "Committed to writing maintainable, well-structured, and clean code following best practices.",
  },
  {
    icon: <FiDatabase size={24} />,
    title: "Backend Focus",
    description: "Passionate about Java and building robust backend systems with scalable architecture.",
  },
  {
    icon: <FiZap size={24} />,
    title: "Continuous Growth",
    description: "Eager to learn new technologies and grow as a software engineer every day.",
  },
];

const personalDetails = [
  { icon: <FiUser size={16} />, label: "Gender", value: personalInfo.gender },
  { icon: <FiCalendar size={16} />, label: "Date of Birth", value: personalInfo.dateOfBirth },
  { icon: <FiHeart size={16} />, label: "Status", value: personalInfo.relationshipStatus },
];

export default function About() {
  return (
    <section id="about" className="bg-gray-50/50 dark:bg-gray-900/50">
      <div className="section-container">
        <SectionHeading
          title="About Me"
          subtitle="Get to know more about me, my passion, and what drives me as a developer."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={fadeInLeft} className="space-y-6">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base md:text-lg">
                I am a passionate and dedicated Junior Software Engineer with a strong
                enthusiasm for <span className="text-primary-600 dark:text-primary-400 font-semibold">Java</span> and
                backend development. My journey in software engineering has been driven by
                a deep curiosity for building scalable applications that solve real-world problems.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base md:text-lg">
                With a solid foundation in Object-Oriented Programming and experience in
                frameworks like <span className="text-primary-600 dark:text-primary-400 font-semibold">Spring Boot</span>, I strive
                to write clean, maintainable code that follows industry best practices. I am
                eager to continue growing as a software engineer and contribute to meaningful projects.
              </p>

              <div className="grid gap-4 mt-8">
                {personalDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-center gap-3 text-gray-600 dark:text-gray-400"
                  >
                    <span className="p-2 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
                      {detail.icon}
                    </span>
                    <span className="font-medium min-w-[120px]">{detail.label}:</span>
                    <span>{detail.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-6"
          >
            {highlights.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeInRight}
                className="card p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="p-3 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex-shrink-0">
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
