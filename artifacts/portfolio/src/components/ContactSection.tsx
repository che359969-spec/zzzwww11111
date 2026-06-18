import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import contactBg from "@/assets/contact-bg.png";

const COLS = 28;
const ROWS = 18;

export default function ContactSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(false);
  const strengthRef = useRef(0.9);        // current gravity strength (lerped)
  const holeRRef = useRef(10);            // current hole radius (lerped)
  const rafRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2;
      const cy = H / 2;

      // Lerp strength and hole radius
      const targetStr = activeRef.current ? 9.5 : 0.9;
      const targetR   = activeRef.current ? 90 : 10;
      strengthRef.current += (targetStr - strengthRef.current) * 0.07;
      holeRRef.current    += (targetR   - holeRRef.current)    * 0.07;

      const G = strengthRef.current;
      const hR = holeRRef.current;

      ctx.clearRect(0, 0, W, H);

      // Draw warped grid
      const cellW = W / (COLS - 1);
      const cellH = H / (ROWS - 1);

      const project = (ox: number, oy: number): [number, number] => {
        const dx = ox - cx;
        const dy = oy - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) + 0.001;
        const softDist = Math.sqrt(dist * dist + (hR * 2) * (hR * 2));
        const pull = G * 1800 / (softDist * softDist);
        const factor = Math.min(pull, 0.98);
        return [ox - dx * factor, oy - dy * factor];
      };

      const insideHole = (x: number, y: number) => {
        const dx = x - cx;
        const dy = y - cy;
        return Math.sqrt(dx * dx + dy * dy) < hR + 2;
      };

      const lineAlpha = activeRef.current ? 0.18 : 0.28;

      // Horizontal lines
      for (let r = 0; r < ROWS; r++) {
        const oy = r * cellH;
        ctx.beginPath();
        let started = false;
        for (let c = 0; c <= COLS; c++) {
          const ox = c * cellW;
          const [px, py] = project(ox, oy);
          if (insideHole(px, py)) { started = false; continue; }
          if (!started) { ctx.moveTo(px, py); started = true; }
          else ctx.lineTo(px, py);
        }
        const distFromCenter = Math.abs(oy - cy) / (H / 2);
        ctx.strokeStyle = `rgba(160,140,210,${lineAlpha * (0.4 + distFromCenter * 0.6)})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // Vertical lines
      for (let c = 0; c < COLS; c++) {
        const ox = c * cellW;
        ctx.beginPath();
        let started = false;
        for (let r = 0; r <= ROWS; r++) {
          const oy = r * cellH;
          const [px, py] = project(ox, oy);
          if (insideHole(px, py)) { started = false; continue; }
          if (!started) { ctx.moveTo(px, py); started = true; }
          else ctx.lineTo(px, py);
        }
        const distFromCenter = Math.abs(ox - cx) / (W / 2);
        ctx.strokeStyle = `rgba(160,140,210,${lineAlpha * (0.4 + distFromCenter * 0.6)})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // Black hole circle
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, hR * 2.5);
      gradient.addColorStop(0, "rgba(0,0,0,1)");
      gradient.addColorStop(0.5, "rgba(0,0,0,0.85)");
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, hR * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Inner hole (pure black)
      ctx.beginPath();
      ctx.arc(cx, cy, hR, 0, Math.PI * 2);
      ctx.fillStyle = "#000000";
      ctx.fill();

      // Accretion ring glow
      const ringAlpha = Math.min((hR - 10) / 80, 1);
      if (ringAlpha > 0) {
        const ring = ctx.createRadialGradient(cx, cy, hR * 0.85, cx, cy, hR * 1.6);
        ring.addColorStop(0, `rgba(120,80,200,${ringAlpha * 0.5})`);
        ring.addColorStop(0.5, `rgba(80,50,160,${ringAlpha * 0.25})`);
        ring.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(cx, cy, hR * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = ring;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleToggle = () => {
    activeRef.current = !activeRef.current;
    setRevealed(v => !v);
  };

  return (
    <section
      id="contact"
      className="relative w-full min-h-[80vh] flex flex-col justify-center overflow-hidden border-t border-white/5"
      style={{ background: "#08080e" }}
    >
      {/* Static bg */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${contactBg})` }} />
      </div>

      {/* Section label */}
      <div className="relative z-10 text-center pt-16 pb-4 pointer-events-none">
        <span className="font-mono text-xs tracking-widest text-white/20">// 04</span>
        <div className="font-mono text-lg font-bold tracking-[0.25em] text-white/30 mt-1 uppercase">
          通信终端
        </div>
      </div>

      {/* Canvas — interactive black hole */}
      <div
        className="relative z-10 w-full cursor-pointer select-none"
        style={{ height: "380px" }}
        onClick={handleToggle}
        data-testid="blackhole-canvas-container"
      >
        <canvas ref={canvasRef} className="w-full h-full" />

        {/* Hint text when idle */}
        <AnimatePresence>
          {!revealed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.25em] text-white/25 pointer-events-none"
            >
              点击激活
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact info revealed at center */}
        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none gap-3"
            >
              <div className="font-mono text-xs tracking-[0.3em] text-white/30 uppercase mb-1">联系方式</div>
              <div className="font-mono text-base text-white tracking-wide"
                style={{ textShadow: "0 0 20px rgba(160,120,255,0.8)" }}>
                zwang@example.com
              </div>
              <div className="font-mono text-base text-white/70 tracking-wide"
                style={{ textShadow: "0 0 15px rgba(120,100,200,0.6)" }}>
                微信：zhuwang_studio
              </div>
              <div className="mt-2 text-[10px] font-mono tracking-widest text-white/20">再次点击关闭</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Extended Portal Link ── */}
      <div className="relative z-20 pb-16 flex flex-col items-center gap-8 mt-2">
        <motion.a
          href="https://zzzwww000011.pages.dev/"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="link-extended-works"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
          className="group relative flex flex-col items-center gap-3 px-16 py-8 border border-primary/40 bg-primary/5 hover:bg-primary/15 hover:border-primary/80 transition-all duration-500 overflow-hidden"
          style={{ boxShadow: "0 0 40px rgba(120,80,200,0.08)" }}
        >
          {/* Glow pulse */}
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />

          <div className="font-mono text-[10px] tracking-[0.4em] text-primary/60 uppercase">
            // 延伸数字作品入口
          </div>
          <div className="flex items-center gap-4">
            <span
              className="font-mono text-2xl md:text-3xl font-bold text-white group-hover:text-primary transition-colors duration-300 tracking-tight"
              style={{ textShadow: "0 0 30px rgba(160,120,255,0)" }}
            >
              进入外部展馆
            </span>
            <svg
              width="28" height="28" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.5"
              className="text-primary transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
            >
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>
          <div className="font-mono text-xs text-white/30 tracking-widest">
            zzzwww000011.pages.dev
          </div>

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/60" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/60" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/60" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/60" />
        </motion.a>

        <p className="font-mono text-[10px] text-white/20 tracking-[0.3em]">
          © 2025 朱旺. ALL SYSTEMS OPERATIONAL.
        </p>
      </div>
    </section>
  );
}
