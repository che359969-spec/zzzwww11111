import { motion } from "framer-motion";
import contactBg from "@/assets/contact-bg.png";

export default function ContactSection() {
  return (
    <section id="contact" className="relative w-full min-h-screen py-24 bg-background flex flex-col justify-center border-t border-white/5">
      {/* 背景 */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${contactBg})` }}
        />
        <div className="absolute inset-0 bg-background/95" />
      </div>

      <div className="absolute inset-0 z-10 bg-noise mix-blend-overlay opacity-50" />

      <div className="relative z-20 container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-[hsl(var(--terminal-green))] font-mono text-sm tracking-widest">// 04</span>
          <h2 className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-white uppercase">
            通信<br />终端
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-white/10 bg-black/60 backdrop-blur-md p-8 md:p-12 font-mono relative overflow-hidden"
        >
          {/* 扫描线 */}
          <div className="absolute inset-0 w-full h-[2px] bg-[hsl(var(--terminal-green))]/20 shadow-[0_0_10px_hsl(var(--terminal-green))] animate-[scanline_8s_linear_infinite]" />

          <form className="flex flex-col gap-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="text-xs text-[hsl(var(--terminal-green))] uppercase tracking-widest">
                {">"} 身份识别_输入
              </label>
              <input
                type="text"
                placeholder="你的姓名"
                className="bg-black/50 border border-white/20 p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[hsl(var(--terminal-green))] focus:ring-1 focus:ring-[hsl(var(--terminal-green))]/50 transition-all"
                data-testid="input-name"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-[hsl(var(--terminal-green))] uppercase tracking-widest">
                {">"} 信号路由_地址
              </label>
              <input
                type="email"
                placeholder="电子邮件"
                className="bg-black/50 border border-white/20 p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[hsl(var(--terminal-green))] focus:ring-1 focus:ring-[hsl(var(--terminal-green))]/50 transition-all"
                data-testid="input-email"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-[hsl(var(--terminal-green))] uppercase tracking-widest">
                {">"} 数据载荷_内容
              </label>
              <textarea
                rows={4}
                placeholder="消息内容"
                className="bg-black/50 border border-white/20 p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[hsl(var(--terminal-green))] focus:ring-1 focus:ring-[hsl(var(--terminal-green))]/50 transition-all resize-none"
                data-testid="input-message"
              />
            </div>

            <button
              type="submit"
              className="mt-4 bg-[hsl(var(--terminal-green))]/10 border border-[hsl(var(--terminal-green))] text-[hsl(var(--terminal-green))] py-4 font-bold tracking-widest uppercase hover:bg-[hsl(var(--terminal-green))] hover:text-black transition-all duration-300 relative overflow-hidden group"
              data-testid="btn-transmit"
            >
              <span className="relative z-10">发送信号</span>
              <div className="absolute inset-0 bg-[hsl(var(--terminal-green))]/20 animate-pulse group-hover:opacity-0" />
            </button>
          </form>
        </motion.div>

        {/* 外部链接区块 */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center border-t border-white/10 pt-12"
        >
          <div className="text-xs font-mono text-muted-foreground mb-4 tracking-widest">
            // 延伸数字作品入口
          </div>
          <a
            href="https://zzzwww000011.pages.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-mono text-xl text-white hover:text-primary transition-colors group relative"
            data-testid="link-extended-works"
          >
            <span className="group-hover:glow-text">进入外部展馆</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
            <div className="absolute -inset-4 border border-primary/0 group-hover:border-primary/50 group-hover:bg-primary/5 rounded-sm transition-all -z-10" />
          </a>
        </motion.div>

        <footer className="mt-24 text-center pb-8">
          <p className="font-mono text-[10px] text-white/30 tracking-[0.3em]">
            © 2025 空间_虚空. 所有系统运行正常.
          </p>
        </footer>
      </div>

      <style>{`
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(1000%); }
        }
      `}</style>
    </section>
  );
}
