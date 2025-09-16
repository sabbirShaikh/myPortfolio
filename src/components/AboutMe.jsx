import React, { useEffect, useRef } from "react";
import courseImg from "../assets/course-img.png";

export default function AboutMe() {
  const courses = [
    { title: "Master of Computer Applications (MCA)", year: "2024" },
    { title: "B.Sc in Mathematics", year: "2022" },
    { title: "Intermediate (Science)", year: "2019" },
    { title: "Matriculation (High School)", year: "2017" },
  ];

  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.2 }
    );

    refs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-gray-900 text-white" id="about">
      <div className="max-w-7xl mx-auto px-6 py-5">
        {/* About Me Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 mb-16">
          {/* Left: Text */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
              About Me
            </h2>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-4">
              Hi! I'm Sabbir Ali, a passionate MERN Stack Developer who loves
              building responsive, modern, and user-friendly web applications.
            </p>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
              I specialize in React, Node.js, MongoDB, and Express. My focus is
              on creating clean UI designs, smooth interactions, and scalable
              full-stack solutions.
            </p>
            <ul className="mt-4 space-y-2 text-[#64ffda] font-semibold">
              <li>💻 Web Development (React, Node.js, Express)</li>
              <li>🗄️ Database Management (MongoDB, SQL)</li>
              <li>🎨 UI/UX Design Basics (Tailwind, Figma)</li>
            </ul>
          </div>

          {/* Right: Illustration */}
          <div className="flex justify-center md:justify-end">
            <div className="w-80 h-80 md:w-[28rem] md:h-[28rem] flex items-center justify-center overflow-hidden">
              <img
                src={courseImg}
                alt="Developer Illustration"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Courses / Education Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute hidden md:block left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 
            bg-gradient-to-b from-[#64ffda] via-yellow-400 to-pink-500 rounded-full"
          ></div>

          <div
            className="absolute md:hidden left-4 top-0 bottom-0 w-1 
            bg-gradient-to-b from-[#64ffda] via-yellow-400 to-pink-500 rounded-full"
          ></div>

          {courses.map((course, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={index}
                ref={(el) => (refs.current[index] = el)}
                className="flex flex-col md:flex-row items-center justify-between transition-all duration-700 transform opacity-0 translate-y-8 mb-12"
              >
                {/* Left side card (desktop only for even items) */}
                <div
                  className={`md:w-1/2 ${
                    isLeft
                      ? "flex justify-end md:pr-8"
                      : "flex justify-start md:pl-8"
                  } w-full`}
                >
                  {isLeft && (
                    <div className="bg-gray-800 text-white p-6 rounded-xl shadow-2xl md:max-w-md hover:scale-105 transition-transform duration-300">
                      <span className="text-[#64ffda] font-semibold">
                        {course.year}
                      </span>
                      <h3 className="text-2xl font-bold mt-1">
                        {course.title}
                      </h3>
                      <p className="text-gray-300 mt-2">
                        {course.title ===
                          "Master of Computer Applications (MCA)" &&
                          "Specialized in full-stack development, including MERN stack projects and research work."}
                        {course.title === "B.Sc in Computer Science" &&
                          "Focused on programming, algorithms, and software engineering fundamentals."}
                        {course.title === "B.Sc in Mathematics (Honours)" &&
                          "Developed strong analytical, problem-solving, and logical reasoning skills with a focus on advanced mathematics concepts."}
                        {course.title === "Matriculation (High School)" &&
                          "Completed high school with emphasis on science and mathematics."}
                      </p>
                    </div>
                  )}
                </div>

                {/* Timeline Dot */}
                <div className="flex-shrink-0 z-10 flex justify-center my-4 md:my-0">
                  <div className="bg-[#64ffda] w-6 h-6 rounded-full border-4 border-gray-900 shadow-lg"></div>
                </div>

                {/* Right side card (desktop only for odd items) */}
                <div
                  className={`md:w-1/2 ${
                    !isLeft
                      ? "flex justify-start md:pl-8"
                      : "flex justify-end md:pr-8"
                  } w-full`}
                >
                  {!isLeft && (
                    <div className="bg-gray-800 text-white p-6 rounded-xl shadow-2xl md:max-w-md hover:scale-105 transition-transform duration-300">
                      <span className="text-[#64ffda] font-semibold">
                        {course.year}
                      </span>
                      <h3 className="text-2xl font-bold mt-1">
                        {course.title}
                      </h3>
                      <p className="text-gray-300 mt-2">
                        {course.title ===
                          "Master of Computer Applications (MCA)" &&
                          "Specialized in full-stack development, including MERN stack projects and research work."}
                        {course.title === "B.Sc in Computer Science" &&
                          "Focused on programming, algorithms, and software engineering fundamentals."}
                        {course.title === "Intermediate (Science)" &&
                          "Completed intermediate studies with emphasis on Physics, Chemistry, and Mathematics."}
                        {course.title === "Matriculation (High School)" &&
                          "Completed high school with emphasis on science and mathematics."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
