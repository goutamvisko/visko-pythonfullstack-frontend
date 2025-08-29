import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import img from "../assets/img/shivanshu.jpeg";

// ✅ Reusable Counter Component
const StatCounter = ({ value, label }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  return (
    <div ref={ref} className="text-center">
      <h3 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
        {inView ? <CountUp end={value} duration={3} /> : "0"}+
      </h3>
      <p className="mt-2 text-sm sm:text-base text-gray-300">{label}</p>
    </div>
  );
};

export default function About({ id }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 120, damping: 10, delay: 0.5 },
    },
    floating: {
      y: ["-8px", "8px"],
      transition: {
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      },
    },
  };

  return (
    <section
      id={id}
      className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-hidden py-20 sm:py-28"
    >
      <motion.div
        className="max-w-7xl mx-auto px-6 lg:px-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* ✅ Image Section */}
          {/* 👤 Image Section with Clip Path */}
          <motion.div
            className="w-full max-w-2xl mx-auto lg:max-w-4xl"
            variants={imageVariants}
            animate="floating"
          >
            <motion.div
              className="relative w-full h-80 sm:h-96 lg:h-150 overflow-hidden shadow-2xl shadow-cyan-500/20"
              style={{
                clipPath: "polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)", // angled hexagon style
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src={img}
                alt="About Me"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </motion.div>
          </motion.div>

          {/* ✅ Text Section */}
          <div className="text-center lg:text-left">
            <motion.p
              className="font-mono text-sm sm:text-base mb-2 tracking-wide bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text"
              variants={itemVariants}
            >
              [ About Me ]
            </motion.p>

            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 leading-snug bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text"
              variants={itemVariants}
            >
              Crafting Full-Stack <br />{" "}
              <span className="text-white">Python Solutions</span>
            </motion.h2>

            <motion.p
              className="text-gray-300 text-base sm:text-lg leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
              variants={itemVariants}
            >
              I'm a Python Full-Stack Developer passionate about building
              dynamic web apps, robust APIs, and cloud-ready solutions. With
              expertise in Django, React, and scalable databases, I deliver
              impactful digital experiences. <br />
              <br />
              I specialize in designing AI-driven systems, microservices, and
              real-time applications that solve complex business challenges.
              Beyond coding, I focus on clean architecture, performance
              optimization, and seamless user experiences. <br />
              <br />
              My goal is to bridge innovation with usability, ensuring every
              solution is not only technically strong but also business-ready
              and user-centric.
            </motion.p>

            {/* ✅ Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-3 gap-8"
              variants={itemVariants}
            >
              <StatCounter value={4} label="Years Experience" />
              <StatCounter value={25} label="Projects Completed" />
              <StatCounter value={12} label="Happy Clients" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
