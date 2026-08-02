import { motion } from "framer-motion";
import { Brain, Cpu, Database, ShieldCheck, GraduationCap, Code2 } from "lucide-react";

export const SkillsApp = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-2 md:p-4 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <Cpu className="text-accent-cyan" size={24} />
            Technical Stack & Certifications
          </h2>
          <p className="text-xs font-mono text-gray-400">
            Specialized in Multi-Agent AI Systems, Cloud Engineering, & Data Science.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-accent-emerald/20 border border-accent-emerald/40 text-accent-emerald text-xs font-mono">
            M.Tech AI & Data Science (CGPA: 8)
          </span>
        </div>
      </div>

      {/* Grid Layout */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >

        {/* Card 1: AI / ML & GenAI Core */}
        <motion.div variants={itemVariants} className="md:col-span-2 glass-panel p-5 rounded-2xl border border-accent-cyan/30 relative overflow-hidden bg-gradient-to-br from-cyan-950/30 to-purple-950/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan">
                <Brain size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">AI / ML & Generative AI</h3>
            </div>
            <span className="text-xs font-mono text-accent-cyan bg-accent-cyan/10 px-2.5 py-0.5 rounded-full border border-accent-cyan/30">
              Core Specialty
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { name: "LangGraph", desc: "Multi-Agent Workflows" },
              { name: "FastAPI", desc: "Async Python Endpoints" },
              { name: "Gemini 2.0", desc: "Vision & Multimodal" },
              { name: "ChromaDB", desc: "Vector DB & RAG" },
              { name: "PyTorch", desc: "Deep Learning" },
              { name: "TensorFlow", desc: "Neural Networks" },
              { name: "Computer Vision", desc: "Object & Face Detect" },
              { name: "Streamlit", desc: "Interactive AI UIs" },
            ].map((skill, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-black/40 border border-white/10 hover:border-accent-cyan/40 transition-colors">
                <div className="text-xs font-mono font-bold text-white">{skill.name}</div>
                <div className="text-[10px] text-gray-400 font-sans mt-0.5">{skill.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Card 2: Certifications */}
        <motion.div variants={itemVariants} className="glass-panel p-5 rounded-2xl border border-accent-amber/30 bg-gradient-to-br from-amber-950/20 to-slate-900/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-xl bg-accent-amber/10 border border-accent-amber/30 text-accent-amber">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">Certifications</h3>
            </div>

            <ul className="space-y-3">
              {[
                { name: "Oracle OCI Data Science Professional", date: "Oct 2025" },
                { name: "Oracle OCI Generative AI Professional", date: "Sep 2025" },
                { name: "Oracle OCI AI Foundations Associate", date: "Oct 2025" },
                { name: "Microsoft Azure AI Fundamentals", date: "May 2025" },
                { name: "NSDC Python for Professionals", date: "Jun 2024" },
              ].map((cert, i) => (
                <li key={i} className="text-xs font-mono flex items-start justify-between gap-2 border-b border-white/5 pb-2">
                  <span className="text-gray-200 font-sans">{cert.name}</span>
                  <span className="text-[10px] text-accent-amber whitespace-nowrap bg-accent-amber/10 px-2 py-0.5 rounded">
                    {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Card 3: Languages & Web Stack */}
        <motion.div variants={itemVariants} className="glass-panel p-5 rounded-2xl border border-accent-emerald/30 bg-gradient-to-br from-emerald-950/20 to-slate-900/40">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald">
              <Code2 size={20} />
            </div>
            <h3 className="text-lg font-bold text-white">Languages & Frontend</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <span className="text-[11px] font-mono text-gray-400 block mb-1">Languages:</span>
              <div className="flex flex-wrap gap-1.5">
                {["Python", "TypeScript", "JavaScript", "SQL", "C/C++"].map((lang, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-xs font-mono text-accent-emerald font-semibold">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-gray-400 block mb-1">Web & Full Stack:</span>
              <div className="flex flex-wrap gap-1.5">
                {["React.js", "Node.js", "Express.js", "Tailwind CSS", "REST APIs"].map((web, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-xs font-mono text-gray-300">
                    {web}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Cloud & Databases */}
        <motion.div variants={itemVariants} className="glass-panel p-5 rounded-2xl border border-accent-purple/30 bg-gradient-to-br from-purple-950/20 to-slate-900/40">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-xl bg-accent-purple/10 border border-accent-purple/30 text-accent-purple">
              <Database size={20} />
            </div>
            <h3 className="text-lg font-bold text-white">Cloud, DB & GIS</h3>
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-[11px] font-mono text-gray-400 block mb-1">Cloud Platforms & DB:</span>
              <div className="flex flex-wrap gap-1.5">
                {["Oracle Cloud (OCI)", "Azure", "AWS (Kinesis)", "Supabase", "PostgreSQL"].map((db, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-xs font-mono text-accent-purple">
                    {db}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-gray-400 block mb-1">GIS & Tools:</span>
              <div className="flex flex-wrap gap-1.5">
                {["Docker", "Git", "GitHub", "Leaflet GIS", "Folium", "Plotly"].map((tool, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-xs font-mono text-gray-300">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 5: Education */}
        <motion.div variants={itemVariants} className="glass-panel p-5 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 rounded-xl bg-white/10 text-white">
              <GraduationCap size={20} />
            </div>
            <h3 className="text-lg font-bold text-white">Education</h3>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-white">
                <span>M.Tech in AI & Data Science</span>
                <span className="text-accent-cyan font-mono">CGPA: 8.0</span>
              </div>
              <p className="text-xs text-gray-400 font-sans">Alliance University, Bengaluru (2024–2026)</p>
            </div>

            <div className="border-t border-white/5 pt-2">
              <div className="flex items-center justify-between text-xs font-bold text-white">
                <span>B.Tech in Computer Science</span>
                <span className="text-gray-400 font-mono">CGPA: 6.78</span>
              </div>
              <p className="text-xs text-gray-400 font-sans">Amal Jyothi College, APJ Abdul Kalam Technological Univ (2019–2023)</p>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
};
