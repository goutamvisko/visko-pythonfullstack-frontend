import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import img from "../assets/img/shivanshu.jpeg";

import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiFlask,
  SiReact,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiDocker,
  SiGit,
  SiGithub,
  SiVercel,
  SiAwslambda,
} from "react-icons/si";
import "swiper/css";
import ShivanDev_cv from "../assets/img/ShivanDev_cv.pdf";
const techIcons = [
  { icon: <SiPython size={28} />, name: "Python" },
  { icon: <SiDjango size={28} />, name: "Django" },
  { icon: <SiFastapi size={28} />, name: "FastAPI" },
  { icon: <SiFlask size={28} />, name: "Flask" },
  { icon: <SiReact size={28} />, name: "React" },
  { icon: <SiHtml5 size={28} />, name: "HTML5" },
  { icon: <SiCss3 size={28} />, name: "CSS3" },
  { icon: <SiJavascript size={28} />, name: "JavaScript" },
  { icon: <SiTailwindcss size={28} />, name: "TailwindCSS" },
  { icon: <SiPostgresql size={28} />, name: "PostgreSQL" },
  { icon: <SiMongodb size={28} />, name: "MongoDB" },
  { icon: <SiMysql size={28} />, name: "MySQL" },
  { icon: <SiDocker size={28} />, name: "Docker" },
  { icon: <SiGit size={28} />, name: "Git" },
  { icon: <SiGithub size={28} />, name: "GitHub" },
  { icon: <SiVercel size={28} />, name: "Vercel" },
  { icon: <SiAwslambda size={28} />, name: "AWS" },
];

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };
  const imageVariants = {
    floating: {
      y: [0, -12, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
    },
  };

return (
  <section className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-hidden py-25 lg:py-32">
    {/* Background grid */}
    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

    <div className="w-full  mx-auto px-6 lg:px-40 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
      {/* Text Side */}
      <motion.div
        className="space-y-8 text-center lg:text-left"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl sm:text-4xl lg:text-7xl font-extrabold leading-tight font-montserrat bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text"
          variants={itemVariants}
        >
          Python Full-Stack Developer
        </motion.h1>

        <motion.p
          className="text-gray-300  text-base sm:text-lg  leading-lrelaxed"
          variants={itemVariants}
        >
          I build scalable, secure, and high-performance applications using 
          <span className="text-blue-400"> Python</span>, 
          <span className="text-green-400"> Django</span>, 
          <span className="text-yellow-400"> FastAPI</span>, and modern 
          frontend frameworks. <br />
          I specialize in designing robust REST APIs, integrating databases, 
          and implementing clean, maintainable architectures. <br />
          With hands-on cloud deployment and CI/CD pipelines,
          I deliver solutions that scale smoothly from startup MVPs to 
          enterprise systems.
          I integrate AI/ML models into applications to enable intelligent decision-making, 
          predictive analytics, natural language processing, and automation—helping businesses 
          unlock data-driven insights and smarter workflows.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center lg:justify-start gap-4"
          variants={itemVariants}
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition-transform"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:scale-105 transition-transform"
          >
            Contact Me
          </a>
          <a
            href={ShivanDev_cv}
            target="_blank"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-teal-500 hover:scale-105 transition-transform"
          >
            Download Resume
          </a>
        </motion.div>
      </motion.div>

      {/* Image Side */}
      <motion.div
        className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[720px] lg:h-[620px] mx-auto flex items-center justify-center"
        variants={imageVariants}
        animate="floating"
      >
        {/* Gradient Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 rounded-[40%] blur-3xl opacity-50"></div>

        {/* Profile Image with clip-path */}
        <motion.img
          src={img}
          alt="Profile"
          className="relative w-full h-full object-cover shadow-2xl border-4 border-gray-700"
          initial={{
            clipPath:
              "polygon(50% 0%, 90% 20%, 100% 60%, 70% 100%, 30% 100%, 0 60%, 10% 20%)",
          }}
          animate={{
            clipPath: "polygon(20% 0%, 100% 10%, 80% 100%, 0% 90%)",
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </div>

    {/* Skills Slider */}
    <div className="w-full max-w-4xl mx-auto px-6 mt-8">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={24}
        slidesPerView={2}
        breakpoints={{
          480: { slidesPerView: 3 },
          640: { slidesPerView: 4 },
          768: { slidesPerView: 5 },
          1024: { slidesPerView: 6 },
          1280: { slidesPerView: 8 },
        }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop
      >
        {techIcons.map((tech, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col items-center justify-center space-y-2 p-4 rounded-xl bg-gray-800 hover:bg-gray-700 transition-colors">
              <div className="text-3xl text-blue-400">{tech.icon}</div>
              <p className="text-xs sm:text-sm text-gray-300">{tech.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

};

export default Hero;
