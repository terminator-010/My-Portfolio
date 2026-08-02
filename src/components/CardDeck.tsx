import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCw, ExternalLink, BookOpen } from "lucide-react";
import { GithubIcon } from "./Icons";

export interface CardDeckItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metrics?: string[];
  tags: string[];
  gradient: string;
  badge?: string;
  githubUrl?: string;
  liveUrl?: string;
  doi?: string;
  architectureDetails?: {
    overview: string;
    highlights: string[];
    techStack: string;
  };
}

interface CardDeckProps {
  items: CardDeckItem[];
}

export const CardDeck = ({ items }: CardDeckProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 relative select-none">
      
      {/* Top Deck Header Indicator */}
      <div className="w-full flex items-center justify-between max-w-2xl px-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-accent-cyan/80 font-semibold tracking-wider uppercase">
            3D Card Deck
          </span>
          <span className="text-xs font-mono text-gray-400">
            ({currentIndex + 1} / {items.length})
          </span>
        </div>
        <div className="flex items-center gap-1">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsFlipped(false);
                setCurrentIndex(idx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-6 bg-accent-cyan" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main 3D Card Stack Container */}
      <div className="w-full max-w-xl flex-1 flex items-center justify-center relative perspective-1000 my-2">
        
        {/* Background Stacked Shadow Cards (Depth Effect) */}
        {items.map((item, idx) => {
          const offset = (idx - currentIndex + items.length) % items.length;
          if (offset > 2) return null; // Show top 3 cards in depth stack

          const isTop = offset === 0;
          const translateY = offset * 12;
          const translateZ = -offset * 40;
          const scale = 1 - offset * 0.05;
          const opacity = 1 - offset * 0.3;

          return (
            <motion.div
              key={item.id}
              ref={isTop ? cardRef : null}
              onMouseMove={isTop ? handleMouseMove : undefined}
              onMouseLeave={isTop ? handleMouseLeave : undefined}
              animate={{
                y: translateY,
                z: translateZ,
                scale,
                opacity,
                rotateX: isTop ? -mousePos.y * 12 : 0,
                rotateY: isTop ? mousePos.x * 12 : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
              }}
              style={{
                zIndex: items.length - offset,
                transformStyle: "preserve-3d",
              }}
              className={`absolute w-full max-w-lg min-h-[380px] md:min-h-[420px] rounded-2xl p-6 glass-panel border border-white/10 shadow-2xl bg-gradient-to-br ${item.gradient} flex flex-col justify-between overflow-hidden cursor-pointer`}
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-cyan via-accent-emerald to-accent-purple" />

              {/* CARD FRONT SIDE */}
              {!isFlipped || !isTop ? (
                <div className="flex flex-col h-full justify-between relative z-10">
                  <div>
                    {/* Badge & Subtitle */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan font-medium">
                        {item.subtitle}
                      </span>
                      {item.badge && (
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/40">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight font-sans">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed font-sans mb-4">
                      {item.description}
                    </p>

                    {/* Metrics / Highlights */}
                    {item.metrics && item.metrics.length > 0 && (
                      <div className="flex flex-col gap-2 my-3">
                        {item.metrics.map((m, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-accent-emerald shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                            <span className="text-xs font-mono text-gray-200">{m}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom Action Footer */}
                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-black/40 border border-white/10 text-[11px] font-mono text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        {item.githubUrl && (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-1.5 text-xs font-mono"
                          >
                            <GithubIcon size={14} />
                            Code
                          </a>
                        )}
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 rounded-lg bg-accent-cyan/20 hover:bg-accent-cyan/30 text-accent-cyan border border-accent-cyan/40 transition-colors flex items-center gap-1.5 text-xs font-mono font-semibold"
                          >
                            <ExternalLink size={14} />
                            Live Demo
                          </a>
                        )}
                        {item.doi && (
                          <a
                            href={`https://doi.org/${item.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 rounded-lg bg-accent-purple/20 hover:bg-accent-purple/30 text-accent-purple border border-accent-purple/40 transition-colors flex items-center gap-1.5 text-xs font-mono"
                          >
                            <BookOpen size={14} />
                            IEEE DOI
                          </a>
                        )}
                      </div>

                      {item.architectureDetails && isTop && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsFlipped(true);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-200 text-xs font-mono flex items-center gap-1.5 transition-all"
                        >
                          <RotateCw size={13} className="text-accent-cyan" />
                          Details
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* CARD BACK SIDE (FLIPPED) */
                <div className="flex flex-col h-full justify-between relative z-10 text-left">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                      <span className="text-xs font-mono text-accent-cyan font-bold uppercase tracking-wider">
                        // Architecture & Specs
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsFlipped(false);
                        }}
                        className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-mono text-gray-300 flex items-center gap-1"
                      >
                        <RotateCw size={12} /> Flip Back
                      </button>
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans mb-4">
                      {item.architectureDetails?.overview}
                    </p>

                    <div className="mb-4">
                      <span className="text-[11px] font-mono text-accent-emerald uppercase block mb-1.5 font-semibold">
                        Key Highlights
                      </span>
                      <ul className="space-y-1.5">
                        {item.architectureDetails?.highlights.map((h, i) => (
                          <li key={i} className="text-xs text-gray-300 font-mono flex items-start gap-2">
                            <span className="text-accent-cyan">{">"}</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <span className="text-[11px] font-mono text-gray-400 block mb-1">
                      Tech Stack Architecture:
                    </span>
                    <p className="text-xs font-mono text-accent-cyan bg-black/40 p-2 rounded border border-white/5">
                      {item.architectureDetails?.techStack}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Controls Bar */}
      <div className="w-full max-w-md flex items-center justify-between gap-4 mt-2">
        <button
          onClick={handlePrev}
          className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white font-mono text-xs flex items-center gap-2 transition-all active:scale-95"
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        <span className="text-xs font-mono text-gray-400 hidden sm:inline-block">
          Use ← / → keys to navigate
        </span>

        <button
          onClick={handleNext}
          className="px-4 py-2 rounded-xl bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/30 text-accent-cyan font-mono text-xs flex items-center gap-2 transition-all active:scale-95 font-semibold"
        >
          Next
          <ChevronRight size={16} />
        </button>
      </div>

    </div>
  );
};
