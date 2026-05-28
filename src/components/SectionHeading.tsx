import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animations";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
      className="text-center mb-12 md:mb-16"
    >
      <h2 className="section-title">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-primary-600 mx-auto mt-4 rounded-full" />
    </motion.div>
  );
}
