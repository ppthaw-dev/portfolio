import { FaJava, FaReact, FaHtml5, FaCss3Alt, FaUsers, FaLightbulb, FaComments, FaClock, FaBrain } from "react-icons/fa";
import { SiJavascript, SiTypescript, SiSpring, SiSpringboot, SiMysql } from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  SiJavascript,
  SiTypescript,
  SiSpring,
  SiSpringboot,
  SiMysql,
  FaUsers,
  FaLightbulb,
  FaComments,
  FaClock,
  FaBrain,
  SiServlet: SiSpring,
  SiSpringsecurity: SiSpringboot,
  SiWebsocket: TbBrandNextjs,
};

interface SkillIconProps {
  name: string;
  className?: string;
}

export default function SkillIcon({ name, className = "w-6 h-6" }: SkillIconProps) {
  const Icon = iconMap[name];
  if (!Icon) return null;
  return <Icon className={className} />;
}
