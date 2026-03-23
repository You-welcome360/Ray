import { motion } from "motion/react";
import { Code2, Terminal, Sparkles } from "lucide-react";

export function HeroSection() {
  const techStack = ["React", "Next.js", "Node.js", "PostgreSQL", "MongoDB"];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(99, 102, 241, 0.2)" }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: "rgba(59, 130, 246, 0.2)" }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          {/* Floating icon */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-8"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-indigo-300">Full Stack Developer</span>
          </motion.div>

          {/* Main headline */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-indigo-200 to-blue-300 bg-clip-text text-transparent">
              Building Scalable
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
              Web Applications.
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12">
            <span className="text-white font-semibold">Raymond Oteng Amoah</span> — Full Stack Developer crafting modern digital platforms and high-performance web systems.
          </p>
        </motion.div>

        {/* Floating tech badges */}
        <div className="relative h-40 max-w-4xl mx-auto">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech}
              className="absolute px-6 py-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
              style={{
                left: `${10 + index * 18}%`,
                top: `${index % 2 === 0 ? "0%" : "60%"}`,
              }}
              whileHover={{
                scale: 1.1,
                y: -5,
                boxShadow: "0 20px 40px rgba(99, 102, 241, 0.3)",
              }}
            >
              <span className="text-indigo-300 font-semibold">{tech}</span>
            </motion.div>
          ))}
        </div>

        {/* Floating code snippets */}
        <div className="absolute top-20 left-10 hidden lg:block">
          <motion.div
            className="bg-black/40 backdrop-blur-md border border-emerald-500/30 rounded-lg p-4 font-mono text-sm"
            animate={{
              y: [0, -15, 0],
              opacity: [0.6, 0.8, 0.6],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Code2 className="w-4 h-4 text-emerald-400 mb-2" />
            <div className="text-emerald-400">const build = () =&gt; {"{"}</div>
            <div className="text-gray-400 ml-4">return scalable;</div>
            <div className="text-emerald-400">{"}"}</div>
          </motion.div>
        </div>

        <div className="absolute bottom-20 right-10 hidden lg:block">
          <motion.div
            className="bg-black/40 backdrop-blur-md border border-blue-500/30 rounded-lg p-4 font-mono text-sm"
            animate={{
              y: [0, 15, 0],
              opacity: [0.6, 0.8, 0.6],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          >
            <Terminal className="w-4 h-4 text-blue-400 mb-2" />
            <div className="text-blue-400">$ npm run deploy</div>
            <div className="text-gray-400">✓ Production ready</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}