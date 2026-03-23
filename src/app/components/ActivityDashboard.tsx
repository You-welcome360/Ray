import { motion } from "motion/react";
import { 
  Activity, 
  GitCommit, 
  CheckCircle2, 
  Clock, 
  XCircle,
  Loader2,
  Rocket
} from "lucide-react";
import { useState, useEffect } from "react";

const commits = [
  {
    message: "Implement real-time notification system",
    repo: "cloud-sync-platform",
    timestamp: "9 days ago",
  },
  {
    message: "Optimize database queries for analytics dashboard",
    repo: "fintrack-analytics",
    timestamp: "5 days ago",
  },
  {
    message: "Add Kubernetes deployment configurations",
    repo: "devops-orchestrator",
    timestamp: "2 day ago",
  },
  {
    message: "Refactor API authentication middleware",
    repo: "streamflow-api",
    timestamp: "1 day ago",
  },
];

const pipelineStages = [
  { name: "Commit", icon: GitCommit, status: "success" },
  { name: "CI", icon: Activity, status: "success" },
  { name: "Tests", icon: CheckCircle2, status: "running" },
  { name: "Build", icon: Clock, status: "pending" },
  { name: "Deploy", icon: Rocket, status: "pending" },
];

type StageStatus = "success" | "running" | "pending" | "failed";

export function ActivityDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getStatusColor = (status: StageStatus) => {
    switch (status) {
      case "success":
        return "text-emerald-400 border-emerald-500/50 bg-emerald-500/10";
      case "running":
        return "text-blue-400 border-blue-500/50 bg-blue-500/10";
      case "pending":
        return "text-gray-400 border-gray-500/30 bg-gray-500/5";
      case "failed":
        return "text-red-400 border-red-500/50 bg-red-500/10";
      default:
        return "text-gray-400 border-gray-500/30 bg-gray-500/5";
    }
  };

  const getStatusIcon = (status: StageStatus) => {
    switch (status) {
      case "success":
        return <CheckCircle2 className="w-5 h-5" />;
      case "running":
        return <Loader2 className="w-5 h-5 animate-spin" />;
      case "pending":
        return <Clock className="w-5 h-5" />;
      case "failed":
        return <XCircle className="w-5 h-5" />;
    }
  };

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto mb-16"
      >
        <div className="flex items-center gap-3 mb-4">
          <Activity className="w-8 h-8 text-indigo-400" />
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Live Engineering Activity
          </h2>
        </div>
        <p className="text-xl text-gray-400 max-w-2xl">
          Real-time development workflow and deployment pipeline status.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Commits Panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 h-full">
            <div className="flex items-center gap-3 mb-6">
              <GitCommit className="w-6 h-6 text-emerald-400" />
              <h3 className="text-2xl font-bold text-white">Recent Commits</h3>
            </div>

            <div className="space-y-4">
              {commits.map((commit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-black/30 border border-white/5 rounded-lg p-4 hover:border-indigo-500/30 transition-colors cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2" />
                    <div className="flex-1">
                      <p className="text-white font-mono text-sm mb-2">
                        {commit.message}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="text-indigo-400">{commit.repo}</span>
                        <span>{commit.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Deployment Status Panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Live Time */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
              <h3 className="text-lg font-bold text-white">System Status</h3>
            </div>
            <div className="text-3xl font-mono text-indigo-300">
              {currentTime.toLocaleTimeString()}
            </div>
            <p className="text-sm text-gray-400 mt-2">All systems operational</p>
          </div>

          {/* Deployment Info */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Rocket className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-bold text-white">Last Deployment</h3>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400">Environment</p>
                <p className="text-white font-semibold">Production</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Status</p>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <p className="text-emerald-400 font-semibold">Success</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400">Deployed</p>
                <p className="text-white">3 hours ago</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CI/CD Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-3"
        >
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-8">
              <Activity className="w-6 h-6 text-purple-400" />
              <h3 className="text-2xl font-bold text-white">CI/CD Pipeline</h3>
            </div>

            {/* Pipeline stages */}
            <div className="flex items-center justify-between gap-4 overflow-x-auto pb-4">
              {pipelineStages.map((stage, index) => {
                const Icon = stage.icon;
                const statusColor = getStatusColor(stage.status as StageStatus);

                return (
                  <div key={stage.name} className="flex items-center gap-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex flex-col items-center min-w-[120px]"
                    >
                      {/* Stage icon */}
                      <div
                        className={`w-16 h-16 rounded-xl border-2 ${statusColor} flex items-center justify-center mb-3 backdrop-blur-md`}
                      >
                        {stage.status === "running" ? (
                          <Loader2 className="w-6 h-6 animate-spin" />
                        ) : (
                          <Icon className="w-6 h-6" />
                        )}
                      </div>

                      {/* Stage name */}
                      <p className="text-white font-semibold text-sm mb-1">
                        {stage.name}
                      </p>

                      {/* Status indicator */}
                      <div className="flex items-center gap-1">
                        {getStatusIcon(stage.status as StageStatus)}
                      </div>
                    </motion.div>

                    {/* Connector line */}
                    {index < pipelineStages.length - 1 && (
                      <div className="w-12 h-0.5 bg-gradient-to-r from-indigo-500/50 to-blue-500/50 mt-[-40px]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
