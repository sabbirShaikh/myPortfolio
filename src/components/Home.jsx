import React, { useEffect, useRef } from "react";
import Typed from "typed.js";
import profileImg from "../assets/my-image1.png";
import {
  FaLinkedin,
  FaEnvelope,
  FaBriefcase,
  FaGithub,
} from "react-icons/fa";

export default function Home() {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        "MERN Stack Developer",
        "Full-Stack Engineer",
        "React Enthusiast",
      ],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1500,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <section className="bg-gray-900 text-white" id="home">
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Left Content */}
        <div>
          <p className="text-2xl md:text-3xl">I'm</p>
          <h1 className="text-5xl md:text-6xl font-extrabold mt-2">
            Sk Sabbir Ali
          </h1>

          {/* Typing Effect */}
          <h2 className="text-2xl md:text-3xl font-semibold text-yellow-400 mt-4">
            <span ref={typedRef}></span>
          </h2>

          <div className="w-28 h-1 bg-[#64ffda] my-6"></div>

          <p className="text-gray-300 text-lg md:text-xl max-w-md leading-relaxed">
            A passionate MERN Stack Developer who loves building responsive,
            modern, and user-friendly web applications. I specialize in React,
            Node.js, MongoDB, and Express, with a focus on clean UI and smooth
            user experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#contact"
              className="bg-[#64ffda] text-[#0a192f] px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-[#52e0c4] transition"
            >
              Hire Me
            </a>
            <a
              href="/Sk-Sabbir-Ali-resume.pdf"
              download
              className="border border-[#64ffda] text-[#64ffda] px-6 py-3 rounded-lg font-semibold hover:bg-[#64ffda] hover:text-[#0a192f] transition"
            >
              Download CV
            </a>
          </div>

          {/* Updated Social Links */}
          <div className="flex space-x-5 pt-10">
            <a
              href="https://www.naukri.com/mnjuser/profile?id=&altresid"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:text-white hover:bg-yellow-600 transition"
            >
              <FaBriefcase className="text-xl" />
            </a>
            <a
              href="https://www.linkedin.com/in/sk-sabbir-ali/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:text-white hover:bg-blue-600 transition"
            >
              <FaLinkedin className="text-xl" />
            </a>
            <a
              href="mailto:sksabbirali99@gmail.com"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:text-white hover:bg-red-500 transition"
            >
              <FaEnvelope className="text-xl" />
            </a>
            <a
              href="https://github.com/sabbirShaikh"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 transition"
            >
              <FaGithub className="text-xl" />
            </a>
          </div>
        </div>

        {/* Right Content (Profile Image) */}
        <div className="flex justify-center md:justify-end">
          <img
            src={profileImg}
            alt="Profile"
            className="w-72 h-72 md:w-110 md:h-110 object-cover rounded-full shadow-2xl border-4 border-white animate-float"
          />
        </div>
      </div>
    </section>
  );
}
