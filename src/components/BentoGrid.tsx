import { motion } from "framer-motion";
import { BentoCard } from "./BentoCard";
import { Database, Server, Terminal, Code2, BrainCircuit, Cpu, Layers } from "lucide-react";

export const BentoGrid = () => {
  const staggerContainer = {
    hover: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    hover: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px]">
        {/* Card 1: Experience (Large/Tall) */}
        <BentoCard className="md:col-span-2 lg:col-span-1 lg:row-span-2 flex flex-col justify-end">
          <motion.div variants={staggerContainer} initial="initial">
            <div className="mb-auto">
              <Layers className="text-accent-blue mb-4" size={32} />
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">SDI @ NxtWave</h3>
              <p className="text-gray-400 font-mono text-sm leading-relaxed mb-4">
                Designing AI automation pipelines & LLM architectures.
              </p>
              <motion.div variants={fadeUp}>
                <span className="inline-block px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-full text-xs font-mono uppercase tracking-wider border border-accent-blue/20">
                  April 2026 - Present
                </span>
              </motion.div>
            </div>
          </motion.div>
        </BentoCard>

        {/* Card 2: Backend/Systems (Wide) */}
        <BentoCard className="md:col-span-3 lg:col-span-2 lg:row-span-1">
          <motion.div variants={staggerContainer} initial="initial" className="h-full flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Server className="text-accent-green" size={24} />
                Backend & Systems
              </h3>
              <p className="text-gray-400 font-mono text-sm">Core engineering stack for high-performance applications.</p>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mt-6">
              {[
                { name: "Python", icon: Terminal },
                { name: "C++", icon: Code2 },
                { name: "FastAPI", icon: Server },
                { name: "Docker", icon: Layers },
                { name: "MySQL", icon: Database },
                { name: "MongoDB", icon: Database },
              ].map((tech) => (
                <motion.div
                  key={tech.name}
                  variants={fadeUp}
                  className="flex flex-col items-center gap-2 group/icon"
                >
                  <div className="w-12 h-12 rounded-xl bg-surface/50 border border-white/5 flex items-center justify-center transition-colors group-hover/icon:bg-white/10 group-hover/icon:border-accent-green/30">
                    <tech.icon size={20} className="text-gray-400 group-hover/icon:text-accent-green transition-colors" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </BentoCard>

        {/* Card 3: ML/AI (Square) */}
        <BentoCard className="md:col-span-1 lg:col-span-1 lg:row-span-1 bg-gradient-to-br from-[#111] to-[#0A0A0A]">
          <motion.div variants={staggerContainer} initial="initial" className="h-full flex flex-col justify-between">
            <BrainCircuit className="text-purple-400 mb-4" size={32} />
            <div>
              <h3 className="text-xl font-bold mb-2">Machine Learning</h3>
              <p className="text-gray-400 font-mono text-xs leading-relaxed">
                LLM Integration (Llama 3.1 70B), Scikit-learn, TensorFlow, NLP.
              </p>
            </div>
          </motion.div>
        </BentoCard>

        {/* Card 4: Fundamentals (Square) */}
        <BentoCard className="md:col-span-1 lg:col-span-1 lg:row-span-1">
          <motion.div variants={staggerContainer} initial="initial" className="h-full flex flex-col justify-between">
            <Cpu className="text-orange-400 mb-4" size={32} />
            <div>
              <h3 className="text-xl font-bold mb-2">Fundamentals</h3>
              <ul className="text-gray-400 font-mono text-xs space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-accent-blue">{">"}</span> 300+ DSA Problems
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent-blue">{">"}</span> Advanced SQL Tuning
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent-blue">{">"}</span> GATE CSE 2024
                </li>
              </ul>
            </div>
          </motion.div>
        </BentoCard>

        {/* Card 5: Education (Small) */}
        <BentoCard className="md:col-span-2 lg:col-span-2 lg:row-span-1">
           <motion.div variants={staggerContainer} initial="initial" className="h-full flex flex-col justify-center items-center text-center">
            <h3 className="text-2xl font-bold text-gray-200 mb-2">Education</h3>
            <p className="text-gray-400 font-mono">
              <span className="text-accent-blue">M.Tech CSE</span> @ IIIT Delhi
            </p>
          </motion.div>
        </BentoCard>
      </div>
    </div>
  );
};
