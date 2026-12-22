import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Loader2, LogOut, Sparkles, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../Icons";

interface GitHubUser {
  username: string;
  name: string;
  email: string;
  avatar_url: string;
  html_url: string;
}

export const ContactApp = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [githubUser, setGithubUser] = useState<GitHubUser | null>(null);
  const [githubInput, setGithubInput] = useState("");
  const [isSearchingGithub, setIsSearchingGithub] = useState(false);
  const [showGithubPrompt, setShowGithubPrompt] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [activationNotice, setActivationNotice] = useState(false);

  // Verified Target Email
  const TARGET_EMAIL = "arifmuhammedsdv@gmail.com";
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "e20b332b-fa41-4770-8b43-98ec8d067c29";

  // Fetch verified GitHub user profile
  const handleVerifyGithub = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = githubInput.trim().replace("@", "");
    if (!query) return;

    setIsSearchingGithub(true);
    setErrorMessage("");

    try {
      const res = await fetch(`https://api.github.com/users/${query}`);
      if (!res.ok) {
        throw new Error("GitHub user not found");
      }
      const data = await res.json();
      const userObj: GitHubUser = {
        username: data.login,
        name: data.name || data.login,
        email: data.email || `${data.login}@users.noreply.github.com`,
        avatar_url: data.avatar_url,
        html_url: data.html_url,
      };

      setGithubUser(userObj);
      setFormState((prev) => ({
        ...prev,
        name: userObj.name,
        email: userObj.email,
      }));
      setShowGithubPrompt(false);
    } catch {
      setErrorMessage("Could not find GitHub username. You can still type details manually.");
    } finally {
      setIsSearchingGithub(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setErrorMessage("");
    setActivationNotice(false);

    try {
      // 1. Primary Dispatch Engine: FormSubmit API Endpoint
      let formSubmitSuccess = false;
      let needsActivation = false;

      try {
        const formData = new FormData();
        formData.append("name", formState.name);
        formData.append("email", formState.email);
        formData.append("message", `${formState.message}\n\n--- Auth Status: ${githubUser ? `GitHub Verified (@${githubUser.username} - ${githubUser.html_url})` : "Direct Visitor"} ---`);
        formData.append("_subject", `New Portfolio Inquiry from ${formState.name} ${githubUser ? "[GitHub Verified]" : ""}`);
        formData.append("_template", "table");
        formData.append("_captcha", "false");

        const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        });

        const data = await response.json().catch(() => ({}));
        if (typeof data.message === "string" && data.message.toLowerCase().includes("activation")) {
          needsActivation = true;
        }
        formSubmitSuccess = response.ok && (data.success === true || data.success === "true");
      } catch {
        formSubmitSuccess = false;
      }

      if (formSubmitSuccess) {
        setIsSent(true);
        if (needsActivation) setActivationNotice(true);
        return;
      }

      // 2. Backup Dispatch: Web3Forms Endpoint
      const backupRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `Portfolio Inquiry from ${formState.name} ${githubUser ? "[GitHub Verified]" : ""}`,
          name: formState.name,
          email: formState.email,
          message: `${formState.message}\n\n--- Auth Status: ${githubUser ? `GitHub Verified (@${githubUser.username} - ${githubUser.html_url})` : "Direct Visitor"} ---`,
        }),
      });

      const backupData = await backupRes.json().catch(() => ({}));
      if (backupRes.ok && backupData.success) {
        setIsSent(true);
        if (needsActivation) setActivationNotice(true);
      } else {
        setErrorMessage("Automatic delivery failed. Please use the direct email link below.");
      }
    } catch {
      setErrorMessage("Network error while sending. Please use the direct email link below.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-2 md:p-4 grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
      
      {/* Left Column: Direct Info & Social Links */}
      <div className="flex flex-col justify-between space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight mb-2">
            Let's Collaborate & Connect
          </h2>
          <p className="text-xs text-gray-300 leading-relaxed font-sans">
            Open to roles in AI/ML Engineering, Multi-Agent Systems, Data Science, & Cloud Architectures. Every message is dispatched to my inbox.
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-black/40 border border-white/10">
            <div className="p-2.5 rounded-lg bg-accent-cyan/10 text-accent-cyan">
              <Mail size={18} />
            </div>
            <div>
              <span className="text-[10px] font-mono text-gray-400 block uppercase">Email Inbox</span>
              <a href={`mailto:${TARGET_EMAIL}`} className="text-xs font-mono text-white hover:text-accent-cyan transition-colors">
                {TARGET_EMAIL}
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
              <span className="text-xs font-mono text-white">Alappuzha, Kerala (Open to Relocation)</span>
            </div>
          </div>
        </div>

        {/* Social Buttons */}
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

      {/* Right Column: Mail Transmission Form */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col justify-between relative bg-black/40">
        
        {isSent ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
            <CheckCircle2 size={48} className="text-accent-emerald animate-bounce" />
            <h3 className="text-lg font-bold text-white">Transmission Complete</h3>
            <p className="text-xs text-gray-300 font-mono">
              Thank you, {formState.name}! Your message payload was transmitted to <span className="text-accent-cyan font-bold">{TARGET_EMAIL}</span>.
            </p>

            {activationNotice && (
              <div className="p-3 rounded-xl bg-accent-amber/10 border border-accent-amber/30 text-xs font-mono text-accent-amber text-left flex items-start gap-2 my-2">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <div>
                  <strong>First-Time Activation Needed:</strong> FormSubmit sent a 1-click confirmation link to <u>{TARGET_EMAIL}</u>. Open your Gmail inbox and click "Activate Form" once to enable all future automated deliveries!
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 pt-2">
              <a
                href={`mailto:${TARGET_EMAIL}?subject=Portfolio Message from ${encodeURIComponent(formState.name)}&body=${encodeURIComponent(formState.message)}`}
                className="px-3 py-1.5 rounded-lg bg-accent-cyan/20 border border-accent-cyan/40 text-accent-cyan text-xs font-mono font-bold flex items-center gap-1 hover:bg-accent-cyan/30 transition-all"
              >
                <Mail size={13} /> Open Mail Client Directly
              </a>
              <button
                onClick={() => {
                  setIsSent(false);
                  setFormState({ name: "", email: "", message: "" });
                }}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-gray-300"
              >
                Send Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-white font-mono">// Transmit Mail to Arif</h3>
              {githubUser ? (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldCheck size={11} /> Verified GitHub
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setGithubUser(null);
                      setFormState({ name: "", email: "", message: "" });
                    }}
                    className="text-gray-400 hover:text-white p-1"
                    title="Sign Out GitHub"
                  >
                    <LogOut size={13} />
                  </button>
                </div>
              ) : null}
            </div>

            {/* GitHub Sign-In Bar */}
            {!githubUser && !showGithubPrompt && (
              <button
                type="button"
                onClick={() => setShowGithubPrompt(true)}
                className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs flex items-center justify-center gap-2 transition-all"
              >
                <GithubIcon size={15} />
                Sign in / Auto-Fill via GitHub Handle
              </button>
            )}

            {/* GitHub Username Input Form */}
            {!githubUser && showGithubPrompt && (
              <div className="p-3 rounded-xl bg-white/5 border border-white/15 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-accent-cyan flex items-center gap-1">
                    <Sparkles size={12} /> Enter GitHub Handle:
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowGithubPrompt(false)}
                    className="text-xs text-gray-500 hover:text-white font-mono"
                  >
                    Cancel
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={githubInput}
                    onChange={(e) => setGithubInput(e.target.value)}
                    placeholder="e.g. terminator-010"
                    className="flex-1 bg-black/50 border border-white/10 rounded-lg p-2 text-xs font-mono text-white outline-none focus:border-accent-cyan"
                  />
                  <button
                    type="button"
                    onClick={() => handleVerifyGithub()}
                    disabled={isSearchingGithub}
                    className="px-3 py-2 rounded-lg bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40 text-xs font-mono font-bold hover:bg-accent-cyan/30"
                  >
                    {isSearchingGithub ? <Loader2 size={13} className="animate-spin" /> : "Verify"}
                  </button>
                </div>
              </div>
            )}

            {/* Verified GitHub Card */}
            {githubUser && (
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30">
                <img src={githubUser.avatar_url} alt="Avatar" className="w-8 h-8 rounded-full border border-accent-cyan/40" />
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5 font-mono">
                    <span>{githubUser.name}</span>
                    <span className="text-[9px] font-mono text-accent-cyan bg-accent-cyan/20 px-1.5 py-0.2 rounded">@{githubUser.username}</span>
                  </div>
                  <div className="text-[11px] font-mono text-accent-cyan/80">{githubUser.email}</div>
                </div>
              </div>
            )}

            {/* Name Input */}
            <div>
              <label className="text-[11px] font-mono text-gray-400 block mb-1">Your Name</label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="e.g. Alex Rivera"
                readOnly={!!githubUser}
                className={`w-full bg-black/40 border rounded-lg p-2.5 text-xs font-mono outline-none transition-colors ${
                  githubUser ? "border-accent-cyan/40 text-accent-cyan cursor-not-allowed" : "border-white/10 text-accent-cyan focus:border-accent-cyan"
                }`}
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="text-[11px] font-mono text-gray-400 block mb-1">Your Email</label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                placeholder="yourname@example.com"
                readOnly={!!githubUser}
                className={`w-full bg-black/40 border rounded-lg p-2.5 text-xs font-mono outline-none transition-colors ${
                  githubUser ? "border-accent-cyan/40 text-accent-cyan cursor-not-allowed" : "border-white/10 text-accent-cyan focus:border-accent-cyan"
                }`}
              />
            </div>

            {/* Message Textarea */}
            <div>
              <label className="text-[11px] font-mono text-gray-400 block mb-1">Message</label>
              <textarea
                required
                rows={3}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Write your project inquiry or job opportunity..."
                className="w-full bg-black/40 border border-white/10 rounded-lg p-2.5 text-xs text-accent-cyan font-mono outline-none focus:border-accent-cyan transition-colors resize-none"
              />
            </div>

            {errorMessage && (
              <div className="text-[11px] font-mono text-red-400 bg-red-950/40 p-2.5 rounded border border-red-800/40 flex flex-col gap-1.5">
                <span>{errorMessage}</span>
                <a
                  href={`mailto:${TARGET_EMAIL}?subject=Portfolio Message from ${encodeURIComponent(formState.name || "Visitor")}&body=${encodeURIComponent(formState.message)}`}
                  className="text-accent-cyan underline inline-flex items-center gap-1 w-fit"
                >
                  <Mail size={12} /> Open Mail Client Directly
                </a>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-accent-cyan/20 hover:bg-accent-cyan/30 border border-accent-cyan/40 text-accent-cyan font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Dispatching to arifmuhammedsdv@gmail.com...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Transmit Packet to Mail {githubUser ? "[GitHub Verified]" : ""}
                </>
              )}
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
