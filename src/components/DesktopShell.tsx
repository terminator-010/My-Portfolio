import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FolderKanban,
  BookOpen,
  Cpu,
  Terminal,
  Mail,
  Wifi,
  Battery,
  Sparkles,
  Search,
  Download,
  FileText,
  Command,
  Activity,
  Award,
  ShieldCheck,
  Brain,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { WindowFrame } from "./WindowFrame";
import { ProjectsApp } from "./apps/ProjectsApp";
import { ResearchApp } from "./apps/ResearchApp";
import { SkillsApp } from "./apps/SkillsApp";
import { TerminalApp } from "./apps/TerminalApp";
import { ContactApp } from "./apps/ContactApp";
import { CommandPalette } from "./CommandPalette";
import { GithubIcon, LinkedinIcon } from "./Icons";

export interface AppWindow {
  id: string;
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export const DesktopShell = () => {
  const [timeStr, setTimeStr] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [highestZIndex, setHighestZIndex] = useState(10);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const [windows, setWindows] = useState<Record<string, AppWindow>>({
    projects: {
      id: "projects",
      title: "Featured Projects (3D Deck)",
      icon: <FolderKanban size={15} className="text-accent-cyan" />,
      isOpen: false, // Default closed so widgets are visible!
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
    },
    research: {
      id: "research",
      title: "IEEE Research Publications",
      icon: <BookOpen size={15} className="text-accent-purple" />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
    },
    skills: {
      id: "skills",
      title: "Technical Stack & Certifications",
      icon: <Cpu size={15} className="text-accent-emerald" />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
    },
    terminal: {
      id: "terminal",
      title: "Interactive Terminal CLI",
      icon: <Terminal size={15} className="text-accent-amber" />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
    },
    contact: {
      id: "contact",
      title: "Contact & Social Links",
      icon: <Mail size={15} className="text-accent-rose" />,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
    },
  });

  // Clock Update Effect
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
      );
      setDateStr(
        now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard Shortcut Listener for Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Arif_Muhammed_Resume.pdf";
    link.download = "Arif_Muhammed_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const bringToFront = (id: string) => {
    const nextZ = highestZIndex + 1;
    setHighestZIndex(nextZ);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: true, zIndex: nextZ, isMinimized: false },
    }));
  };

  const toggleWindow = (id: string) => {
    setWindows((prev) => {
      const win = prev[id];
      if (!win.isOpen) {
        const nextZ = highestZIndex + 1;
        setHighestZIndex(nextZ);
        return {
          ...prev,
          [id]: { ...win, isOpen: true, isMinimized: false, zIndex: nextZ },
        };
      } else if (win.isMinimized) {
        const nextZ = highestZIndex + 1;
        setHighestZIndex(nextZ);
        return {
          ...prev,
          [id]: { ...win, isMinimized: false, zIndex: nextZ },
        };
      } else {
        return {
          ...prev,
          [id]: { ...win, isMinimized: true },
        };
      }
    });
  };

  const closeWindow = (id: string) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false },
    }));
  };

  const minimizeWindow = (id: string) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
  };

  const maximizeWindow = (id: string) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized },
    }));
  };

  const activeWindow = Object.values(windows).reduce((prev, curr) => {
    if (!curr.isOpen || curr.isMinimized) return prev;
    return !prev || curr.zIndex > prev.zIndex ? curr : prev;
  }, null as AppWindow | null);

  return (
    <div className="w-screen h-screen relative overflow-hidden select-none bg-background font-sans">
      
      {/* Dynamic Background Wallpaper */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,240,255,0.08)_0,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.08)_0,transparent_50%)] pointer-events-none" />
      <div className="crt-overlay" />

      {/* TOP SYSTEM STATUS BAR */}
      <div className="h-9 bg-black/80 backdrop-blur-xl border-b border-white/10 fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 text-xs font-mono text-gray-300 whitespace-nowrap">
        {/* Left Side: OS & Active Window Info */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-2 font-bold text-white shrink-0">
            <Sparkles size={14} className="text-accent-cyan animate-pulse" />
            <span className="tracking-wider">ARIF OS</span>
          </div>
          <span className="text-gray-600 shrink-0">|</span>
          <span className="text-accent-cyan font-semibold truncate">
            {activeWindow ? activeWindow.title : "Desktop Workspace"}
          </span>
          <div className="hidden lg:flex items-center gap-2 text-[11px] text-gray-400 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" />
            <span>M.Tech AI & Data Science</span>
          </div>
        </div>

        {/* Right Side: Command Search, Telemetry, & Clock */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setIsCommandPaletteOpen(true)}
            className="flex items-center gap-2 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-gray-200 text-[11px] font-mono border border-white/10 transition-colors"
            title="Command Palette (Ctrl+K)"
          >
            <Search size={12} className="text-accent-cyan" />
            <span className="hidden sm:inline">Search...</span>
            <span className="text-[10px] text-gray-400 bg-black/40 px-1 rounded flex items-center gap-0.5">
              <Command size={9} />K
            </span>
          </button>

          <button
            onClick={downloadResume}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-accent-emerald/20 hover:bg-accent-emerald/30 text-accent-emerald text-[11px] font-mono border border-accent-emerald/40 transition-colors font-semibold"
          >
            <Download size={12} /> Resume PDF
          </button>

          <div className="hidden lg:flex items-center gap-3 text-gray-400 text-[11px]">
            <a
              href="https://github.com/terminator-010"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-cyan transition-colors flex items-center gap-1"
            >
              <GithubIcon size={13} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/arif-muhammed-307526223"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-cyan transition-colors flex items-center gap-1"
            >
              <LinkedinIcon size={13} /> LinkedIn
            </a>
          </div>

          <div className="flex items-center gap-2 text-gray-400">
            <Wifi size={13} className="text-accent-emerald" />
            <Battery size={13} className="text-accent-cyan" />
            <span className="text-white font-bold">{timeStr}</span>
            <span className="text-gray-400 text-[11px] hidden md:inline">{dateStr}</span>
          </div>
        </div>
      </div>

      {/* MAIN DESKTOP CANVAS WITH MULTI-WIDGET DASHBOARD */}
      <div className="w-full h-full pt-12 pb-24 px-4 md:px-8 overflow-y-auto relative z-10">
        
        {/* DESKTOP WIDGETS GRID */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          
          {/* Widget 1: Profile & Hero Banner */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-2 glass-panel p-5 rounded-2xl border border-accent-cyan/30 bg-gradient-to-br from-cyan-950/20 via-surface/80 to-purple-950/20 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono text-accent-cyan uppercase tracking-wider font-semibold">
                  // Portfolio Environment
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-accent-emerald/20 border border-accent-emerald/40 text-accent-emerald text-[10px] font-mono">
                  OPEN TO ROLES
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">
                ARIF MUHAMMED
              </h1>
              <p className="text-xs text-gray-300 font-mono leading-relaxed mb-4">
                Multi-Agent AI & Systems Engineer • M.Tech in AI & Data Science @ Alliance University • 3x IEEE Research Author
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2 border-t border-white/10">
              <button
                onClick={() => bringToFront("projects")}
                className="px-4 py-2 rounded-xl bg-accent-cyan/20 border border-accent-cyan/40 text-accent-cyan text-xs font-mono font-bold hover:bg-accent-cyan/30 transition-all flex items-center gap-1.5"
              >
                <FolderKanban size={14} /> Launch 3D Projects
              </button>
              <button
                onClick={() => bringToFront("research")}
                className="px-4 py-2 rounded-xl bg-accent-purple/20 border border-accent-purple/40 text-accent-purple text-xs font-mono font-bold hover:bg-accent-purple/30 transition-all flex items-center gap-1.5"
              >
                <BookOpen size={14} /> IEEE Papers
              </button>
              <button
                onClick={downloadResume}
                className="px-4 py-2 rounded-xl bg-accent-emerald/20 border border-accent-emerald/40 text-accent-emerald text-xs font-mono font-bold hover:bg-accent-emerald/30 transition-all flex items-center gap-1.5"
              >
                <Download size={14} /> Resume PDF
              </button>
            </div>
          </motion.div>

          {/* Widget 2: Live AI Telemetry & Status Monitor */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-5 rounded-2xl border border-accent-emerald/30 bg-gradient-to-br from-emerald-950/20 via-surface/80 to-slate-900/60 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Activity size={18} className="text-accent-emerald" />
                <h3 className="text-sm font-bold text-white font-mono">System Telemetry</h3>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-1.5 whitespace-nowrap">
                  <span className="text-gray-400">Agent DAG</span>
                  <span className="text-accent-emerald font-bold">LangGraph [ONLINE]</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-1.5 whitespace-nowrap">
                  <span className="text-gray-400">Vision Model</span>
                  <span className="text-accent-cyan font-bold">Gemini 2.0 [READY]</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-1.5 whitespace-nowrap">
                  <span className="text-gray-400">Vector Store</span>
                  <span className="text-accent-purple font-bold">ChromaDB [ACTIVE]</span>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-gray-400 shrink-0">Location</span>
                  <span className="text-white font-bold flex items-center justify-end gap-1 text-right">
                    <MapPin size={11} className="text-accent-rose shrink-0" /> Alappuzha, Kerala (Open to Relocation)
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-gray-400">
              <span>Ping: 18ms</span>
              <span className="text-accent-emerald flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" /> 100% Operational
              </span>
            </div>
          </motion.div>

          {/* Widget 3: Desktop Shortcuts App Dock Side Panel */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-panel p-5 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-950/80 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-3">
                // System Applications
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "projects", label: "Projects", icon: FolderKanban, color: "text-accent-cyan" },
                  { id: "research", label: "Research", icon: BookOpen, color: "text-accent-purple" },
                  { id: "skills", label: "Skills", icon: Cpu, color: "text-accent-emerald" },
                  { id: "terminal", label: "Terminal", icon: Terminal, color: "text-accent-amber" },
                  { id: "contact", label: "Contact", icon: Mail, color: "text-accent-rose" },
                ].map((app) => (
                  <button
                    key={app.id}
                    onClick={() => bringToFront(app.id)}
                    className="p-2 rounded-xl bg-black/40 border border-white/10 hover:border-white/30 flex flex-col items-center gap-1 transition-all hover:scale-105"
                  >
                    <app.icon className={app.color} size={18} />
                    <span className="text-[10px] font-mono text-gray-300">{app.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={downloadResume}
              className="mt-3 w-full py-2 rounded-xl bg-accent-emerald/10 hover:bg-accent-emerald/20 border border-accent-emerald/30 text-accent-emerald text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all"
            >
              <FileText size={14} /> Resume.pdf
            </button>
          </motion.div>

          {/* Widget 4: IEEE Research Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 glass-panel p-5 rounded-2xl border border-accent-purple/30 bg-gradient-to-br from-purple-950/20 via-surface/80 to-slate-900/60 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <Award size={18} className="text-accent-amber" />
                  <span className="text-xs font-mono font-bold text-white">IEEE Research Spotlight</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent-purple/20 text-accent-purple border border-accent-purple/40">
                  IEEE ICDBS 2026
                </span>
              </div>

              <h4 className="text-base font-bold text-white mb-1.5">
                Executable Risk Assessment: A Multi-Modal Approach to Autonomous Security Operations
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed font-sans mb-3">
                Combines vision-language models & vulnerability heuristics for real-time autonomous security risk scoring.
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <span className="text-[11px] font-mono text-gray-400">
                Authors: A. Muhammed, V. Vivek, Deepesh
              </span>
              <button
                onClick={() => bringToFront("research")}
                className="px-3 py-1 rounded-lg bg-accent-purple/20 text-accent-purple border border-accent-purple/40 text-xs font-mono font-bold flex items-center gap-1 hover:bg-accent-purple/30 transition-all"
              >
                Explore 3 Papers <ExternalLink size={12} />
              </button>
            </div>
          </motion.div>

          {/* Widget 5: Technical Stack Matrix Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="md:col-span-2 glass-panel p-5 rounded-2xl border border-accent-cyan/30 bg-gradient-to-br from-cyan-950/20 via-surface/80 to-slate-900/60 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Brain size={18} className="text-accent-cyan" />
                  <span className="text-xs font-mono font-bold text-white">Core Technology Stack</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono text-accent-emerald bg-accent-emerald/10 px-2 py-0.5 rounded border border-accent-emerald/30">
                    TCS NQT-IT: 71.1%
                  </span>
                  <span className="text-[10px] font-mono text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded border border-accent-cyan/30">
                    5x Certified
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {[
                  "LangGraph",
                  "LangChain",
                  "CrewAI",
                  "Gemini 2.5",
                  "ChromaDB RAG",
                  "FastAPI",
                  "Spring Boot",
                  "Python",
                  "TypeScript",
                  "PyTorch",
                  "Docker / Render",
                  "AWS (Lambda/S3/SNS)",
                ].map((tech, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-black/40 border border-white/10 text-xs font-mono text-gray-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <span className="text-[11px] font-mono text-accent-emerald flex items-center gap-1">
                <ShieldCheck size={13} /> Oracle OCI & Azure AI Certified
              </span>
              <button
                onClick={() => bringToFront("skills")}
                className="px-3 py-1 rounded-lg bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40 text-xs font-mono font-bold hover:bg-accent-cyan/30 transition-all"
              >
                View Full Stack
              </button>
            </div>
          </motion.div>

        </div>

        {/* BOTTOM LIVE MARQUEE TELEMETRY TICKER STRIP */}
        <div className="max-w-6xl mx-auto mt-4 p-2.5 rounded-xl glass-panel border border-white/10 bg-black/60 overflow-hidden flex items-center gap-3 text-xs font-mono">
          <span className="text-accent-emerald font-bold shrink-0 flex items-center gap-1.5 px-2 py-0.5 rounded bg-accent-emerald/10 border border-accent-emerald/30">
            <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" /> LIVE TELEMETRY
          </span>
          <div className="overflow-hidden whitespace-nowrap w-full">
            <div className="inline-block animate-[marquee_20s_linear_infinite] space-x-8 text-gray-300">
              <span>🚀 Founder AI: 10-Agent LangGraph Startup OS [Live]</span>
              <span>•</span>
              <span>📚 Document Q&A RAG Pipeline (LangChain + ChromaDB)</span>
              <span>•</span>
              <span>🛡️ Guardian Angel AI Emergency Dispatch [Online]</span>
              <span>•</span>
              <span>🐳 Dockerized GNN CVE Vulnerability API [Render]</span>
              <span>•</span>
              <span>📄 3x IEEE Research Publications [Verified]</span>
              <span>•</span>
              <span>🏆 Oracle OCI GenAI & Azure AI Certified</span>
              <span>•</span>
              <span>📊 TCS iON NQT-IT (Nov 2026): 71.10% • Python 73.81% • Verbal 92.12%</span>
            </div>
          </div>
        </div>

        {/* WINDOW RENDERINGS */}
        <WindowFrame
          id="projects"
          title="Featured Projects (3D Deck)"
          icon={<FolderKanban size={15} className="text-accent-cyan" />}
          isOpen={windows.projects.isOpen}
          isMinimized={windows.projects.isMinimized}
          isMaximized={windows.projects.isMaximized}
          zIndex={windows.projects.zIndex}
          onClose={() => closeWindow("projects")}
          onMinimize={() => minimizeWindow("projects")}
          onMaximize={() => maximizeWindow("projects")}
          onFocus={() => bringToFront("projects")}
        >
          <ProjectsApp />
        </WindowFrame>

        <WindowFrame
          id="research"
          title="IEEE Research Publications"
          icon={<BookOpen size={15} className="text-accent-purple" />}
          isOpen={windows.research.isOpen}
          isMinimized={windows.research.isMinimized}
          isMaximized={windows.research.isMaximized}
          zIndex={windows.research.zIndex}
          onClose={() => closeWindow("research")}
          onMinimize={() => minimizeWindow("research")}
          onMaximize={() => maximizeWindow("research")}
          onFocus={() => bringToFront("research")}
        >
          <ResearchApp />
        </WindowFrame>

        <WindowFrame
          id="skills"
          title="Technical Stack & Certifications"
          icon={<Cpu size={15} className="text-accent-emerald" />}
          isOpen={windows.skills.isOpen}
          isMinimized={windows.skills.isMinimized}
          isMaximized={windows.skills.isMaximized}
          zIndex={windows.skills.zIndex}
          onClose={() => closeWindow("skills")}
          onMinimize={() => minimizeWindow("skills")}
          onMaximize={() => maximizeWindow("skills")}
          onFocus={() => bringToFront("skills")}
        >
          <SkillsApp />
        </WindowFrame>

        <WindowFrame
          id="terminal"
          title="Interactive Terminal CLI"
          icon={<Terminal size={15} className="text-accent-amber" />}
          isOpen={windows.terminal.isOpen}
          isMinimized={windows.terminal.isMinimized}
          isMaximized={windows.terminal.isMaximized}
          zIndex={windows.terminal.zIndex}
          onClose={() => closeWindow("terminal")}
          onMinimize={() => minimizeWindow("terminal")}
          onMaximize={() => maximizeWindow("terminal")}
          onFocus={() => bringToFront("terminal")}
        >
          <TerminalApp />
        </WindowFrame>

        <WindowFrame
          id="contact"
          title="Contact & Social Links"
          icon={<Mail size={15} className="text-accent-rose" />}
          isOpen={windows.contact.isOpen}
          isMinimized={windows.contact.isMinimized}
          isMaximized={windows.contact.isMaximized}
          zIndex={windows.contact.zIndex}
          onClose={() => closeWindow("contact")}
          onMinimize={() => minimizeWindow("contact")}
          onMaximize={() => maximizeWindow("contact")}
          onFocus={() => bringToFront("contact")}
        >
          <ContactApp />
        </WindowFrame>

      </div>

      {/* BOTTOM DESKTOP TASKBAR DOCK */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50">
        <div className="glass-dock px-4 py-2 rounded-2xl flex items-center gap-3 md:gap-4 shadow-2xl">
          {[
            { id: "projects", title: "Projects", icon: FolderKanban, color: "text-accent-cyan" },
            { id: "research", title: "Publications", icon: BookOpen, color: "text-accent-purple" },
            { id: "skills", title: "Skills & Certs", icon: Cpu, color: "text-accent-emerald" },
            { id: "terminal", title: "Terminal", icon: Terminal, color: "text-accent-amber" },
            { id: "contact", title: "Contact", icon: Mail, color: "text-accent-rose" },
          ].map((dockItem) => {
            const win = windows[dockItem.id];
            const isActive = win.isOpen && !win.isMinimized;

            return (
              <div key={dockItem.id} className="relative flex flex-col items-center group">
                <motion.button
                  whileHover={{ y: -6, scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleWindow(dockItem.id)}
                  className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-white/20 border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                      : "bg-surface/60 hover:bg-white/10 border border-white/10"
                  }`}
                  title={dockItem.title}
                >
                  <dockItem.icon size={20} className={dockItem.color} />
                </motion.button>

                {/* Active Indicator Dot */}
                {win.isOpen && (
                  <span className={`w-1.5 h-1.5 rounded-full absolute -bottom-1.5 transition-colors ${
                    isActive ? "bg-accent-cyan shadow-[0_0_8px_#00F0FF]" : "bg-gray-500"
                  }`} />
                )}

                {/* Tooltip */}
                <div className="absolute -top-10 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 bg-black/80 text-white font-mono text-[11px] px-2.5 py-1 rounded border border-white/10 whitespace-nowrap">
                  {dockItem.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* COMMAND PALETTE DIALOG */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectApp={bringToFront}
      />

    </div>
  );
};
