import React from "react";
import { motion } from "framer-motion";
import {
  LayoutTemplate,
  Database,
  CloudCog,
  GaugeCircle,
  ShoppingCart,
  Bot,
} from "lucide-react";

const servicesData = [
  {
    icon: <LayoutTemplate size={42} />,
    title: "Web & App Development",
    description:
      "Building modern, scalable, and responsive web apps with Django, React, and Next.js.",
  },
  {
    icon: <Database size={42} />,
    title: "Database Management",
    description:
      "Designing secure, high-performance SQL & NoSQL databases for mission-critical apps.",
  },
  {
    icon: <CloudCog size={42} />,
    title: "API Development",
    description:
      "Creating robust REST & GraphQL APIs using Django REST Framework and FastAPI.",
  },
  {
    icon: <GaugeCircle size={42} />,
    title: "Performance Optimization",
    description:
      "Fine-tuning apps for blazing-fast speed, scalability, and efficient resource usage.",
  },
  {
    icon: <ShoppingCart size={42} />,
    title: "E-commerce Solutions",
    description:
      "Developing secure and seamless e-commerce platforms with payment integrations.",
  },
  {
    icon: <Bot size={42} />,
    title: "AI & Automation",
    description:
      "Integrating AI-powered chatbots, recommendations, and workflow automation tools.",
  },
];

export default function Services({ id }) {
  return (
    <section
      id={id}
      className="relative font-sans text-white py-24 px-6 overflow-hidden 
                 bg-gradient-to-br from-gray-900 via-black to-gray-900"
    >
      {/* 🌌 Animated Gradient Blobs Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-72 h-72 bg-pink-500/30 rounded-full blur-3xl top-20 left-10 animate-pulse" />
        <div className="absolute w-96 h-96 bg-purple-500/30 rounded-full blur-3xl bottom-20 right-20 animate-spin-slow" />
        <div className="absolute w-80 h-80 bg-blue-500/20 rounded-full blur-3xl bottom-40 left-40 animate-pulse-slow" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="font-mono tracking-widest uppercase mb-3 
                         bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 
                         text-transparent bg-clip-text text-lg">
            [ My Expertise ]
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            What I{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Do Best
            </span>
          </h2>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            Delivering Python-powered full-stack solutions with a focus on scalability, 
            security, and innovative design to accelerate your digital journey.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {servicesData.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="relative group p-8 rounded-3xl 
                         bg-white/5 backdrop-blur-xl border border-white/10 
                         shadow-lg hover:shadow-pink-500/40 
                         hover:-translate-y-2 transition-all duration-500"
            >
              {/* Icon */}
              <div
                className="w-16 h-16 flex items-center justify-center 
                           rounded-2xl mb-6
                           bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 
                           text-white group-hover:scale-110 transition-transform"
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-pink-300 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 leading-relaxed text-base">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-300 text-lg mb-6">
            Have a project in mind? Let’s bring it to reality 🚀
          </p>
          <a
            href="#contact"
            className="inline-block px-10 py-4 rounded-xl font-semibold
                       bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400
                       text-white shadow-lg hover:shadow-pink-500/40 
                       transition-all duration-300"
          >
            Let’s Talk →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// 🎨 Extra Animations (slow spin & pulse)
const styles = `
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow {
  animation: spin-slow 20s linear infinite;
}
.animate-pulse-slow {
  animation: pulse 6s ease-in-out infinite;
}
`;
document.head.insertAdjacentHTML("beforeend", `<style>${styles}</style>`);
