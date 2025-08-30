import React from "react";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const socialIcons = [
  {
    name: "GitHub",
    href: "https://github.com/",
    icon: <FaGithub className="text-2xl" />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shivan-kumar-734422380/",
    icon: <FaLinkedin className="text-2xl" />,
  },
  {
    name: "Twitter",
    href: "https://twitter.com/",
    icon: <FaTwitter className="text-2xl" />,
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative font-sans text-gray-100 py-15 px-6 md:px-12 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* 🔮 Animated Gradient Aurora Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Corner glowing blobs */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/40 via-purple-500/30 to-transparent blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-pink-500/40 via-indigo-500/30 to-transparent blur-3xl rounded-full" />
      </div>

      {/* 🌌 Footer Content */}
      <div className="relative z-10">
        <motion.div
          className="relative z-10 max-w-7xl mx-auto flex flex-col items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {/* 🔝 Top Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 w-full mb-12 border-b border-gray-700/50 pb-12">
            <motion.div
              className="text-center md:text-left max-w-2xl"
              variants={itemVariants}
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 drop-shadow-lg mb-4">
                Let's Build The Future, Together 🚀
              </h2>
              <p className="text-gray-300 text-lg sm:text-xl font-light leading-relaxed">
                Ready to transform your ideas into exceptional digital
                experiences? I’m excited to collaborate and craft something
                truly meaningful.
              </p>
            </motion.div>

            {/* 🎨 Social Icons */}
            <motion.div className="flex space-x-6" variants={itemVariants}>
              {socialIcons.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 flex items-center justify-center bg-white/10 border border-gray-600 rounded-full text-cyan-400 shadow-md backdrop-blur-xl transition-all duration-300 hover:bg-gradient-to-br hover:from-cyan-500/30 hover:via-purple-500/30 hover:to-pink-500 hover:text-white hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* 📜 Bottom Section */}
          <motion.div
            className="flex flex-col md:flex-row justify-between items-center w-full text-center md:text-left"
            variants={itemVariants}
          >
            <p className="text-gray-400 text-sm md:text-base font-mono order-2 md:order-1 mt-6 md:mt-0">
              &copy; {new Date().getFullYear()} Shivan.dev | Crafted with ❤️
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* 🔝 Scroll to Top Floating Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center 
        bg-cyan-500/70 border border-cyan-400 rounded-full text-white shadow-lg 
        backdrop-blur-md transition-all duration-300 hover:bg-cyan-500 
        hover:shadow-2xl group focus:outline-none focus:ring-2 focus:ring-cyan-400 
        focus:ring-opacity-75 z-50"
        aria-label="Scroll to top"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowUp
          size={22}
          className="transition-transform duration-300 group-hover:-translate-y-1"
        />
      </motion.button>
    </footer>
  );
}
