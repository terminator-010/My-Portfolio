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
      isOpen: true, // Default open on load!
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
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
      [id]: { ...prev[id], zIndex: nextZ, isMinimized: false },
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
      <div className="h-8 glass-topbar fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 text-xs font-mono text-gray-300">
        {/* Left Side: OS & Active Window Info */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 font-bold text-white">
            <Sparkles size={14} className="text-accent-cyan animate-pulse" />
            <span className="tracking-wider">ARIF OS</span>
          </div>
          <span className="text-gray-600">|</span>
          <span className="text-accent-cyan font-semibold">
            {activeWindow ? activeWindow.title : "Desktop Workspace"}
          </span>
          <div className="hidden md:flex items-center gap-2 text-[11px] text-gray-400">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" />
            <span>M.Tech AI & Data Science</span>
          </div>
        </div>

        {/* Right Side: Command Search, Telemetry, & Clock */}
        <div className="flex items-center gap-3">
          {/* Command Search Bar Trigger */}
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

          {/* Download Resume Quick Button */}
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

      {/* MAIN DESKTOP CANVAS */}
      <div className="w-full h-full pt-10 pb-20 px-6 flex flex-col justify-between relative z-10">
        
        {/* Top Desktop Watermark / Intro Banner */}
        <div className="flex flex-col items-start justify-start max-w-xl text-left pt-2 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-4 rounded-2xl border border-white/10 max-w-md bg-black/40 backdrop-blur-md"
          >
            <span className="text-[11px] font-mono text-accent-cyan uppercase tracking-wider block font-semibold mb-1">
              // Portfolio Environment
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-1">
              ARIF MUHAMMED
            </h1>
            <p className="text-xs text-gray-300 font-mono leading-relaxed mb-3">
              Multi-Agent AI & Systems Engineer • M.Tech AI @ Alliance Univ • 3x IEEE Author
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => bringToFront("projects")}
                className="px-3 py-1.5 rounded-lg bg-accent-cyan/20 border border-accent-cyan/40 text-accent-cyan text-xs font-mono font-bold hover:bg-accent-cyan/30 transition-all"
              >
                Launch 3D Projects
              </button>
              <button
                onClick={downloadResume}
                className="px-3 py-1.5 rounded-lg bg-accent-emerald/20 border border-accent-emerald/40 text-accent-emerald text-xs font-mono font-bold hover:bg-accent-emerald/30 transition-all flex items-center gap-1.5"
              >
                <Download size={13} /> Download Resume
              </button>
            </div>
          </motion.div>
        </div>

        {/* DESKTOP SHORTCUT ICONS (Right Side Grid) */}
        <div className="absolute top-14 right-6 flex flex-col gap-4 items-end">
          {[
            { id: "projects", label: "Projects.app", icon: FolderKanban, color: "text-accent-cyan" },
            { id: "research", label: "Research.app", icon: BookOpen, color: "text-accent-purple" },
            { id: "skills", label: "Skills.app", icon: Cpu, color: "text-accent-emerald" },
            { id: "terminal", label: "Terminal.app", icon: Terminal, color: "text-accent-amber" },
            { id: "contact", label: "Contact.app", icon: Mail, color: "text-accent-rose" },
          ].map((app) => (
            <motion.button
              key={app.id}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleWindow(app.id)}
              className="flex flex-col items-center gap-1 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl glass-panel border border-white/15 flex items-center justify-center shadow-lg group-hover:border-accent-cyan/50 transition-all group-hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] bg-surface/80">
                <app.icon className={`${app.color} group-hover:scale-110 transition-transform`} size={22} />
              </div>
              <span className="text-[11px] font-mono text-gray-300 bg-black/60 px-2 py-0.5 rounded border border-white/10 group-hover:text-white">
                {app.label}
              </span>
            </motion.button>
          ))}

          {/* Desktop Shortcut for Resume.pdf */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={downloadResume}
            className="flex flex-col items-center gap-1 group cursor-pointer mt-2"
          >
            <div className="w-12 h-12 rounded-2xl glass-panel border border-accent-emerald/30 flex items-center justify-center shadow-lg group-hover:border-accent-emerald transition-all group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] bg-emerald-950/40">
              <FileText className="text-accent-emerald group-hover:scale-110 transition-transform" size={22} />
            </div>
            <span className="text-[11px] font-mono text-accent-emerald bg-black/60 px-2 py-0.5 rounded border border-accent-emerald/30 font-semibold">
              Resume.pdf
            </span>
          </motion.button>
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
