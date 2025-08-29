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
    company: "TechNova Solutions",
    duration: "2022 – Present",
    role: "Senior Python Full-Stack Developer",
    responsibilities: [
      "Built scalable REST & GraphQL APIs with Django Rest Framework and FastAPI.",
      "Developed real-time dashboards using React, WebSockets, and Tailwind CSS.",
      "Implemented CI/CD pipelines with Docker, GitHub Actions, and AWS ECS.",
      "Optimized SQL/NoSQL queries reducing response times by 40%.",
    ],
    techStack: [
      "Python",
      "Django",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
  },
  {
    icon: <FaReact />,
    company: "InnoSoft Pvt. Ltd.",
    duration: "2020 – 2022",
    role: "Full-Stack Developer",
    responsibilities: [
      "Created responsive front-end apps with React and integrated Django APIs.",
      "Designed authentication & authorization with JWT and OAuth2.",
      "Worked on microservices architecture with Docker & Kubernetes.",
      "Collaborated with designers to deliver pixel-perfect UIs.",
    ],
    techStack: [
      "React",
      "Django Rest Framework",
      "Tailwind",
      "JWT",
      "Kubernetes",
    ],
  },
  {
    icon: <FaAws />,
    company: "CloudEdge Systems",
    duration: "2018 – 2020",
    role: "Back-End Developer",
    responsibilities: [
      "Developed high-performance APIs with Flask and Django.",
      "Integrated AWS services (S3, Lambda, RDS) for cloud-native applications.",
      "Implemented Redis caching and Celery task queues for async jobs.",
      "Maintained 99.9% uptime for mission-critical apps.",
    ],
    techStack: ["Flask", "Django", "AWS", "Redis", "Celery", "RDS"],
  },
  {
    icon: <FaDatabase />,
    company: "DataCore Analytics",
    duration: "2016 – 2018",
    role: "Python Developer",
    responsibilities: [
      "Developed ETL pipelines for big data processing with Pandas & SQLAlchemy.",
      "Automated reports generation using Python scripts & Jupyter Notebooks.",
      "Optimized database queries for PostgreSQL and MongoDB.",
      "Built internal dashboards with Flask & Bootstrap.",
    ],
    techStack: [
      "Python",
      "Pandas",
      "SQLAlchemy",
      "PostgreSQL",
      "MongoDB",
      "Flask",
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
