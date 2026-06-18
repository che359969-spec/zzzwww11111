import { motion } from "framer-motion";
import portfolioBg from "@/assets/portfolio-bg.png";
import imgWebgl from "@/assets/proj-webgl.png";
import imgBrutalist from "@/assets/proj-brutalist.png";
import imgNeural from "@/assets/proj-neural.png";
import imgMuseum from "@/assets/proj-museum.png";

const projects = [
  {
    title: "虚空.EXE",
    tag: "WebGL 体验",
    desc: "使用原生 WebGL 与音频响应粒子系统构建的生成式黑洞可视化装置。",
    img: imgWebgl,
  },
  {
    title: "混凝土 // 形式",
    tag: "品牌站点",
    desc: "为粗野主义家具工作室打造的电商体验，以重磅排版与基于物理的交互为核心。",
    img: imgBrutalist,
  },
  {
    title: "神经 // 网络",
    tag: "数据看板",
    desc: "实时数据可视化仪表盘，用于追踪全球节点的服务器负载异常。",
    img: imgNeural,
  },
  {
    title: "空间.档案馆",
    tag: "数字博物馆",
    desc: "基于 Three.js 构建的完整可导航 3D 展览空间，承载虚拟雕塑与灯光装置。",
    img: imgMuseum,
  }
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="relative w-full min-h-screen py-24 bg-background overflow-hidden">
      {/* 背景 */}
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
            展览大厅
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative overflow-hidden border border-white/10 bg-black/60 backdrop-blur-sm cursor-pointer transition-all duration-500 hover:border-primary/50 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
              data-testid={`portfolio-card-${i}`}
            >
              {/* Project image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80" />
                {/* Tag overlay on image */}
                <div className="absolute top-4 left-4 px-2 py-1 bg-black/60 border border-white/20 text-[10px] font-mono tracking-widest uppercase text-primary backdrop-blur-sm">
                  {proj.tag}
                </div>
                {/* Arrow */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" className="text-primary">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>
              </div>

              {/* Text content */}
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-mono font-bold text-white mb-2 group-hover:text-primary transition-colors duration-300">
                  {proj.title}
                </h3>
                <p className="text-sm text-white/55 font-sans leading-relaxed">
                  {proj.desc}
                </p>
              </div>

              {/* Bottom glow line on hover */}
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-primary/0 group-hover:bg-primary/60 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
