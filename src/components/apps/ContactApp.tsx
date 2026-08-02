import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../Icons";

export const ContactApp = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setIsSent(true);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-2 md:p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* Left Column: Direct Info */}
      <div className="flex flex-col justify-between space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight mb-2">
            Let's Collaborate & Connect
          </h2>
          <p className="text-xs text-gray-300 leading-relaxed font-sans">
            Open to roles in AI/ML Engineering, Multi-Agent Systems Development, Data Science, and Cloud Architecture. Feel free to reach out directly.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-black/40 border border-white/10">
            <div className="p-2.5 rounded-lg bg-accent-cyan/10 text-accent-cyan">
              <Mail size={18} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-gray-400 block uppercase">Email</span>
              <a href="mailto:arifmuhammedsdv@gmail.com" className="text-xs font-mono text-white hover:text-accent-cyan transition-colors">
                arifmuhammedsdv@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-black/40 border border-white/10">
            <div className="p-2.5 rounded-lg bg-accent-emerald/10 text-accent-emerald">
              <Phone size={18} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-gray-400 block uppercase">Phone</span>
              <a href="tel:+919946412078" className="text-xs font-mono text-white hover:text-accent-emerald transition-colors">
                +91 9946412078
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-black/40 border border-white/10">
            <div className="p-2.5 rounded-lg bg-accent-purple/10 text-accent-purple">
              <MapPin size={18} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-gray-400 block uppercase">Location</span>
              <span className="text-xs font-mono text-white">Alappuzha, Kerala / Bengaluru</span>
            </div>
          </div>
        </div>

        {/* Social Cards */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/terminator-010"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs flex items-center justify-center gap-2 transition-all"
          >
            <GithubIcon size={16} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/arif-muhammed-307526223"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 p-3 rounded-xl bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/30 text-accent-cyan font-mono text-xs flex items-center justify-center gap-2 transition-all font-semibold"
          >
            <LinkedinIcon size={16} /> LinkedIn
          </a>
        </div>
      </div>

      {/* Right Column: Contact Form */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
        {isSent ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
            <CheckCircle2 size={48} className="text-accent-emerald animate-bounce" />
            <h3 className="text-lg font-bold text-white">Transmission Received</h3>
            <p className="text-xs text-gray-300 font-mono">
              Thank you, {formState.name}! Your message payload has been logged. I'll get back to you shortly.
            </p>
            <button
              onClick={() => setIsSent(false)}
              className="mt-4 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-gray-300"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-white font-mono">// Transmit Message</h3>
            </div>

            <div>
              <label className="text-[11px] font-mono text-gray-400 block mb-1">Your Name</label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="Arif Muhammed"
                className="w-full bg-black/40 border border-white/10 rounded-lg p-2.5 text-xs text-accent-cyan font-mono outline-none focus:border-accent-cyan transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-gray-400 block mb-1">Your Email</label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="yourname@example.com"
                className="w-full bg-black/40 border border-white/10 rounded-lg p-2.5 text-xs text-accent-cyan font-mono outline-none focus:border-accent-cyan transition-colors"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-gray-400 block mb-1">Message</label>
              <textarea
                required
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Write your message or project inquiry..."
                className="w-full bg-black/40 border border-white/10 rounded-lg p-2.5 text-xs text-accent-cyan font-mono outline-none focus:border-accent-cyan transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-accent-cyan/20 hover:bg-accent-cyan/30 border border-accent-cyan/40 text-accent-cyan font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <Send size={15} />
              Transmit Packet
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
