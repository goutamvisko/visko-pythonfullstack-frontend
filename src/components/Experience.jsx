import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPython,
  FaReact,
  FaAws,
  FaDocker,
  FaDatabase,
  FaCode,
} from "react-icons/fa";

const experienceData = [
  {
    icon: <FaPython />,
    company: "Visko Technologies",
    duration: "Sep 2024 – Present",
    role: "Sr. Python Developer",
    responsibilities: [
      "Built Flask APIs for chatbot communication & automation tasks.",
      "Developed RAG pipelines with Gemini + FAISS for accuracy.",
      "Implemented async workflows with Celery & Redis for scalability.",
      "Deployed containerized applications with Docker for production.",
    ],
    techStack: [
      "Python",
      "Flask",
      "Gemini API (1.5-pro)",
      "Mistral-7B",
      "LangChain",
      "FAISS",
      "PostgreSQL/MySQL",
      "Redis",
      "Celery",
      "Docker",
      "Git/GitHub",
    ],
  },
  {
    icon: <FaPython />,
    company: "Hiteshi Infotech",
    duration: "Nov 2023 – Sep 2024",
    role: "Team Lead",
    responsibilities: [
      "Built REST APIs for chatbot sessions & analytics using FastAPI.",
      "Integrated fine-tuned LLMs (Mistral/LLaMA) for real-time AI responses.",
      "Automated scraping pipelines for structured dataset creation.",
      "Deployed scalable systems with Docker & Kubernetes for high availability.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
      "Celery",
      "Git/GitHub",
    ],
  },
  {
    icon: <FaPython />,
    company: "Sitent Web",
    duration: "Jul 2019 – Aug 2023",
    role: "Backend Developer",
    responsibilities: [
      "Developed batch, course & teacher management modules.",
      "Built responsive UI with gallery & role-based authentication system.",
      "Implemented student registration & enrolment workflows.",
      "Optimized SQL queries for better system performance.",
    ],
    techStack: [
      "Django",
      "Python",
      "HTML",
      "CSS",
      "JavaScript",
      "SQLite/MySQL",
      "Bootstrap",
      "Git/GitHub",
    ],
  },

  {
    icon: <FaCode />,
    company: "Freelance Projects",
    duration: "2014 – 2016",
    role: "Junior Full-Stack Developer",
    responsibilities: [
      "Developed small business websites using Django templates & jQuery.",
      "Built REST APIs for mobile applications.",
      "Customized admin dashboards for clients with Django Admin.",
      "Gained hands-on experience in deployment & version control (Git).",
    ],
    techStack: ["Python", "Django", "jQuery", "HTML", "CSS", "Git"],
  },
];


export default function Experience({ id }) {
  const [selectedTab, setSelectedTab] = useState(experienceData[0]);

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const listVariants = {
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
    hidden: { opacity: 0 },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section
      id={id}
      className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white font-sans py-20"
    >
      {/* Background Effect */}
      <div className="absolute inset-0">
        <div className="absolute w-72 h-72 bg-purple-600/30 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl bottom-20 right-10 animate-pulse"></div>
      </div>

      <motion.div
        className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="font-mono text-sm sm:text-base mb-2 tracking-wide bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text"
            variants={itemVariants}
          >
            [ Career Journey ]
          </p>
          
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            My{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Python Full-Stack
            </span>{" "}
            Journey
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Company Tabs */}
          {/* Company Tabs */}
          <nav className="lg:w-1/4 w-full">
            <ul
              className="
      flex overflow-x-auto lg:overflow-visible 
      lg:flex-col justify-start gap-4 
      border-b lg:border-b-0 lg:border-r border-white/10 
      pb-4 lg:pb-0 lg:pr-6
       overflow-x-auto lg:overflow-visible
      scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent
    "
            >
              {experienceData.map((item) => (
                <li
                  key={item.company}
                  className={`flex-shrink-0 group relative cursor-pointer px-4 py-2 rounded-lg transition-all duration-300
          ${
            item.company === selectedTab.company
              ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-md"
              : "text-gray-400 hover:text-white hover:bg-white/10"
          }
        `}
                  onClick={() => setSelectedTab(item)}
                >
                  <div className="flex items-center gap-2 text-base sm:text-lg font-semibold whitespace-nowrap">
                    <span className="text-xl">{item.icon}</span>
                    {item.company}
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content */}
          <main className="lg:w-3/4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTab.company}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10 shadow-lg"
              >
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                  {selectedTab.role} @{" "}
                  <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {selectedTab.company}
                  </span>
                </h3>
                <p className="font-mono text-sm text-gray-400 mb-6">
                  {selectedTab.duration}
                </p>

                {/* Responsibilities */}
                <motion.ul
                  className="space-y-4 text-gray-300 leading-relaxed mb-8"
                  variants={listVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {selectedTab.responsibilities.map((item, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start text-base"
                      variants={itemVariants}
                    >
                      <span className="text-pink-400 mr-3 mt-1">▹</span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3">
                  {selectedTab.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium hover:bg-purple-500/20 transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </motion.div>
    </section>
  );
}
