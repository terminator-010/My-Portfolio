import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  FolderKanban,
  BookOpen,
  Cpu,
  Terminal,
  Mail,
  Download,
  ExternalLink,
  Command,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectApp: (appId: string) => void;
}

interface CommandItem {
  id: string;
  category: "Applications" | "Projects" | "Research" | "Quick Actions";
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette = ({ isOpen, onClose, onSelectApp }: CommandPaletteProps) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const items: CommandItem[] = [
    // Apps
    {
      id: "app-projects",
      category: "Applications",
      title: "Projects.app",
      subtitle: "Launch 3D Card Deck with Guardian Angel AI, Founder AI, EV Dashboard",
      icon: <FolderKanban size={16} className="text-accent-cyan" />,
      action: () => {
        onSelectApp("projects");
        onClose();
      },
    },
    {
      id: "app-research",
      category: "Applications",
      title: "Research.app",
      subtitle: "View 3 IEEE Research Publications & IEEE conference papers",
      icon: <BookOpen size={16} className="text-accent-purple" />,
      action: () => {
        onSelectApp("research");
        onClose();
      },
    },
    {
      id: "app-skills",
      category: "Applications",
      title: "Skills.app",
      subtitle: "Browse AI/ML stack, Experience, Cloud certs (OCI, Azure), TCS iON NQT-IT (71.10%), & Education",
      icon: <Cpu size={16} className="text-accent-emerald" />,
      action: () => {
        onSelectApp("skills");
        onClose();
      },
    },
    {
      id: "app-terminal",
      category: "Applications",
      title: "Terminal.app",
      subtitle: "Interactive CLI console (arif@systems:~$)",
      icon: <Terminal size={16} className="text-accent-amber" />,
      action: () => {
        onSelectApp("terminal");
        onClose();
      },
    },
    {
      id: "app-contact",
      category: "Applications",
      title: "Contact.app",
      subtitle: "Send a message or get direct contact details & socials",
      icon: <Mail size={16} className="text-accent-rose" />,
      action: () => {
        onSelectApp("contact");
        onClose();
      },
    },

    // Projects
    {
      id: "proj-guardian",
      category: "Projects",
      title: "Guardian Angel AI",
      subtitle: "Gemini 2.0 Vision emergency safety & Amber Alert system",
      icon: <ExternalLink size={16} className="text-accent-cyan" />,
      action: () => {
        window.open("https://guardian-angel-ai.vercel.app", "_blank");
        onClose();
      },
    },
    {
      id: "proj-founder",
      category: "Projects",
      title: "Founder AI",
      subtitle: "Multi-agent startup operating system (LangGraph + ChromaDB)",
      icon: <ExternalLink size={16} className="text-accent-purple" />,
      action: () => {
        window.open("https://founder-ai-one.vercel.app/", "_blank");
        onClose();
      },
    },

    {
      id: "proj-rag",
      category: "Projects",
      title: "Document Q&A RAG Pipeline",
      subtitle: "Grounded PDF chatbot (LangChain + ChromaDB + Gemini 2.5 Flash)",
      icon: <ExternalLink size={16} className="text-accent-cyan" />,
      action: () => {
        onSelectApp("projects");
        onClose();
      },
    },
    {
      id: "proj-career",
      category: "Projects",
      title: "Skill-to-Career Mapping Agent",
      subtitle: "Tool-calling LangChain agent (Gemini 2.5 Flash + Tavily + JSearch)",
      icon: <ExternalLink size={16} className="text-accent-emerald" />,
      action: () => {
        onSelectApp("projects");
        onClose();
      },
    },
    {
      id: "proj-vuln",
      category: "Projects",
      title: "Autonomous Vulnerability Detection",
      subtitle: "GNN + Transformer source-code vulnerability pipeline (10k+ CVEs)",
      icon: <ExternalLink size={16} className="text-accent-rose" />,
      action: () => {
        onSelectApp("projects");
        onClose();
      },
    },

    // Quick Actions
    {
      id: "action-resume",
      category: "Quick Actions",
      title: "Download Resume PDF",
      subtitle: "Get Arif Muhammed's updated resume (Arif_Muhammed_Resume.pdf)",
      icon: <Download size={16} className="text-accent-emerald" />,
      action: () => {
        const link = document.createElement("a");
        link.href = "/Arif_Muhammed_Resume.pdf";
        link.download = "Arif_Muhammed_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        onClose();
      },
    },
    {
      id: "action-github",
      category: "Quick Actions",
      title: "Visit GitHub Profile",
      subtitle: "github.com/terminator-010",
      icon: <GithubIcon size={16} className="text-gray-300" />,
      action: () => {
        window.open("https://github.com/terminator-010", "_blank");
        onClose();
      },
    },
    {
      id: "action-linkedin",
      category: "Quick Actions",
      title: "Visit LinkedIn Profile",
      subtitle: "linkedin.com/in/arif-muhammed-307526223",
      icon: <LinkedinIcon size={16} className="text-accent-cyan" />,
      action: () => {
        window.open("https://www.linkedin.com/in/arif-muhammed-307526223", "_blank");
        onClose();
      },
    },
  ];

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-16 md:pt-24 px-4 bg-black/70 backdrop-blur-md">
        
        {/* Backdrop click to close */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.15 }}
          className="relative w-full max-w-2xl glass-panel rounded-2xl border border-white/20 shadow-2xl overflow-hidden bg-[#0A0A12]/90 flex flex-col z-10"
        >
          {/* Top Search Input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-black/40">
            <Search size={18} className="text-accent-cyan" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search apps, projects, research papers, or actions... (Esc to exit)"
              className="w-full bg-transparent text-white font-mono text-sm outline-none placeholder:text-gray-500"
            />
            {query ? (
              <button
                onClick={() => setQuery("")}
                className="p-1 text-gray-400 hover:text-white"
              >
                <X size={16} />
              </button>
            ) : (
              <span className="text-[10px] font-mono text-gray-500 bg-white/5 border border-white/10 px-2 py-0.5 rounded flex items-center gap-1">
                <Command size={10} /> K
              </span>
            )}
          </div>

          {/* Results List */}
          <div className="max-h-[380px] overflow-y-auto p-2 space-y-1">
            {filteredItems.length === 0 ? (
              <div className="p-8 text-center text-gray-500 font-mono text-xs">
                No matching results found for "{query}"
              </div>
            ) : (
              filteredItems.map((item, index) => {
                const isSelected = index === selectedIndex;

                return (
                  <div
                    key={item.id}
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? "bg-accent-cyan/15 border border-accent-cyan/30 text-white"
                        : "hover:bg-white/5 border border-transparent text-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-xs font-mono font-bold text-white flex items-center gap-2">
                          <span>{item.title}</span>
                          <span className="text-[10px] font-mono text-gray-500 uppercase px-1.5 py-0.2 rounded bg-white/5 border border-white/10">
                            {item.category}
                          </span>
                        </div>
                        <div className="text-[11px] font-sans text-gray-400 mt-0.5">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <span className="text-[10px] font-mono text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded border border-accent-cyan/20">
                        ↵ Press Enter
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Shortcuts hint */}
          <div className="px-4 py-2 bg-black/60 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-gray-500">
            <div className="flex items-center gap-3">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>Esc Close</span>
            </div>
            <span>ARIF OS Command Center</span>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
};
