import { motion } from "framer-motion";
import resumeBg from "@/assets/resume-bg.png";

export default function ResumeSection() {
  const experiences = [
    {
      year: "2023-PRESENT",
      role: "LEAD SPATIAL ENGINEER",
      company: "NEURAL DYNAMICS",
      desc: "Architecting immersive web environments for high-tech manufacturing clients. Reduced load times by 40% using custom GLSL shaders."
    },
    {
      year: "2020-2023",
      role: "CREATIVE DEVELOPER",
      company: "VOID COLLECTIVE",
      desc: "Developed experimental interfaces and award-winning digital campaigns for fashion and art brands."
    }
  ];

  const skills = [
    { name: "FRONTEND ARCHITECTURE", level: 95 },
    { name: "3D WEBGL/THREE.JS", level: 85 },
    { name: "MOTION & PHYSICS", level: 90 },
    { name: "SYSTEM DESIGN", level: 80 }
  ];

  return (
    <section id="resume" className="relative w-full min-h-screen py-24 bg-background flex flex-col justify-center border-y border-white/5">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${resumeBg})` }}
        />
        <div className="absolute inset-0 bg-background/90" />
        
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-20 container mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-primary font-mono text-sm tracking-widest">// 02</span>
          <h2 className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-white uppercase">
            Data Control<br/>System
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Timeline */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="border border-white/10 bg-black/40 backdrop-blur-sm p-6 font-mono">
              <div className="text-xs text-muted-foreground mb-6 uppercase tracking-widest border-b border-white/10 pb-2">
                Operational.History
              </div>
              
              <div className="flex flex-col gap-8">
                {experiences.map((exp, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="relative pl-6 border-l border-white/20"
                  >
                    <div className="absolute top-0 -left-[5px] w-2 h-2 bg-primary" />
                    <div className="text-primary text-xs tracking-widest mb-1">{exp.year}</div>
                    <div className="text-white font-bold text-lg mb-1">{exp.role}</div>
                    <div className="text-muted-foreground text-xs uppercase tracking-wider mb-3">@ {exp.company}</div>
                    <p className="text-sm text-white/60 font-sans leading-relaxed">
                      {exp.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Bars */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border border-white/10 bg-black/40 backdrop-blur-sm p-6 font-mono h-full">
              <div className="text-xs text-muted-foreground mb-6 uppercase tracking-widest border-b border-white/10 pb-2">
                System.Capabilities
              </div>
              
              <div className="flex flex-col gap-6">
                {skills.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-white/80">{skill.name}</span>
                      <span className="text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 overflow-hidden relative">
                      <motion.div 
                        className="absolute top-0 left-0 h-full bg-primary"
                        initial={{ width: "0%" }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (i * 0.1), ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 text-xs text-muted-foreground uppercase tracking-widest border-b border-white/10 pb-2 mb-4">
                Education.Module
              </div>
              <div>
                <div className="text-white text-sm">B.S. COMPUTER SCIENCE & DESIGN</div>
                <div className="text-white/50 text-xs mt-1">CYBERNETICS INSTITUTE / 2020</div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
