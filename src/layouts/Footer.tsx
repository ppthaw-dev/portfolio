import { FiHeart } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400 text-sm">
            <span>&copy; {new Date().getFullYear()} {personalInfo.name}.</span>
            <span>Made with</span>
            <FiHeart className="text-red-500 inline" size={14} />
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#hero"
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              Back to Top
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              {personalInfo.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
