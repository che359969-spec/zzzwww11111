import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.png";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = (clientX - left) / width;
    const yVal = (clientY - top) / height;
    
    ref.current.style.setProperty("--mouse-x", `${x * 100}%`);
    ref.current.style.setProperty("--mouse-y", `${yVal * 100}%`);
  };

  return (
    <section 
      id="hero" 
      ref={ref}
      className="relative w-full h-[100dvh] overflow-hidden flex items-center justify-center bg-background"
      onMouseMove={handleMouseMove}
    >
      {/* Background Layer */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/95" />
        
        {/* Mouse parallax radial gradient */}
        <div 
          className="absolute inset-0 opacity-50 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 800px at var(--mouse-x, 50%) var(--mouse-y, 50%), hsl(var(--primary)/0.15), transparent 80%)`
          }}
        />
      </motion.div>

      {/* Noise Layer */}
      <div className="absolute inset-0 z-10 bg-noise mix-blend-overlay" />

      {/* Content Layer */}
      <div className="relative z-20 container mx-auto px-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="inline-block border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
            <p className="font-mono text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Digital Exhibition // 2025
            </p>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-mono font-bold tracking-tighter uppercase text-white glow-text leading-none">
            STUDIO<br/><span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">VOID</span>
          </h1>
          
          <p className="max-w-xl mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
            Creative technologist bridging the gap between structural brutalism and ethereal digital experiences.
          </p>
          
          <button 
            className="mt-8 px-8 py-4 bg-white/5 border border-white/20 font-mono text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-500 group"
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            data-testid="btn-enter-exhibition"
          >
            Enter Exhibition
            <span className="inline-block ml-3 group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground">SCROLL</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-muted-foreground to-transparent" />
      </motion.div>
    </section>
  );
}
