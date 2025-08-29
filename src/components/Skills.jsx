import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiVuedotjs, SiTailwindcss,
  SiNodedotjs, SiPython, SiDjango, SiLaravel, SiGraphql,
  SiMongodb, SiMysql, SiPostgresql, SiFirebase,
  SiDocker, SiGit, SiKubernetes, SiJenkins,
  SiGithubactions, SiGitlab, SiTerraform, SiAnsible,
  SiGooglecloud, SiLinux, SiPrometheus, SiGrafana, SiNginx
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { Code, Server, Database, Settings } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Code className="w-7 h-7" />,
    skills: [
      { icon: <SiReact size={48} />, name: "React" },
      { icon: <SiNextdotjs size={48} />, name: "Next.js" },
      { icon: <SiVuedotjs size={48} />, name: "Vue.js" },
      { icon: <SiTailwindcss size={48} />, name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    icon: <Server className="w-7 h-7" />,
    skills: [
      { icon: <SiNodedotjs size={48} />, name: "Node.js" },
      { icon: <SiPython size={48} />, name: "Python" },
      { icon: <SiDjango size={48} />, name: "Django" },
      { icon: <SiLaravel size={48} />, name: "Laravel" },
      { icon: <SiGraphql size={48} />, name: "GraphQL" },
    ],
  },
  {
    title: "Databases",
    icon: <Database className="w-7 h-7" />,
    skills: [
      { icon: <SiMongodb size={48} />, name: "MongoDB" },
      { icon: <SiMysql size={48} />, name: "MySQL" },
      { icon: <SiPostgresql size={48} />, name: "PostgreSQL" },
      { icon: <SiFirebase size={48} />, name: "Firebase" },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: <Settings className="w-7 h-7" />,
    skills: [
      { icon: <SiDocker size={48} />, name: "Docker" },
      { icon: <FaAws size={48} />, name: "AWS" },
      { icon: <SiGit size={48} />, name: "Git" },
      { icon: <SiKubernetes size={48} />, name: "Kubernetes" },
      { icon: <SiJenkins size={48} />, name: "Jenkins" },
      { icon: <SiGithubactions size={48} />, name: "GitHub Actions" },
      { icon: <SiGitlab size={48} />, name: "GitLab CI/CD" },
      { icon: <SiTerraform size={48} />, name: "Terraform" },
      { icon: <SiAnsible size={48} />, name: "Ansible" },
      { icon: <SiGooglecloud size={48} />, name: "GCP" },
      { icon: <SiLinux size={48} />, name: "Linux" },
      { icon: <SiPrometheus size={48} />, name: "Prometheus" },
      { icon: <SiGrafana size={48} />, name: "Grafana" },
      { icon: <SiNginx size={48} />, name: "NGINX" },
    ],
  },
];

export default function Skills({id}) {
  return (
    <section className="relative min-h-screen py-20 px-4 md:px-8 bg-gradient-to-br from-[#0a0a0f] via-[#0e0e1a] to-[#0a0a0f] text-gray-100 overflow-hidden" id={id}>
     
       {/* Aurora / Gradient Blobs */}
      <motion.div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 opacity-30 blur-3xl"
        animate={{ y: [0, 30, 0], x: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 12 }}
      />
      <motion.div
        className="absolute bottom-0 -right-32 w-96 h-96 rounded-full bg-gradient-to-r from-blue-600 to-purple-500 opacity-30 blur-3xl"
        animate={{ y: [0, -20, 0], x: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 10 }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-lg">
            My Technical Arsenal ⚡
          </h2>
          <p className="mt-6 text-gray-300 text-lg sm:text-xl max-w-3xl mx-auto font-light">
            Cutting-edge technologies & tools I master to craft{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-sky-400 font-semibold">
              modern, scalable, and high-performance
            </span>{" "}
            applications.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="bg-gray-900/40 backdrop-blur-xl rounded-3xl p-8 border border-gray-700 hover:border-purple-500/60 transition-all duration-500 shadow-[0_0_25px_rgba(168,85,247,0.3)] hover:shadow-[0_0_35px_rgba(236,72,153,0.5)] transform hover:-translate-y-2"
            >
              {/* Category Title */}
              <h3 className="flex items-center gap-4 text-2xl sm:text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                {category.icon}
                {category.title}
              </h3>

              {/* Swiper */}
              <Swiper
                slidesPerView={2}
                spaceBetween={20}
                navigation={{
                  nextEl: `.swiper-button-next-${idx}`,
                  prevEl: `.swiper-button-prev-${idx}`,
                }}
                pagination={{ clickable: true, el: `.swiper-pagination-${idx}` }}
                breakpoints={{
                  640: { slidesPerView: 3 },
                  768: { slidesPerView: 4 },
                  1024: { slidesPerView: 4 },
                }}
                modules={[Pagination, Navigation]}
                className="mySwiper"
              >
                {category.skills.map((skill, i) => (
                  <SwiperSlide key={i}>
                    <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-gray-800/40 border border-gray-700 hover:border-pink-500/60 hover:bg-gray-800/60 transition-all duration-500 shadow-lg cursor-pointer transform hover:-translate-y-2 group">
                      <div className="mb-3 text-purple-400 group-hover:text-pink-400 transition-colors duration-500">
                        {skill.icon}
                      </div>
                      <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-500">
                        {skill.name}
                      </p>
                    </div>
                  </SwiperSlide>
                ))}
                {/* Swiper Controls */}
                <div className="swiper-pagination-container">
                  <div
                    className={`swiper-pagination swiper-pagination-${idx} !relative !bottom-auto !mt-8`}
                  ></div>
                  <div className="swiper-navigation-buttons flex justify-between mt-4 px-4">
                    <div
                      className={`swiper-button-prev swiper-button-prev-${idx} !static !w-10 !h-10 !text-purple-400 hover:!text-pink-400 after:!text-2xl`}
                    ></div>
                    <div
                      className={`swiper-button-next swiper-button-next-${idx} !static !w-10 !h-10 !text-purple-400 hover:!text-pink-400 after:!text-2xl`}
                    ></div>
                  </div>
                </div>
              </Swiper>
            </div>
          ))}
        </div>
      </div>

      {/* Extra Animations */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 40px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 8s infinite cubic-bezier(0.68, -0.55, 0.27, 1.55);
        }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .swiper-button-next, .swiper-button-prev {
          color: #c084fc !important; /* purple-400 */
        }
        .swiper-pagination-bullet-active {
          background: #ec4899 !important; /* pink-500 */
        }
      `}</style>
    </section>
  );
}
