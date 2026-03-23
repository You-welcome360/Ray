import { motion } from "motion/react";
import { ExternalLink, Github, Layers } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    id: 1,
    name: "Localise-bnb",
    description: "A client-focused apartment booking platform that allows users to browse listings, check availability, and make reservations with secure authentication and seamless user experience.",
    tech: ["Next.js", "MongoDB", "NextAuth", "Server Actions", "shadcn/ui"],
    live: "https://localise-bnb.vercel.app",
    github: "https://github.com/You-welcome360/localise-bnb",
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    id: 2,
    name: "Ray-Estate",
    description: "A full-featured real estate platform for buying, selling, and renting properties with geolocation-based search, cloud deployment, and scalable backend architecture.",
    tech: ["Next.js", "Node.js", "Express", "Prisma", "PostgreSQL", "AWS", "Mapbox"],
    live: "https://master.d3tnt6d6rfvqno.amplifyapp.com",
    github: "https://github.com/You-welcome360/ray-estate",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: 3,
    name: "IngeniousLMS",
    description: "A learning management system built for a church/community to manage courses, content, and user access with secure authentication and rich text editing capabilities.",
    tech: ["Next.js", "Neon", "Prisma", "BetterAuth", "Server Actions", "Tiptap"],
    live: "https://ingenious-lms.vercel.app",
    github: "https://github.com/You-welcome360/IngeniousLms",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    name: "Freelance Marketplace Platform",
    description: "A Fiverr-inspired marketplace application where users can create gigs, browse services, and manage orders with role-based authentication and RESTful APIs.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    live: "", // not deployed
    github: "https://github.com/You-welcome360/Livree",
    gradient: "from-orange-500 to-red-500",
  },
];

export function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto mb-20"
      >
        <div className="flex items-center gap-3 mb-4">
          <Layers className="w-8 h-8 text-indigo-400" />
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Selected Builds
          </h2>
        </div>
        <p className="text-xl text-gray-400 max-w-2xl">
          Production-ready applications built with modern architecture and scalable design patterns.
        </p>
      </motion.div>

      {/* Projects grid with asymmetric layout */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              className={`relative ${index % 3 === 0 ? "lg:translate-y-8" : ""}`}
            >
              {/* Card */}
              <motion.div
                className="relative h-full bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 overflow-hidden group cursor-pointer"
                whileHover={{ scale: 1.02, y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Glowing border effect */}
                {hoveredId === project.id && (
                  <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.gradient} opacity-20 blur-xl`}
                    layoutId="project-glow"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.2 }}
                    exit={{ opacity: 0 }}
                  />
                )}

                <div className="relative z-10">
                  {/* Project name */}
                  <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-indigo-300 transition-all duration-300">
                    {project.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-indigo-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-4">
                    <motion.button
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-500/20 border border-indigo-500/50 rounded-lg text-indigo-300 hover:bg-indigo-500/30 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-4 h-4" />
                     <a href={project.live}> <span>View Project</span></a>
                    </motion.button>
                    <motion.button
                      className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-gray-300 hover:bg-white/10 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-4 h-4" />
                      <a href={project.github}><span>Source Code</span></a>
                    </motion.button>
                  </div>
                </div>

                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.gradient} opacity-10 rounded-bl-full`} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}