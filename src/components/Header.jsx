import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Enable smooth scrolling
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  // Detect scroll for shrinking header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 
      bg-[#0a192f]/80 backdrop-blur-md border-b border-gray-700/30 transition-all duration-300
      ${scrolled ? "py-2 shadow-lg" : "py-4"}`}
    >
      <nav className="flex items-center justify-between px-10">
        {/* Logo */}
        <a href="#home" className="text-2xl font-bold text-[#64ffda] mr-6">
          Sk Sabbir Ali
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <li key={item} className="relative group">
              <a
                href={`#${item.toLowerCase()}`}
                className="text-lg font-medium text-gray-300 transition-all duration-300
                  bg-gradient-to-r from-[#64ffda] to-yellow-400 bg-[length:0%_2px] 
                  bg-left-bottom bg-no-repeat group-hover:bg-[length:100%_2px]"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden text-2xl text-[#64ffda] transition-transform duration-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0a192f]/95 backdrop-blur-md shadow-lg p-6 space-y-6 text-center rounded-b-2xl">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block text-lg font-medium text-gray-300 transition-all duration-300
              bg-gradient-to-r from-[#64ffda] to-yellow-400 bg-[length:0%_2px] 
              bg-left-bottom bg-no-repeat hover:bg-[length:100%_2px]"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
