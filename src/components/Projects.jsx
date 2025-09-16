import React from "react";
import onlineShoppingImg from "../assets/react.svg"; // save actual screenshot
import mernEcommerceImg from "../assets/react.svg"; // save actual screenshot
import socialMediaImg from "../assets/react.svg"; // save actual screenshot
import taskManagerImg from "../assets/react.svg"; // save actual screenshot

export default function Projects() {
  const projects = [
    {
      name: "Online Shopping App",
      description:
        "A full-stack online shopping platform with product listing, cart, and user authentication.",
      tech: ["React", "Node.js", "Express", "MongoDB", "TailwindCSS"],
      github: "https://github.com/yourusername/online-shopping",
      live: "https://online-shopping-demo.netlify.app",
      image: onlineShoppingImg,
    },
    {
      name: "MERN E-Commerce Template",
      description:
        "A ready-to-use MERN stack e-commerce template with admin dashboard, product management, and payment integration.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Bootstrap"],
      github: "https://github.com/yourusername/mern-ecommerce-template",
      live: "https://mern-ecommerce-template.netlify.app",
      image: mernEcommerceImg,
    },
    {
      name: "Social Media Platform",
      description:
        "A social networking site allowing users to create profiles, post updates, and interact with others in real-time.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
      github: "https://github.com/yourusername/social-media-app",
      live: "https://social-media-demo.netlify.app",
      image: socialMediaImg,
    },
    {
      name: "Task Management App",
      description:
        "A productivity application enabling users to create, update, and manage tasks efficiently.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Material-UI"],
      github: "https://github.com/yourusername/task-manager-app",
      live: "https://task-manager-demo.netlify.app",
      image: taskManagerImg,
    },
  ];

  const techColors = {
    React: "bg-blue-500/30 text-blue-400",
    "Node.js": "bg-green-500/30 text-green-400",
    Express: "bg-gray-500/30 text-gray-300",
    MongoDB: "bg-green-700/30 text-green-200",
    TailwindCSS: "bg-teal-500/30 text-teal-300",
    Bootstrap: "bg-purple-500/30 text-purple-300",
    "Material-UI": "bg-indigo-500/30 text-indigo-300",
    "Socket.io": "bg-orange-500/30 text-orange-300",
  };

  return (
    <section className="bg-[#0a192f] text-white py-24" id="projects">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12">Projects</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="bg-gray-800 rounded-xl overflow-hidden shadow-xl transform transition duration-500 hover:scale-105 hover:shadow-2xl"
            >
              <div className="relative group">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-56 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-center items-center text-center p-4">
                  <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
                  <div className="flex flex-wrap justify-center gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          techColors[tech] || "bg-gray-500/30 text-gray-300"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 text-left">
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#64ffda] text-[#0a192f] font-semibold rounded-md hover:bg-[#52e0c4] transition"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-gray-700 text-white font-semibold rounded-md hover:bg-gray-600 transition"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
