import { motion } from "motion/react";
import { 
  Code2, 
  Server, 
  Database, 
  Wrench,
  Blocks,
  Cpu,
  Cloud,
  GitBranch
} from "lucide-react";

const skillCategories = [
  {
    category: "Frontend",
    icon: Code2,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn/UI",],
    color: "indigo",
    position: { top: "5%", left: "5%" },
  },
  {
    category: "Backend",
    icon: Server,
    skills: ["Node.js", "Express",],
    color: "blue",
    position: { top: "5%", right: "5%" },
  },
  {
    category: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "Redis", "MySQL"],
    color: "emerald",
    position: { top: "50%", left: "0%" },
  },
  {
    category: "DevOps",
    icon: Cloud,
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", ],
    color: "purple",
    position: { top: "50%", right: "25%" },
  },
  {
    category: "Tools",
    icon: Wrench,
    skills: ["Git", "VS Code", "Linux", "VS Code"],
    color: "orange",
    position: { bottom: "-20%", left: "20%", transform: "translateX(-50%)" },
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; gradient: string }> = {
  indigo: {
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/30",
    text: "text-indigo-300",
    gradient: "from-indigo-500 to-blue-500",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-300",
    gradient: "from-blue-500 to-cyan-500",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-300",
    gradient: "from-emerald-500 to-teal-500",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    text: "text-purple-300",
    gradient: "from-purple-500 to-pink-500",
  },
  orange: {
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    text: "text-orange-300",
    gradient: "from-orange-500 to-red-500",
  },
};

export function SkillsSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto mb-20 text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Blocks className="w-8 h-8 text-indigo-400" />
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Engineering Toolkit
          </h2>
        </div>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Modern technologies and frameworks for building scalable systems.
        </p>
      </motion.div>

      {/* Desktop: Floating cards layout */}
      <div className="hidden lg:block relative max-w-6xl mx-auto h-[600px]">
        {skillCategories.map((category, index) => {
          const colors = colorMap[category.color];
          const Icon = category.icon;

          return (
            <motion.div
              key={category.category}
              className="absolute"
              style={{
                ...category.position,
                ...(category.position.transform && { transform: category.position.transform })
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <motion.div
                className={`bg-white/5 backdrop-blur-md border ${colors.border} rounded-2xl p-6 min-w-[280px] shadow-2xl`}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                }}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  scale: { duration: 0.3 },
                  y: {
                    duration: 3 + index * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 ${colors.bg} rounded-lg`}>
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <h3 className={`text-xl font-bold ${colors.text}`}>
                    {category.category}
                  </h3>
                </div>

                {/* Skills list */}
                <div className="space-y-2">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 text-sm"
                      whileHover={{
                        x: 5,
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                      }}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>

                {/* Gradient accent */}
                <div className={`absolute -bottom-1 -right-1 w-24 h-24 bg-gradient-to-br ${colors.gradient} opacity-20 rounded-full blur-2xl`} />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile: Grid layout */}
      <div className="lg:hidden max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, index) => {
          const colors = colorMap[category.color];
          const Icon = category.icon;

          return (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div
                className={`bg-white/5 backdrop-blur-md border ${colors.border} rounded-2xl p-6 shadow-2xl`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 ${colors.bg} rounded-lg`}>
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <h3 className={`text-xl font-bold ${colors.text}`}>
                    {category.category}
                  </h3>
                </div>

                <div className="space-y-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 text-sm"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}