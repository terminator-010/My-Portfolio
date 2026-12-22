import { motion } from "framer-motion";
import { Brain, Cpu, Database, ShieldCheck, GraduationCap, Code2, Award, Briefcase } from "lucide-react";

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

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {[
              { name: "LangGraph", desc: "Multi-Agent Workflows" },
              { name: "LangChain", desc: "Agents & RAG Tools" },
              { name: "CrewAI", desc: "Role-Based Agents" },
              { name: "ChromaDB", desc: "Vector DB & RAG" },
              { name: "Gemini 2.0 / 2.5", desc: "Vision & Grounding" },
              { name: "Llama (Groq)", desc: "Function Calling" },
              { name: "Hugging Face", desc: "LoRA / PEFT / Unsloth" },
              { name: "OpenAI GPT", desc: "LLM Applications" },
              { name: "PyTorch", desc: "Deep Learning & GNNs" },
              { name: "FastAPI", desc: "Async Python APIs" },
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
                { name: "TCS iON NQT – IT (71.10% | Python: 73.81%)", date: "Nov 2026" },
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
                {["Python", "TypeScript", "JavaScript", "SQL", "C/C++", "Java"].map((lang, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-xs font-mono text-accent-emerald font-semibold">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-gray-400 block mb-1">Backend & Full Stack:</span>
              <div className="flex flex-wrap gap-1.5">
                {["Spring Boot", "FastAPI", "Pydantic", "Node.js", "Express.js", "React.js", "REST APIs", "OOP & MVC"].map((web, i) => (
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
                {["AWS (Lambda, S3, SNS)", "Oracle Cloud (OCI)", "Azure", "Supabase", "PostgreSQL", "Render", "Vercel"].map((db, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-xs font-mono text-accent-purple">
                    {db}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono text-gray-400 block mb-1">DevOps, Testing & Tools:</span>
              <div className="flex flex-wrap gap-1.5">
                {["Docker", "Linux", "CI/CD", "Git", "GitHub", "Automated Testing", "Leaflet GIS"].map((tool, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-xs font-mono text-gray-300">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 5: Education */}
        <motion.div variants={itemVariants} className="glass-panel p-5 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950">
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

        {/* Card 5b: Experience */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-3 glass-panel p-5 rounded-2xl border border-accent-emerald/30 bg-gradient-to-br from-emerald-950/20 via-surface/80 to-slate-900/60"
        >
          <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/10">
            <div className="p-2 rounded-xl bg-accent-emerald/10 border border-accent-emerald/30 text-accent-emerald">
              <Briefcase size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Engineering & Teaching Experience</h3>
              <p className="text-[11px] font-mono text-gray-400">
                Full-stack code review, automated testing, and applied AI mentorship.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-white">Software Development & Technical Instructor</h4>
                  <p className="text-xs font-mono text-accent-emerald">NxtWave Disruptive Technologies • Remote / Hyderabad</p>
                </div>
                <span className="text-[10px] font-mono text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded border border-accent-cyan/30 whitespace-nowrap">
                  Apr 2026 – Aug 2026
                </span>
              </div>
              <ul className="text-xs text-gray-300 space-y-1 list-disc list-inside font-sans">
                <li>Built automated Python & Shell test suites and Docker-based runner pipelines validating code for correctness, edge cases, and runtime efficiency.</li>
                <li>Reviewed and debugged Node.js, Express.js, FastAPI, and PostgreSQL applications, refactoring toward modular architecture and Git branching workflows.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-sm font-bold text-white">Graduate Teaching Assistant — AI & Data Systems</h4>
                  <p className="text-xs font-mono text-accent-purple">Alliance University • Bengaluru, India</p>
                </div>
                <span className="text-[10px] font-mono text-gray-300 bg-white/10 px-2 py-0.5 rounded border border-white/10 whitespace-nowrap">
                  Jun 2025 – Apr 2026
                </span>
              </div>
              <ul className="text-xs text-gray-300 space-y-1 list-disc list-inside font-sans">
                <li>Facilitated ML, Deep Learning, and Advanced Data Structures labs; debugged student implementations and authored problem sets.</li>
                <li>Guided students through deploying applied AI projects, API integrations, and RAG pipelines.</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Card 6: TCS iON NQT - IT Scorecard */}
        <motion.div
          variants={itemVariants}
          className="md:col-span-3 glass-panel p-5 rounded-2xl border border-accent-cyan/30 bg-gradient-to-br from-slate-900/80 via-cyan-950/20 to-emerald-950/20"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan">
                <Award size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">TCS iON NQT – IT</h3>
                <p className="text-[11px] font-mono text-gray-400">
                  Nov 2026 • Issued 3 Dec 2026 • Valid 2 Years • Language: Python
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-accent-emerald/20 border border-accent-emerald/40 text-accent-emerald text-xs font-mono font-bold">
                2133.10 / 3000 • 71.10%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              {
                label: "Verbal Ability (Part A)",
                score: "552.70 / 600",
                pct: 92.12,
                barColor: "bg-accent-emerald",
                textColor: "text-accent-emerald",
              },
              {
                label: "Programming – Python (Hands-On)",
                score: "442.84 / 600",
                pct: 73.81,
                barColor: "bg-accent-cyan",
                textColor: "text-accent-cyan",
              },
              {
                label: "Foundation Total (Part A)",
                score: "1293.54 / 1800",
                pct: 71.86,
                barColor: "bg-accent-purple",
                textColor: "text-accent-purple",
              },
              {
                label: "Advanced Quant & Reasoning (Part B)",
                score: "396.72 / 600",
                pct: 66.12,
                barColor: "bg-accent-amber",
                textColor: "text-accent-amber",
              },
              {
                label: "Reasoning Ability (Part A)",
                score: "378.74 / 600",
                pct: 63.12,
                barColor: "bg-accent-purple",
                textColor: "text-gray-200",
              },
              {
                label: "Numerical Ability (Part A)",
                score: "362.10 / 600",
                pct: 60.35,
                barColor: "bg-accent-cyan",
                textColor: "text-gray-200",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-black/40 border border-white/10 hover:border-white/25 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-gray-300 font-sans font-medium">{item.label}</span>
                  <span className={`font-mono font-bold whitespace-nowrap ${item.textColor}`}>
                    {item.pct.toFixed(2)}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.barColor}`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
                <div className="text-[10px] font-mono text-gray-400">
                  Scaled Score: {item.score}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[10px] font-mono text-gray-500">
            Note: Raw scores normalized and converted to scaled scores. Registration number omitted for privacy.
          </p>
        </motion.div>

      </motion.div>
    </div>
  );
};
