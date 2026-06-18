import { motion } from "framer-motion";
import aboutBg from "@/assets/about-bg.png";

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full min-h-screen flex items-center py-24 bg-background overflow-hidden">
      {/* 背景 */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/90" />
      </div>

      {/* 噪点 */}
      <div className="absolute inset-0 z-10 bg-noise mix-blend-overlay" />

      {/* 内容 */}
      <div className="relative z-20 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* 左列：文字区块 */}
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
                身份<br />档案
              </h2>
            </div>

            <div className="w-16 h-1 bg-primary/50" />

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mt-4">
              我构建粗野主义数字空间，让功能主导形式。我的作品将代码视作混凝土，将光线视作数据，在服务器上建造只存在于虚空中的纪念碑式场所。
            </p>
            <p className="text-base text-muted-foreground/70 leading-relaxed">
              驻扎于某个未公开的网络节点。专注于空间网页体验、交互式三维与高性能前端架构。界面即房间，交互即引力。
            </p>
          </motion.div>

          {/* 右列：全息信息卡 */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-6 border border-white/10 bg-white/5 backdrop-blur-md relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="font-mono text-xs tracking-widest text-muted-foreground mb-4 uppercase">系统.个人信息</h3>
              <div className="flex items-end gap-6">
                <div className="w-20 h-20 bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <span className="font-mono text-2xl text-primary/80">虚</span>
                </div>
                <div>
                  <h4 className="text-2xl font-mono font-bold text-white mb-1">空间_虚空</h4>
                  <p className="text-sm font-mono text-primary uppercase tracking-wide">创意技术探索者</p>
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
              <h3 className="font-mono text-xs tracking-widest text-muted-foreground mb-4 uppercase">系统.技能栈</h3>
              <div className="flex flex-wrap gap-2">
                {["WebGL", "Three.js", "React 架构", "Framer Motion", "GLSL 着色器", "UI/UX 系统设计"].map((skill) => (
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
