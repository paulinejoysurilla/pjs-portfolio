import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiWordpress,
  SiQuasar,
  SiTailwindcss,
  SiReact,
  SiPhp,
  SiLaravel,
  SiMysql,
  SiPostgresql,
  SiGithub,
  SiDocker,
  SiPostman,
  SiTestinglibrary,
} from "react-icons/si";
import { FaGitAlt, FaVuejs} from "react-icons/fa"; // Git icon
import GlassIcons from "@/blocks/GlassIcons/GlassIcons.jsx";
import { TextSearch } from "lucide-react";

const skills = [
  // Frontend #7F6CE0
  { label: "HTML", level: 95, category: "frontend", icon: <SiHtml5 />, color: "white" },
  { label: "CSS", level: 95, category: "frontend", icon: <SiCss3 />, color: "white" },
  { label: "JavaScript", level: 90, category: "frontend", icon: <SiJavascript />, color: "white" },
  { label: "WordPress", level: 85, category: "frontend", icon: <SiWordpress />, color: "white" },
  { label: "Quasar", level: 85, category: "frontend", icon: <SiQuasar />, color: "white" },
  { label: "Tailwind CSS", level: 85, category: "frontend", icon: <SiTailwindcss />, color: "white" },
  { label: "Vue.js", level: 85, category: "frontend", icon: <FaVuejs />, color: "white" },
  { label: "React", level: 40, category: "frontend", icon: <SiReact />, color: "white" },

  // Backend
  { label: "PHP", level: 90, category: "backend", icon: <SiPhp />, color: "white" },
  { label: "Laravel", level: 85, category: "backend", icon: <SiLaravel />, color: "white" },
  { label: "MySQL", level: 70, category: "backend", icon: <SiMysql />, color: "white" },
  { label: "PostgreSQL", level: 65, category: "backend", icon: <SiPostgresql />, color: "white" },

  // Tools
  { label: "Git/GitHub", level: 85, category: "tools", icon: <FaGitAlt />, color: "white" },
  { label: "Docker", level: 60, category: "tools", icon: <SiDocker />, color: "white" },
  { label: "Postman", level: 60, category: "tools", icon: <SiPostman />, color: "white" },

  // Testing
  { label: "QA Testing", level: 40, category: "testing", icon: <TextSearch />, color: "white" },
];

const categories = ["all", "frontend", "backend", "tools", "testing"];

export const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredSkills = skills.filter(
        (skill) => activeCategory === "all" || skill.category === activeCategory
    );

    return (
        <section id="skills" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    My <span className="text-primary"> Skills</span>
                </h2>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category, key) => (
                        <button 
                            key={key} 
                            onClick={() => setActiveCategory(category)}
                            className={cn(
                                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                                activeCategory === category ? "bg-primary text-primary-foreground" : "bg-secondary/70 text-foreground hover:bg-secondary"
                            )}
                            >
                                {category}
                            </button>
                    ))}
                </div>

                <div className="flex w-full">
                    <GlassIcons items={filteredSkills} className="custom-class"/>
                </div>
            </div>
        </section>
    );
}