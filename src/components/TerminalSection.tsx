import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

export const TerminalSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const [sequence, setSequence] = useState(0);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    
    // Sequence 1: Display about text (wait 3s)
    const t1 = setTimeout(() => setSequence(1), 3000);
    // Sequence 2: Type ping command (wait 5s)
    const t2 = setTimeout(() => setSequence(2), 5000);
    // Sequence 3: Reveal Form (wait 7s)
    const t3 = setTimeout(() => setSequence(3), 7000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isInView]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div ref={containerRef} className="w-full flex flex-col items-center justify-center relative bg-background z-10 px-4">
      
      <div className="w-full max-w-4xl relative rounded-xl overflow-hidden bg-[#0A0A0A] border border-[#333] shadow-[0_0_30px_rgba(0,0,0,0.8)]">
        {/* CRT Scanline Overlay */}
        <div className="crt-overlay" />
        
        {/* Window Chrome */}
        <div className="h-10 bg-[#1A1A1A] border-b border-[#333] flex items-center px-4 relative">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 text-gray-500 font-mono text-xs">
            akash@systems: ~
          </div>
        </div>

        {/* Terminal Content */}
        <div className="p-6 md:p-10 font-mono text-sm md:text-base leading-relaxed min-h-[500px]">
          
          {/* Block 1 */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-gray-300">
              <span className="text-accent-green font-bold">akash@systems:~$</span>
              {isInView && (
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "auto" }}
                  transition={{ duration: 1.5, delay: 1, ease: "linear" }}
                  className="overflow-hidden whitespace-nowrap inline-block"
                >
                  cat about_akash.txt
                </motion.span>
              )}
            </div>
            
            {sequence >= 1 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-gray-400 terminal-text max-w-2xl"
              >
                "I'm into system design. Not the abstract kind—actual backend architecture, database optimization, handling scale, security that isn't theater. Looking for roles where 'fast enough' isn't acceptable."
              </motion.div>
            )}
          </div>

          {/* Block 2 */}
          {sequence >= 2 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-accent-green font-bold">akash@systems:~$</span>
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "auto" }}
                  transition={{ duration: 1, ease: "linear" }}
                  className="overflow-hidden whitespace-nowrap inline-block"
                >
                  ./execute ping_akash.sh
                </motion.span>
              </div>
            </div>
          )}

          {/* Form / Success Block */}
          {sequence >= 3 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
            >
              {isSubmitted ? (
                <div className="text-accent-green terminal-text">
                  [SUCCESS] Data packet transmitted securely. I'll get back to you shortly.
                  <span className="animate-pulse ml-2">_</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-md relative z-20">
                  <div className="flex flex-col">
                    <label className="text-gray-500 text-xs mb-2">{"// TARGET: NAME"}</label>
                    <input 
                      type="text" 
                      required
                      value={formState.name}
                      onChange={e => setFormState({...formState, name: e.target.value})}
                      className="bg-transparent border border-[#333] rounded-md p-3 text-accent-green focus:outline-none focus:border-accent-green focus:shadow-[0_0_10px_rgba(57,255,20,0.3)] transition-all font-mono"
                      placeholder="ENTER_NAME"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-gray-500 text-xs mb-2">{"// TARGET: EMAIL"}</label>
                    <input 
                      type="email" 
                      required
                      value={formState.email}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                      className="bg-transparent border border-[#333] rounded-md p-3 text-accent-green focus:outline-none focus:border-accent-green focus:shadow-[0_0_10px_rgba(57,255,20,0.3)] transition-all font-mono"
                      placeholder="ENTER_EMAIL"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-gray-500 text-xs mb-2">{"// PAYLOAD"}</label>
                    <textarea 
                      required
                      rows={4}
                      value={formState.message}
                      onChange={e => setFormState({...formState, message: e.target.value})}
                      className="bg-transparent border border-[#333] rounded-md p-3 text-accent-green focus:outline-none focus:border-accent-green focus:shadow-[0_0_10px_rgba(57,255,20,0.3)] transition-all resize-none font-mono"
                      placeholder="ENTER_MESSAGE"
                    />
                  </div>
                  
                  <button type="submit" className="self-start mt-2 px-8 py-3 bg-[#111] border border-accent-green text-accent-green hover:bg-accent-green hover:text-black transition-colors font-bold tracking-wider cursor-none">
                    [ Send_Request ]
                  </button>
                </form>
              )}
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};
