import { motion } from "framer-motion";
import { cn } from "../utils/cn";

interface BentoCardProps {
  className?: string;
  children: React.ReactNode;
}

export const BentoCard = ({ className, children }: BentoCardProps) => {
  return (
    <motion.div
      whileHover="hover"
      className={cn(
        "relative overflow-hidden rounded-3xl p-8 border border-white/5 bg-[#111111]/60 backdrop-blur-md flex flex-col justify-between group transition-all duration-500",
        className
      )}
      variants={{
        hover: {
          scale: 1.02,
          y: -5,
          boxShadow: "0 20px 40px -10px rgba(0, 240, 255, 0.15)",
          borderColor: "rgba(0, 240, 255, 0.3)",
        },
      }}
    >
      {/* Soft gradient glow on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
      />
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
};
