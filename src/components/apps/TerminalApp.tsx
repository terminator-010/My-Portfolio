import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";

interface HistoryLog {
  command?: string;
  output?: string | React.ReactNode;
  type?: "input" | "output" | "error" | "success";
}

export const TerminalApp = () => {
  const [inputVal, setInputVal] = useState("");
  const [logs, setLogs] = useState<HistoryLog[]>([
    {
      output: (
        <div>
          <p className="text-accent-emerald font-bold">
            ARIF OS [Version 2.4.0-release]
          </p>
          <p className="text-gray-400">
            Type <span className="text-accent-cyan font-bold">help</span> to view available system commands.
          </p>
        </div>
      ),
      type: "output",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const newLogs: HistoryLog[] = [...logs, { command: cmd, type: "input" }];

    switch (cmd) {
      case "help":
        newLogs.push({
          output: (
            <div className="space-y-1 text-xs font-mono text-gray-300">
              <p><span className="text-accent-cyan font-bold">bio</span> - Display engineer profile summary</p>
              <p><span className="text-accent-cyan font-bold">ls projects</span> - List production AI & systems projects</p>
              <p><span className="text-accent-cyan font-bold">list papers</span> - List published IEEE research papers</p>
              <p><span className="text-accent-cyan font-bold">experience</span> - Display engineering & teaching roles</p>
              <p><span className="text-accent-cyan font-bold">skills</span> - Display tech stack & certifications summary</p>
              <p><span className="text-accent-cyan font-bold">contact</span> - Output direct contact information</p>
              <p><span className="text-accent-cyan font-bold">clear</span> - Clear terminal logs</p>
            </div>
          ),
          type: "output",
        });
        break;

      case "bio":
      case "cat about.txt":
        newLogs.push({
          output: (
            <div className="text-xs font-mono text-gray-300 space-y-1">
              <p className="text-accent-cyan font-bold">// ARIF MUHAMMED PROFILE</p>
              <p>M.Tech in AI & Data Science @ Alliance University, Bengaluru.</p>
              <p>Specializes in Multi-Agent AI Systems (LangGraph), Vision Models (Gemini 2.0), RAG (ChromaDB), FastAPI, and Cloud Architectures (OCI, AWS, Azure).</p>
              <p>Published 3 IEEE research papers in AI security and smart surveillance.</p>
            </div>
          ),
          type: "output",
        });
        break;

      case "ls projects":
      case "projects":
        newLogs.push({
          output: (
            <div className="text-xs font-mono space-y-1">
              <p className="text-accent-emerald">[1] Guardian Angel AI - Emergency Platform (Gemini 2.0 Vision + Supabase RLS)</p>
              <p className="text-accent-purple">[2] Founder AI - 10-Agent Startup OS (LangGraph + FastAPI + ReportLab)</p>
              <p className="text-accent-cyan">[3] Document Q&A RAG Pipeline (LangChain + ChromaDB + Gemini 2.5 Flash)</p>
              <p className="text-accent-cyan">[4] Skill-to-Career Mapping Agent (LangChain + Tavily + JSearch API)</p>
              <p className="text-accent-rose">[5] Autonomous Vulnerability Detection - GNNs & Transformers (Docker on Render)</p>
              <p className="text-accent-amber">[6] LLM Tooling, CrewAI & Gemma-3 LoRA Lab (Unsloth + PEFT + Groq)</p>
              <p className="text-gray-300">[7] EV Charging Station Dashboard (Streamlit + Folium GIS + Plotly)</p>
              <p className="text-accent-amber">[8] Secure Space - Intruder Detection (AWS Lambda + Rekognition + SNS/S3)</p>
            </div>
          ),
          type: "output",
        });
        break;

      case "list papers":
      case "papers":
        newLogs.push({
          output: (
            <div className="text-xs font-mono space-y-1">
              <p className="text-gray-200">📄 IEEE ICDBS 2026: Executable Risk Assessment: A Multi-Modal Approach to Autonomous Security</p>
              <p className="text-gray-200">📄 IEEE ICMNWC 2025: Unified AI and Formal Reasoning Approach to Software Security</p>
              <p className="text-gray-200">📄 IEEE ICSCC 2023: Portable Surveillance System using AWS Kinesis Model</p>
            </div>
          ),
          type: "output",
        });
        break;

      case "experience":
      case "exp":
        newLogs.push({
          output: (
            <div className="text-xs font-mono text-gray-300 space-y-1.5">
              <p className="text-accent-emerald font-bold">Software Development & Technical Instructor — NxtWave (Apr 2026 – Aug 2026)</p>
              <p className="text-gray-400">Code review (Node.js, FastAPI, PostgreSQL), automated testing & evaluation pipelines.</p>
              <p className="text-accent-purple font-bold pt-1">Graduate Teaching Assistant — Alliance University (Jun 2025 – Apr 2026)</p>
              <p className="text-gray-400">ML, Deep Learning & Data Structures labs, API integrations & RAG pipelines.</p>
            </div>
          ),
          type: "output",
        });
        break;

      case "skills":
        newLogs.push({
          output: (
            <div className="text-xs font-mono text-gray-300 space-y-1">
              <p><span className="text-accent-cyan">AI/LLM:</span> LangGraph, LangChain, CrewAI, ChromaDB RAG, Gemini 2.0/2.5, Llama (Groq), Hugging Face (LoRA/PEFT), PyTorch</p>
              <p><span className="text-accent-emerald">Backend & Stack:</span> Python, Java, TypeScript, SQL, FastAPI, Spring Boot, Pydantic, Node.js, PostgreSQL, Supabase</p>
              <p><span className="text-accent-amber">Cloud & Certs:</span> AWS (Lambda, S3, SNS), Docker, Render, Vercel | Oracle OCI GenAI & Data Science, Azure AI</p>
              <p><span className="text-accent-purple">TCS NQT-IT:</span> 71.10% (2133.10/3000) | Python: 73.81% | Verbal: 92.12% (Nov 2026)</p>
            </div>
          ),
          type: "output",
        });
        break;

      case "contact":
        newLogs.push({
          output: (
            <div className="text-xs font-mono text-gray-300 space-y-1">
              <p>Email: <a href="mailto:arifmuhammedsdv@gmail.com" className="text-accent-cyan underline">arifmuhammedsdv@gmail.com</a></p>
              <p>Phone: +91 9946412078</p>
              <p>GitHub: <a href="https://github.com/terminator-010" target="_blank" rel="noopener noreferrer" className="text-accent-emerald underline">github.com/terminator-010</a></p>
              <p>LinkedIn: <a href="https://www.linkedin.com/in/arif-muhammed-307526223" target="_blank" rel="noopener noreferrer" className="text-accent-purple underline">linkedin.com/in/arif-muhammed-307526223</a></p>
            </div>
          ),
          type: "output",
        });
        break;

      case "clear":
        setLogs([]);
        setInputVal("");
        return;

      default:
        newLogs.push({
          output: `Command not recognized: '${cmd}'. Type 'help' for options.`,
          type: "error",
        });
        break;
    }

    setLogs(newLogs);
    setInputVal("");
  };

  return (
    <div className="w-full h-full flex flex-col justify-between font-mono text-xs md:text-sm p-2 bg-black/60 rounded-xl border border-white/10">
      
      {/* Terminal Screen Output */}
      <div className="flex-1 overflow-y-auto space-y-3 p-3">
        {logs.map((log, index) => (
          <div key={index} className="space-y-1">
            {log.command && (
              <div className="flex items-center gap-2 text-gray-300 font-bold">
                <span className="text-accent-emerald">arif@systems:~$</span>
                <span>{log.command}</span>
              </div>
            )}
            {log.output && (
              <div className={`${log.type === "error" ? "text-red-400" : "text-gray-300"} pl-4`}>
                {log.output}
              </div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Terminal Input Form */}
      <form onSubmit={handleCommand} className="flex items-center gap-2 p-2 border-t border-white/10 bg-black/40">
        <span className="text-accent-emerald font-bold">arif@systems:~$</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="type 'help' or 'ls projects'..."
          className="flex-1 bg-transparent border-none outline-none text-accent-cyan font-mono placeholder:text-gray-600 focus:ring-0 text-xs md:text-sm"
        />
        <button type="submit" className="p-1.5 rounded bg-accent-cyan/20 text-accent-cyan hover:bg-accent-cyan/30 transition-colors">
          <Send size={14} />
        </button>
      </form>

    </div>
  );
};
