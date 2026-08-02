import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Maximize2 } from "lucide-react";

interface WindowFrameProps {
  id: string;
  title: string;
  icon?: ReactNode;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  children: ReactNode;
}

export const WindowFrame = ({
  title,
  icon,
  isOpen,
  isMinimized,
  isMaximized,
  zIndex,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  children,
}: WindowFrameProps) => {
  if (!isOpen || isMinimized) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 15 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        style={{ zIndex }}
        onClick={onFocus}
        className={`fixed glass-panel rounded-2xl flex flex-col overflow-hidden shadow-2xl transition-all duration-300 ${
          isMaximized
            ? "inset-2 md:inset-4 top-10"
            : "top-[7%] left-[3%] right-[3%] md:left-[10%] md:right-[10%] bottom-[12%] max-w-5xl mx-auto"
        }`}
      >
        {/* Top Window Titlebar */}
        <div className="h-10 bg-black/50 border-b border-white/10 flex items-center justify-between px-4 select-none backdrop-blur-md">
          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="w-3.5 h-3.5 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center group transition-colors"
              title="Close"
            >
              <X size={9} className="opacity-0 group-hover:opacity-100 text-black font-bold" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMinimize();
              }}
              className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 hover:bg-yellow-500 flex items-center justify-center group transition-colors"
              title="Minimize"
            >
              <Minus size={9} className="opacity-0 group-hover:opacity-100 text-black font-bold" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMaximize();
              }}
              className="w-3.5 h-3.5 rounded-full bg-green-500/80 hover:bg-green-500 flex items-center justify-center group transition-colors"
              title="Maximize"
            >
              <Maximize2 size={9} className="opacity-0 group-hover:opacity-100 text-black font-bold" />
            </button>
          </div>

          {/* Title & Icon */}
          <div className="flex items-center gap-2 text-xs font-mono text-gray-300 font-semibold tracking-wide">
            {icon}
            <span>{title}</span>
          </div>

          {/* Right Status Badge */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
            <span className="text-[10px] font-mono text-gray-400 hidden sm:inline-block">ACTIVE</span>
          </div>
        </div>

        {/* Window Body Container */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 relative bg-surface/30">
          {children}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
