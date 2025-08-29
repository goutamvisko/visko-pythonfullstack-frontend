import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";

// Contact Info Data
const contactInfo = [
  {
    icon: <Phone size={22} />,
    title: "Phone Number",
    detail: "+1-234-567-8901",
  },
  {
    icon: <Mail size={22} />,
    title: "Email Address",
    detail: "contact@shivanshu.dev",
  },
  {
    icon: <MapPin size={22} />,
    title: "Address",
    detail: "0811 Erdman Prairie, Joaville CA",
  },
];

const ContactInfoCard = ({ icon, title, detail }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
    }}
    className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 hover:border-cyan-400/60 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20"
  >
    <div className="text-cyan-400">{icon}</div>
    <div>
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-white font-semibold">{detail}</p>
    </div>
  </motion.div>
);

export default function Contact({ id }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 90 },
    },
  };

  return (
    <section
      id={id}
      className="relative text-white min-h-screen flex items-center py-20 overflow-hidden"
    >
      {/* 🔮 Animated Gradient Background */}
      <div className="absolute inset-0 -z-10">
        {/* Static corner glows */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/30 via-purple-500/20 to-transparent blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-pink-500/30 via-indigo-500/20 to-transparent blur-3xl rounded-full" />

        {/* Moving blobs */}
        <motion.div
          className="absolute w-[600px] h-[600px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full mix-blend-overlay blur-3xl opacity-30"
          animate={{ x: [0, 100, -120, 0], y: [0, -80, 100, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 rounded-full mix-blend-overlay blur-3xl opacity-30"
          animate={{ x: [0, -120, 120, 0], y: [0, 100, -100, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
        {/* Overlay for contrast */}
        <div className="absolute inset-0 bg-[#0f172a]/90 backdrop-blur-sm" />
      </div>

      {/* 🌟 Content */}
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {/* Header */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <p className="font-mono text-cyan-400 mb-3">[ Get in Touch ]</p>
          <h2 className="text-4xl sm:text-4xl lg:text-5xl font-extrabold leading-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 text-transparent bg-clip-text">
            Contact Me
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            I’d love to hear about your project, ideas, or just a friendly hello.  
            Let’s connect and create something impactful together ✨
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side */}
          <motion.div
            className="flex flex-col gap-6 justify-center"
            variants={{ visible: { transition: { staggerChildren: 0.25 } } }}
          >
            <motion.h3
              className="text-2xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent"
              variants={itemVariants}
            >
              Let’s Talk 🚀
            </motion.h3>
            <p className="text-gray-300 mb-4">
              Whether you have a question or want to start a collaboration, feel free to reach out.
              I usually reply within 24 hours 🌍
            </p>
            {contactInfo.map((info, index) => (
              <ContactInfoCard key={index} {...info} />
            ))}
          </motion.div>

          {/* Right Side Form */}
          <motion.div
            className="bg-white/10 backdrop-blur-2xl p-8 rounded-2xl border border-white/10 shadow-2xl"
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          >
            <form>
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                variants={itemVariants}
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-white/5 p-4 rounded-lg border border-white/10 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition-all duration-300"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-white/5 p-4 rounded-lg border border-white/10 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition-all duration-300"
                />
              </motion.div>
              <motion.input
                type="text"
                placeholder="Subject"
                className="w-full bg-white/5 p-4 mt-6 rounded-lg border border-white/10 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition-all duration-300"
                variants={itemVariants}
              />
              <motion.textarea
                placeholder="Your Message"
                rows="5"
                className="w-full bg-white/5 p-4 mt-6 rounded-lg border border-white/10 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition-all duration-300"
                variants={itemVariants}
              ></motion.textarea>
              <motion.button
                type="submit"
                className="mt-6 w-full inline-flex items-center justify-center text-white font-semibold px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-400 via-blue-500 to-pink-500 hover:opacity-90 transition-all duration-300 shadow-lg"
                variants={itemVariants}
              >
                <span className="flex items-center gap-2">
                  Send Message <Send size={18} />
                </span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
