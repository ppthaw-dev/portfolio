import { motion } from "framer-motion";
import { skills } from "../data/portfolio";
import type { SkillCategory } from "../types";
import SectionHeading from "./SectionHeading";
import SkillIcon from "./SkillIcon";
import { fadeInUp, staggerContainer } from "../utils/animations";

const categories: { key: SkillCategory; label: string }[] = [
  { key: "programming", label: "Programming" },
  { key: "framework", label: "Frameworks & Technologies" },
  { key: "database", label: "Database" },
  { key: "soft", label: "Soft Skills" },
];

const categoryColors: Record<SkillCategory, string> = {
  programming: "from-blue-500 to-blue-600",
  framework: "from-purple-500 to-purple-600",
  database: "from-emerald-500 to-emerald-600",
  soft: "from-amber-500 to-amber-600",
};

const categoryBg: Record<SkillCategory, string> = {
  programming: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
  framework: "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
  database: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400",
  soft: "bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400",
};

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-container">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="Technologies, tools, and skills I work with on a daily basis."
        />

        <div className="space-y-12">
          {categories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category.key);
            if (categorySkills.length === 0) return null;

            return (
              <motion.div
                key={category.key}
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: "-50px" }}
              >
                <motion.h3
                  variants={fadeInUp}
                  className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2"
                >
                  <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${categoryColors[category.key]}`} />
                  {category.label}
                </motion.h3>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {categorySkills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      variants={fadeInUp}
                      whileHover={{ y: -5, scale: 1.03 }}
                      className="card p-4 text-center group cursor-default"
                    >
                      <div
                        className={`inline-flex p-3 rounded-xl mb-3 ${categoryBg[category.key]} group-hover:scale-110 transition-transform duration-300`}
                      >
                        <SkillIcon name={skill.icon} className="w-6 h-6" />
                      </div>
                      <h4 className="font-medium text-gray-800 dark:text-gray-200 text-sm mb-2">
                        {skill.name}
                      </h4>
                      <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                          className={`h-full rounded-full bg-gradient-to-r ${categoryColors[category.key]}`}
                        />
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 inline-block">
                        {skill.level}%
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
