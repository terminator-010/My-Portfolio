import { motion } from "framer-motion";
import { Database, LineChart, Shield, Terminal } from "lucide-react";

interface ProjectPanelProps {
  title: string;
  subtitle: string;
  description: string;
  metrics: string[];
  tags: string[];
  visualType: "datagenie" | "nirf" | "socialapp";
  onViewArchitecture: () => void;
}

export const ProjectPanel = ({
  title,
  subtitle,
  description,
  metrics,
  tags,
  visualType,
  onViewArchitecture,
}: ProjectPanelProps) => {
  return (
    <div className="w-full flex items-center justify-center px-4 relative">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mx-auto">
        {/* Left Side: Content */}
        <div className="flex flex-col gap-6 relative z-10">
          <div>
            <h3 className="text-xl md:text-2xl text-accent-blue font-mono mb-2">{subtitle}</h3>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">{title}</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              {description}
            </p>
          </div>
          
          <div className="flex flex-col gap-3 mb-6">
            {metrics.map((metric, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent-green shadow-[0_0_10px_rgba(57,255,20,0.8)]" />
                <span className="text-gray-300 font-mono text-sm">{metric}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag, i) => (
              <span key={i} className="px-3 py-1 bg-surface border border-[#333] rounded-md text-xs font-mono text-gray-400">
                {tag}
              </span>
            ))}
          </div>

          <button 
            onClick={onViewArchitecture}
            className="group self-start px-6 py-3 bg-white text-black font-mono font-bold uppercase tracking-wider text-sm flex items-center gap-2 hover:bg-gray-200 transition-colors"
          >
            <Terminal size={16} />
            View Architecture
          </button>
        </div>

        {/* Right Side: Visuals */}
        <div className="relative h-[400px] w-full flex items-center justify-center rounded-2xl bg-[#0a0a0a]/50 border border-white/5 backdrop-blur-sm overflow-hidden">
          {visualType === "datagenie" && <DataGenieVisual />}
          {visualType === "nirf" && <NirfVisual />}
          {visualType === "socialapp" && <SocialAppVisual />}
        </div>
      </div>
    </div>
  );
};

const DataGenieVisual = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <motion.div 
        animate={{ rotate: 360 }} 
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-64 h-64 border border-accent-blue/20 rounded-full border-dashed"
      />
      <motion.div 
        animate={{ rotate: -360 }} 
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute w-48 h-48 border border-accent-green/20 rounded-full border-dashed"
      />
      <div className="relative z-10 w-24 h-24 bg-[#111] rounded-2xl border border-[#333] flex items-center justify-center shadow-[0_0_30px_rgba(0,240,255,0.2)]">
        <Database size={40} className="text-accent-blue" />
      </div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-3 h-3 bg-accent-green rounded-full shadow-[0_0_10px_rgba(57,255,20,0.8)]" 
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-4 h-4 bg-accent-blue rounded-full shadow-[0_0_15px_rgba(0,240,255,0.8)]" 
      />
    </div>
  );
}

const NirfVisual = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden p-8">
      <div className="w-full h-full border-b border-l border-[#333] relative flex items-end">
        <svg className="w-full h-full absolute inset-0" preserveAspectRatio="none" viewBox="0 0 100 100">
          <motion.path
            d="M 0,100 Q 20,80 40,60 T 80,30 T 100,10"
            fill="none"
            stroke="rgba(57,255,20,0.8)"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            viewport={{ once: false }}
          />
        </svg>
        <LineChart size={32} className="absolute top-4 right-4 text-accent-green opacity-50" />
      </div>
    </div>
  );
}

const SocialAppVisual = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center group">
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -100 }}
            animate={{ y: 500 }}
            transition={{ duration: Math.random() * 2 + 2, repeat: Infinity, ease: "linear", delay: Math.random() * 2 }}
            className="absolute text-accent-green font-mono text-xs"
            style={{ left: `${i * 10}%` }}
          >
            10101<br/>01010<br/>11001
          </motion.div>
        ))}
      </div>
      <div className="relative z-10 w-32 h-32 bg-[#111] rounded-3xl border border-[#333] flex items-center justify-center">
        <motion.div
          animate={{ rotateY: [0, 180, 360] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        >
          <Shield size={48} className="text-white" />
        </motion.div>
      </div>
    </div>
  );
}
