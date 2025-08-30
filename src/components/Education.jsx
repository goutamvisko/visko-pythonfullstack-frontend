import { motion, useScroll, useTransform } from "framer-motion";
import { BookOpen, FlaskConical } from "lucide-react";
import React, { useRef } from "react";

const timelineData = [
  {
    type: "education",
    year: "2018-2022",
    title: "Bachelor’s in Computer Science (Oriental Institute of Science & Technology,Bhopal, MP.)",
    description:
      "Focused on full-stack development, databases, and distributed systems. Built several capstone projects with Python ,Django & AI/Ml.",
  },
  {
    type: "research",
    year: "2023-2024",
    title: "Advanced Data Analytics",
    description:
      "Worked on scalable data pipelines with Spark & Pandas, delivering actionable insights from large datasets.",
  },
  {
    type: "research",
    year: "2021-2023",
    title: "Cloud-Native Architectures",
    description:
      "Explored AWS, Docker, and Kubernetes to design microservice-based systems for high availability.",
  },
  // {
  //   type: "education",
  //   year: "2016-2017",
  //   title: "12th From MP Board",
  //   description:
  //     "Completed my 12th from MP Board examinations in Physics, Chemistry, Mathematics, and English.",
  // },
  {
    type: "research",
    year: "2019-2020",
    title: "AI-Driven UX Personalization",
    description:
      "Developed recommendation models to enhance personalization in Python using TensorFlow & Scikit-learn.",
  },
  // {
  //   type: "education",
  //   year: "2014-2015",
  //   title: "10th From MP Board",
  //   description:
  //     "Completed my 10th from MP Board Bhopal.",
  // },
];

const TimelineItem = ({ item, index }) => {
  const itemRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "end center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0.3, 1], [0, 1]);

  return (
    <motion.div
      ref={itemRef}
      style={{ scale, opacity }}
      className={`flex w-full ${
        index % 2 === 0 ? "justify-start" : "justify-end"
      }`}
    >
      <motion.div
        whileHover={{
          y: -6,
          boxShadow: "0 0 35px rgba(168,85,247,0.6)",
          transition: { duration: 0.3 },
        }}
        className="w-full md:w-2/3 lg:w-1/2 p-6
                   bg-white/10 backdrop-blur-md
                   rounded-2xl border border-white/20
                   relative"
      >
        <div className="flex items-center gap-4 mb-3">
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 p-2 rounded-full">
            {item.type === "education" ? (
              <BookOpen className="w-6 h-6 text-white" />
            ) : (
              <FlaskConical className="w-6 h-6 text-white" />
            )}
          </span>
          <div className="flex-1">
            <p className="text-xs text-gray-400 mb-1">{item.year}</p>
            <h3 className="font-bold text-lg bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {item.title}
            </h3>
          </div>
        </div>
        <p className="text-sm text-gray-300">{item.description}</p>
      </motion.div>
    </motion.div>
  );
};

export default function Education({ id }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id={id}
      className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white py-20"
    >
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <p className="font-mono text-sm bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            [ My Journey ]
          </p>
          <h2
            className="text-4xl sm:text-4xl lg:text-5xl font-extrabold
                       bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 
                       text-transparent bg-clip-text"
          >
            Education & Research
          </h2>
        </motion.div>

        {/* Timeline */}
        <div ref={containerRef} className="relative">
          {/* Central Line */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1
                       bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400"
            style={{ height: lineHeight }}
          />

          {/* Items */}
          <div className="space-y-16 relative z-10">
            {timelineData.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
