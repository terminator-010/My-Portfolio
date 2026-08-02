import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";

export interface ArchitectureData {
  title: string;
  points: string[];
  githubLink: string;
}

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  data: ArchitectureData | null;
}

export const ArchitectureDrawer = ({ isOpen, onClose, data }: DrawerProps) => {
  return (
    <AnimatePresence>
      {isOpen && data && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-[#0A0A0A] border-l border-[#222] z-50 p-8 shadow-2xl flex flex-col"
          >
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-bold font-mono text-white">Architecture Details</h3>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-[#222] text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar">
              <h4 className="text-xl text-accent-blue mb-6 font-semibold">{data.title}</h4>
              
              <ul className="space-y-4 mb-8">
                {data.points.map((point, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 + 0.2 }}
                    className="flex gap-3 text-gray-300 font-mono text-sm leading-relaxed"
                  >
                    <span className="text-accent-green shrink-0 mt-1">{">"}</span>
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.a
              href={data.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 flex items-center justify-center gap-2 w-full py-4 bg-white text-black font-mono font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors"
            >
              <ExternalLink size={18} />
              View Source Repository
            </motion.a>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
