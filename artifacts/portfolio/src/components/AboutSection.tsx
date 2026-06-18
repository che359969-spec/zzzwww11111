import { motion } from "framer-motion";
import aboutBg from "@/assets/about-bg.png";

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full min-h-screen flex items-center py-24 bg-background overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/90" />
      </div>
      
      {/* Noise */}
      <div className="absolute inset-0 z-10 bg-noise mix-blend-overlay" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Typographic Block */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-4">
              <span className="text-primary font-mono text-sm tracking-widest">// 01</span>
              <h2 className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-white uppercase">
                Identity<br/>Archive
              </h2>
            </div>
            
            <div className="w-16 h-1 bg-primary/50" />
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mt-4">
              I construct brutalist digital environments where function dictates form. My work treats code as concrete and light as data, establishing monumental spaces that exist only on servers.
            </p>
            <p className="text-base text-muted-foreground/70 leading-relaxed">
              Based in an undisclosed network node. Specializing in spatial web experiences, interactive 3D, and high-performance frontend architecture. The interface is a room. The interaction is gravity.
            </p>
          </motion.div>
          
          {/* Right Column: Holographic Cards */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-6 border border-white/10 bg-white/5 backdrop-blur-md relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="font-mono text-xs tracking-widest text-muted-foreground mb-4 uppercase">System.Bio</h3>
              <div className="flex items-end gap-6">
                <div className="w-20 h-20 bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <span className="font-mono text-2xl text-primary/80">X</span>
                </div>
                <div>
                  <h4 className="text-2xl font-mono font-bold text-white mb-1">STUDIO_VOID</h4>
                  <p className="text-sm font-mono text-primary uppercase tracking-wide">Creative Technologist</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-6 border border-white/10 bg-white/5 backdrop-blur-md"
            >
              <h3 className="font-mono text-xs tracking-widest text-muted-foreground mb-4 uppercase">System.Skills</h3>
              <div className="flex flex-wrap gap-2">
                {["WebGL", "Three.js", "React Architecture", "Framer Motion", "GLSL Shaders", "UI/UX System Design"].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 text-xs font-mono text-white/80">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
