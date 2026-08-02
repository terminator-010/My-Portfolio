import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Terminal, Download } from "lucide-react";
import { Link } from "react-router-dom";

const TAGLINES = [
  "Software Engineer",
  "Systems Builder",
  "ML & NLP Architect",
];

export const Hero = () => {
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % TAGLINES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      {/* Background radial gradient for focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.03)_0,transparent_50%)] pointer-events-none" />

      <div className="text-center z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1
            className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6 glitch-wrapper"
            data-text="AKASH SINGH"
          >
            AKASH SINGH
          </h1>
        </motion.div>

        <div className="h-12 mb-6 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.h2
              key={taglineIndex}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="text-2xl md:text-3xl text-accent-blue font-mono font-semibold"
            >
              {TAGLINES[taglineIndex]}
            </motion.h2>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-mono leading-relaxed"
        >
          I build systems. Python, C++, and figuring out how to make things fast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link to="/projects" className="group relative px-8 py-4 bg-transparent border border-accent-blue text-accent-blue font-mono text-sm uppercase tracking-wider overflow-hidden hover:text-background transition-colors duration-300 inline-block text-center cursor-none">
            <div className="absolute inset-0 bg-accent-blue -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Terminal size={18} />
              Initialize Projects
            </span>
          </Link>

          <a href="/Akash_Singh_SDE.pdf" target="_blank" rel="noopener noreferrer" className="group px-8 py-4 bg-surface border border-[#333] text-white font-mono text-sm uppercase tracking-wider hover:bg-[#222] hover:border-gray-500 transition-all duration-300 flex items-center justify-center gap-2 cursor-none">
            <Download size={18} className="text-gray-400 group-hover:text-white transition-colors" />
            Access Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};
