import React, { useRef } from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaGithub,
  FaGitAlt,
} from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiNpm, SiVite } from "react-icons/si";
import { BiLogoVisualStudio } from "react-icons/bi";
import { GrMysql } from "react-icons/gr";

export default function Skills() {
  const skills = [
    {
      name: "HTML",
      icon: <FaHtml5 className="text-5xl text-orange-500" />,
      glow: "hover:shadow-[0_0_25px_#f97316]",
    },
    {
      name: "CSS",
      icon: <FaCss3Alt className="text-5xl text-blue-500" />,
      glow: "hover:shadow-[0_0_25px_#3b82f6]",
    },
    {
      name: "JavaScript",
      icon: <FaJs className="text-5xl text-yellow-400" />,
      glow: "hover:shadow-[0_0_25px_#facc15]",
    },
    {
      name: "React",
      icon: <FaReact className="text-5xl text-cyan-400" />,
      glow: "hover:shadow-[0_0_25px_#06b6d4]",
    },
    {
      name: "Node.js",
      icon: <FaNodeJs className="text-5xl text-green-500" />,
      glow: "hover:shadow-[0_0_25px_#22c55e]",
    },
    {
      name: "MongoDB",
      icon: <SiMongodb className="text-5xl text-green-600" />,
      glow: "hover:shadow-[0_0_25px_#16a34a]",
    },
    {
      name: "SQL",
      icon: <GrMysql className="text-5xl text-indigo-400" />,
      glow: "hover:shadow-[0_0_25px_#6366f1]",
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss className="text-5xl text-sky-400" />,
      glow: "hover:shadow-[0_0_25px_#38bdf8]",
    },
    {
      name: "Bootstrap",
      icon: <FaBootstrap className="text-5xl text-purple-500" />,
      glow: "hover:shadow-[0_0_25px_#a855f7]",
    },
    {
      name: "npm",
      icon: <SiNpm className="text-5xl text-red-500" />,
      glow: "hover:shadow-[0_0_25px_#ef4444]",
    },
    {
      name: "Vite",
      icon: <SiVite className="text-5xl text-purple-400" />,
      glow: "hover:shadow-[0_0_25px_#a855f7]",
    },
    {
      name: "Git",
      icon: <FaGitAlt className="text-5xl text-orange-600" />,
      glow: "hover:shadow-[0_0_25px_#f97316]",
    },
    {
      name: "GitHub",
      icon: <FaGithub className="text-5xl text-gray-300" />,
      glow: "hover:shadow-[0_0_25px_#9ca3af]",
    },
    {
      name: "VS Code",
      icon: <BiLogoVisualStudio className="text-5xl text-blue-400" />,
      glow: "hover:shadow-[0_0_25px_#3b82f6]",
    },
  ];

  const handleMouseMove = (e, cardRef) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / 20).toFixed(2);
    const rotateY = ((centerX - x) / 20).toFixed(2);

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = (cardRef) => {
    const card = cardRef.current;
    card.style.transform = "rotateX(0) rotateY(0) scale(1)";
  };

  return (
    <section className="bg-gray-900 text-white py-24" id="skills">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12">Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
          {skills.map((skill, index) => {
            const cardRef = useRef(null);
            return (
              <div
                key={index}
                ref={cardRef}
                className={`bg-gray-800 rounded-xl p-8 shadow-xl transition duration-300 ${skill.glow}`}
                onMouseMove={(e) => handleMouseMove(e, cardRef)}
                onMouseLeave={() => handleMouseLeave(cardRef)}
                style={{
                  transformStyle: "preserve-3d",
                  transition: "transform 0.2s ease-out",
                }}
              >
                <div className="flex justify-center mb-4">{skill.icon}</div>
                <h3 className="text-xl font-semibold">{skill.name}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
