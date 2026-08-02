import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Architecture", href: "/architecture" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const TopNav = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="text-white font-mono font-bold tracking-tighter text-xl hover:text-accent-blue transition-colors">
          AKASH_SINGH
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-gray-400 font-mono text-sm hover:text-accent-green transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="md:hidden flex items-center gap-4">
           {NAV_LINKS.slice(1).map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-gray-400 font-mono text-xs hover:text-accent-green transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};
