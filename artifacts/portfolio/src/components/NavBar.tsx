import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const links = ["HERO", "ABOUT", "RESUME", "PORTFOLIO", "CONTACT"];

  return (
    <motion.nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/5 backdrop-blur-md ${scrolled ? 'bg-background/90 py-4' : 'bg-transparent py-6'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="font-mono text-xl font-bold tracking-[0.2em] text-white cursor-pointer"
          onClick={() => scrollTo("hero")}
          data-testid="nav-logo"
        >
          STUDIO<span className="text-primary">_X</span>
        </div>
        
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="text-xs font-mono tracking-widest text-muted-foreground hover:text-white transition-colors"
              data-testid={`nav-link-${link.toLowerCase()}`}
            >
              //{link}
            </button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
