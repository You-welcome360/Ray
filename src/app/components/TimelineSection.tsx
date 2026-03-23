import { motion } from "motion/react";
import { Briefcase, GraduationCap, Award, Rocket } from "lucide-react";
import { useState } from "react";

const timeline = [
  {
    id: 1,
    year: "2024",
    title: "Senior Full Stack Developer",
    company: "RayTech Solutions",
    description: "Leading development of enterprise SaaS platforms serving a number of users. Architected microservices infrastructure reducing deployment time by 60%.",
    icon: Rocket,
    color: "indigo",
  },
  {
    id: 2,
    year: "2022",
    title: "Frontend Developer",
    company: " RayTech",
    description: "Built my first ever frontend for a school library systems. At least it does something when you click 😅",
    icon: Briefcase,
    color: "blue",
  },
  {
    id: 3,
    year: "2020",
    title: "Web Enthisaist",
    company: "None",
    description: "Wrote my first 'Hello World ' without loking at a cheatsheet and felt proud",
    icon: Award,
    color: "emerald",
  },
  {
    id: 4,
    year: "2018",
    title: "Your avrage IT lover",
    company: "Mom's basement",
    description: "Graduated with honors dreams of entering into the world of tech, engineering, algorithms, and distributed systems.",
    icon: GraduationCap,
    color: "purple",
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  indigo: {
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/30",
    text: "text-indigo-300",
    glow: "shadow-indigo-500/50",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-300",
    glow: "shadow-blue-500/50",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-300",
    glow: "shadow-emerald-500/50",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    text: "text-purple-300",
    glow: "shadow-purple-500/50",
  },
};

export function TimelineSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto mb-20 text-center"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Experience Timeline
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Building impactful solutions across diverse projects and teams.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-5xl mx-auto relative">
        {/* Vertical line (desktop) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500/50 via-blue-500/50 to-purple-500/50" />

        {/* Timeline items */}
        <div className="space-y-12">
          {timeline.map((item, index) => {
            const Icon = item.icon;
            const colors = colorMap[item.color];
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredId(item.id)}
                onHoverEnd={() => setHoveredId(null)}
                className={`relative flex items-center ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:gap-8`}
              >
                {/* Content card */}
                <motion.div
                  className={`w-full md:w-5/12 ${isLeft ? "md:text-right" : "md:text-left"}`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div
                    className={`bg-white/5 backdrop-blur-md border ${colors.border} rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                      hoveredId === item.id ? `shadow-2xl ${colors.glow}` : ""
                    }`}
                  >
                    {/* Year badge */}
                    <div className={`inline-block px-4 py-1 ${colors.bg} ${colors.border} border rounded-full mb-4`}>
                      <span className={`text-sm font-bold ${colors.text}`}>
                        {item.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {item.title}
                    </h3>

                    {/* Company */}
                    <p className={`${colors.text} font-semibold mb-3`}>
                      {item.company}
                    </p>

                    {/* Description */}
                    <p className="text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>

                {/* Center icon */}
                <div className="relative z-10 my-4 md:my-0">
                  <motion.div
                    className={`w-16 h-16 rounded-2xl ${colors.bg} border-2 ${colors.border} backdrop-blur-md flex items-center justify-center`}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className={`w-8 h-8 ${colors.text}`} />
                  </motion.div>

                  {/* Glowing effect on hover */}
                  {hoveredId === item.id && (
                    <motion.div
                      className={`absolute inset-0 rounded-2xl ${colors.bg} blur-xl`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.6 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                </div>

                {/* Spacer for alignment */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}