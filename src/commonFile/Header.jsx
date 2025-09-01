import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { FaCode } from "react-icons/fa";
import img from "../assets/img/shivanshu.jpeg";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  const navLinks = [
    { name: "Resume", href: "#portfolio" },
    { name: "AboutMe", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
    exit: { opacity: 0, y: -20 },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3 font-sans"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="w-full mx-auto px-5 lg:px-35">
        {/* Navbar Container */}
        <div className="relative flex items-center justify-between 
          bg-gradient-to-r from-[#0f172a]/90 via-[#1e293b]/90 to-[#0f172a]/90
          backdrop-blur-md text-gray-200 rounded-2xl px-5 py-3 
          border border-white/10 shadow-lg shadow-indigo-500/20">
          
          {/* Left: Logo */}
          <div className="flex items-center gap-3">
            <a href="#home" onClick={() => setActiveLink("Home")}>
              <img
                src={img}
                alt="Avatar"
                className="w-11 h-11 rounded-full object-cover border-2 border-teal-400/40"
              />
            </a>

            <div className="flex items-center gap-2">
              <FaCode className="text-teal-400 text-xl" />
              <span className="text-1xl md:text-2xl  font-bold bg-gradient-to-r from-teal-400 to-blue-500 text-transparent bg-clip-text">
                Shivanshu Dwivedi.dev
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveLink(link.name)}
                className={`relative px-3 py-1 text-sm transition-colors duration-300 
                  ${activeLink === link.name ? "text-teal-400" : "text-gray-300 hover:text-white"}`}
              >
                {activeLink === link.name && (
                  <motion.span
                    className="absolute left-0 top-1/2 -translate-y-1/2 text-teal-400"
                    layoutId="active-pill"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    ●&nbsp;
                  </motion.span>
                )}
                <span className="pl-3">{`</${link.name}>`}</span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3 bg-white/5 rounded-full focus:outline-none border border-white/10"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="md:hidden mt-3 bg-gradient-to-br from-[#0f172a]/95 via-[#1e293b]/95 to-[#0f172a]/95
              backdrop-blur-lg rounded-2xl p-4 border border-white/10 shadow-lg shadow-indigo-500/20"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <nav className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      setActiveLink(link.name);
                      setIsMenuOpen(false);
                    }}
                    className={`px-4 py-2 rounded-lg text-center transition 
                      ${activeLink === link.name
                        ? "bg-white/10 text-teal-400 font-semibold"
                        : "text-gray-300 hover:text-white"}`}
                    variants={linkVariants}
                  >
                    {`</${link.name}>`}
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
