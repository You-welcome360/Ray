import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight, Terminal } from "lucide-react";

const contactMethods = [
  {
    name: "GitHub",
    icon: Github,
    handle: "@You-welcome360",
    link: "https://github.com/You-welcome360",
    color: "indigo",
    description: "View my code",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    handle: "Raymond Oteng Amoah",
    link: "https://www.linkedin.com/in/raymond-oteng-amoah-939b93387",
    color: "blue",
    description: "Let's connect",
  },
  {
    name: "Email",
    icon: Mail,
    handle: "raymond@example.com",
    link: "mailto:raymondotengamoah@gmail.com ",
    color: "emerald",
    description: "Send a message",
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; gradient: string; glow: string }> = {
  indigo: {
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/30",
    text: "text-indigo-300",
    gradient: "from-indigo-500 to-blue-500",
    glow: "shadow-indigo-500/50",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-300",
    gradient: "from-blue-500 to-cyan-500",
    glow: "shadow-blue-500/50",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-300",
    gradient: "from-emerald-500 to-teal-500",
    glow: "shadow-emerald-500/50",
  },
};

export function ContactSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(99, 102, 241, 0.2)" }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(59, 130, 246, 0.2)" }}
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-6">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-indigo-300 font-mono">~/contact</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Let's Build Something
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h2>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Open to collaboration on innovative projects and full-time opportunities.
          </p>
        </motion.div>

        {/* Contact methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            const colors = colorMap[method.color];

            return (
              <motion.a
                key={method.name}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                }}
                className="group relative"
              >
                <div className={`relative bg-white/5 backdrop-blur-md border ${colors.border} rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl hover:${colors.glow} cursor-pointer overflow-hidden`}>
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${colors.bg} ${colors.border} border mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-7 h-7 ${colors.text}`} />
                    </div>

                    {/* Name */}
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {method.name}
                    </h3>

                    {/* Handle */}
                    <p className={`${colors.text} font-mono text-sm mb-3`}>
                      {method.handle}
                    </p>

                    {/* Description */}
                    <p className="text-gray-400 text-sm mb-4">
                      {method.description}
                    </p>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-white group-hover:gap-4 transition-all duration-300">
                      <span className="text-sm font-semibold">Connect</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Corner accent */}
                  <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${colors.gradient} opacity-20 rounded-tl-full`} />
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 text-sm">
            © 2025 Raymond Oteng Amoah • Crafted with precision
          </p>
        </motion.div>
      </div>
    </section>
  );
}