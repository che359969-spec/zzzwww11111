import { motion } from "framer-motion";
import portfolioBg from "@/assets/portfolio-bg.png";

const projects = [
  {
    title: "OBLIVION.EXE",
    tag: "WEBGL EXP",
    desc: "A generative black hole visualization using raw WebGL and audio-reactive particle systems.",
    accent: "from-purple-500/20 to-transparent"
  },
  {
    title: "CONCRETE // FORM",
    tag: "BRAND SITE",
    desc: "E-commerce experience for a brutalist furniture studio, featuring heavy typography and physics-based interactions.",
    accent: "from-blue-500/20 to-transparent"
  },
  {
    title: "NEURAL // NET",
    tag: "DASHBOARD",
    desc: "Real-time data visualization dashboard for tracking server load anomalies across global nodes.",
    accent: "from-emerald-500/20 to-transparent"
  },
  {
    title: "SPATIAL.ARCHIVE",
    tag: "DIGITAL MUSEUM",
    desc: "A fully navigable 3D exhibition space built with Three.js, hosting virtual sculptures and lighting.",
    accent: "from-rose-500/20 to-transparent"
  }
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="relative w-full min-h-screen py-24 bg-background overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${portfolioBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/95" />
      </div>

      <div className="relative z-20 container mx-auto px-6">
        <div className="flex flex-col items-center gap-4 mb-16 text-center">
          <span className="text-primary font-mono text-sm tracking-widest">// 03</span>
          <h2 className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-white uppercase">
            Exhibition Hall
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-[1000px]">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative h-80 border border-white/10 bg-black/60 backdrop-blur-sm overflow-hidden flex flex-col justify-end p-8 transition-all duration-500 hover:border-primary/50 hover:bg-black/40 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transform-style-3d cursor-pointer"
              data-testid={`portfolio-card-${i}`}
            >
              {/* Custom CSS gradient background for the image placeholder */}
              <div className={`absolute inset-0 bg-gradient-to-b ${proj.accent} opacity-20 group-hover:opacity-100 transition-opacity duration-700`} />
              <div className="absolute inset-0 bg-noise mix-blend-overlay opacity-30" />
              
              <div className="relative z-10 transform transition-transform duration-500 group-hover:translate-z-10">
                <div className="inline-block px-2 py-1 bg-white/10 border border-white/20 text-[10px] font-mono tracking-widest uppercase mb-4 text-primary">
                  {proj.tag}
                </div>
                <h3 className="text-2xl md:text-3xl font-mono font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {proj.title}
                </h3>
                <p className="text-sm text-white/60 font-sans max-w-sm">
                  {proj.desc}
                </p>
              </div>
              
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className="text-primary">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
