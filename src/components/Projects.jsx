import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const projects = [
  {
    title: "Real-time Person Detection (Mobile) – Hiteshi Infotech Pvt Ltd",
    description:
      "Implemented real-time person detection on mobile devices using YOLO_V3, YOLO_V5, and YOLO_V7. The project focused on achieving fast and accurate person detection optimized for mobile environments.",
    technologies: ["Python", "YOLOv3", "YOLOv5", "YOLOv7", "OpenCV"],
    liveDemo: "#",
    github: "#",
    image: "https://placehold.co/800x600/0f172a/38bdf8?text=Person+Detection",
  },
  {
    title: "Real-time Emotion Detection (Webcam) – Hiteshi Infotech Pvt Ltd",
    description:
      "Developed a CNN-based emotion detection system that works in real time using webcam input. The system analyzes facial expressions and detects human emotions, with a focus on mobile-based applications.",
    technologies: ["Python", "CNN", "OpenCV", "TensorFlow", "Keras"],
    liveDemo: "#",
    github: "#",
    image: "https://placehold.co/800x600/0f172a/facc15?text=Emotion+Detection",
  },
  {
    title: "Agentic Chatbot (Mistral & Gemini API) – Visko Group",
    description:
      "Architected a chatbot system using Retrieval-Augmented Generation (RAG) and Gemini-1.5 Pro for advanced prompt handling. The bot automates tasks like job auto-apply, profile updates, and candidate shortlisting.",
    technologies: ["Gemini API", "Mistral", "LangChain", "RAG"],
    liveDemo: "#",
    github: "#",
    image: "https://placehold.co/800x600/0f172a/34d399?text=Agentic+Chatbot",
  },
  {
    title: "AI Resume Generator – Visko Group",
    description:
      "Built an AI-driven resume generator that creates multiple resume formats (Formal, Chronological, Infographic, Non-traditional) dynamically. Integrated Gemini Pro 1.5 API to generate HTML/CSS templates with unique, tailored outputs.",
    technologies: ["Gemini Pro 1.5", "LangChain", "React", "TailwindCSS"],
    liveDemo: "#",
    github: "#",
    image: "https://placehold.co/800x600/0f172a/f472b6?text=Resume+Generator",
  },
  {
    title: "AI Career Growth & Job Description Generator – Visko Group",
    description:
      "Developed AI-powered modules for career growth prediction, bio/summary/intro/skill generation, and automated job description creation for employers. Ensured humanized, industry-ready outputs for recruitment workflows.",
    technologies: ["Gemini API", "LangChain", "Python", "FastAPI"],
    liveDemo: "#",
    github: "#",
    image: "https://placehold.co/800x600/0f172a/818cf8?text=Career+AI",
  },
  {
    title: "AI Mock Interview Avatar – Visko Group",
    description:
      "Designed an AI-powered avatar for mock interviews that simulates real interviewer conversations. The system generates response-based questioning, helping candidates practice interview skills effectively.",
    technologies: ["Gemini API", "TTS/STT", "WebRTC", "FastAPI", "React"],
    liveDemo: "#",
    github: "#",
    image: "https://placehold.co/800x600/0f172a/ef4444?text=Mock+Interview",
  },
  {
    title: "ATS Score Prediction System – Visko Group",
    description:
      "Architected a system to predict resume ATS scores and job description match percentage. Helps candidates optimize resumes and assists employers with ATS-filtered candidate matching.",
    technologies: ["Python", "Gemini API", "NLP", "Vector DB"],
    liveDemo: "#",
    github: "#",
    image: "https://placehold.co/800x600/0f172a/c084fc?text=ATS+Prediction",
  },
  {
    title: "Dance Academy Platform – Sitent Web & Graphics Design",
    description:
      "Built a web-based platform with Admin, Student, and Visitor modules to manage batches, courses, and enrolments. Included a responsive gallery for visitors.",
    technologies: ["Django", "Python", "HTML", "CSS", "JavaScript", "MySQL", "Bootstrap"],
    liveDemo: "#",
    github: "#",
    image: "https://placehold.co/800x600/0f172a/2563eb?text=Dance+Academy",
  },
  {
    title: "Notes Sharing System – Sitent Web & Graphics Design",
    description:
      "Developed a role-based access platform for uploading, sharing, and downloading notes with public/private controls and optimized query performance.",
    technologies: ["Django", "Python", "HTML", "CSS", "JavaScript", "MySQL", "Bootstrap"],
    liveDemo: "#",
    github: "#",
    image: "https://placehold.co/800x600/0f172a/9333ea?text=Notes+Sharing",
  },
];



export default function Projects({ id }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section
      id={id}
      className="relative text-white py-20 overflow-hidden bg-gray-950"
    >
       {/* Background Effect */}
      <div className="absolute inset-0">
        <div className="absolute w-72 h-72 bg-purple-600/30 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl bottom-10 right-5 animate-pulse"></div>
      </div>

      {/* Header */}
      <motion.div
        className="text-center mb-16 px-4"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <p className="font-mono text-sm mb-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          [ My Portfolio ]
        </p>
        <h2 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
          Featured Projects
        </h2>
      </motion.div>

      {/* Project Slider */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Swiper
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          className="w-full"
        >
          {projects.map((project) => (
            <SwiperSlide key={project.title}>
              <motion.div
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="overflow-hidden rounded-2xl shadow-lg"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto object-cover"
                  />
                </motion.div>

                {/* Content */}
                <motion.div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-pink-400/20 text-gray-200 text-xs border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <a
                      href={project.liveDemo}
                      className="inline-flex items-center gap-2 font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent hover:scale-105 transition-transform"
                    >
                      Live Demo <ArrowUpRight size={18} />
                    </a>
                    <a
                      href={project.github}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <FaGithub size={22} />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation */}
        <button
          ref={prevRef}
          className="absolute top-1/2 -left-4 sm:-left-8 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-white/10 border border-white/20 rounded-full text-white backdrop-blur-sm transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-400 hover:via-purple-400 hover:to-pink-400"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          ref={nextRef}
          className="absolute top-1/2 -right-4 sm:-right-8 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-white/10 border border-white/20 rounded-full text-white backdrop-blur-sm transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-400 hover:via-purple-400 hover:to-pink-400"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
