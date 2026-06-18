import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import aboutBg from "@/assets/about-bg.png";

type PhysicsPoint = {
  x: number; y: number;
  ox: number; oy: number;
  vx: number; vy: number;
};

const SPRING_K = 0.06;
const DAMPING = 0.78;
const MOUSE_RADIUS = 130;
const REPULSION_STR = 3800;

export default function AboutSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const linesRef = useRef<PhysicsPoint[][]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      buildGrid();
    };

    const buildGrid = () => {
      const W = canvas.width;
      const H = canvas.height;
      const vpX = W / 2;
      const vpY = H / 2;
      const lines: PhysicsPoint[][] = [];

      const SEGS = 50;

      // Horizontal lines — perspective spacing (exponential from VP)
      const offsets: number[] = [];
      for (let i = 1; i <= 14; i++) {
        offsets.push(Math.round(Math.pow(i, 1.7) * 5));
      }
      offsets.forEach((off) => {
        [-1, 1].forEach((sign) => {
          const y0 = vpY + sign * off;
          if (y0 < 0 || y0 > H) return;
          // Horizontal lines perspective-warp toward VP: x shrinks near VP
          const pts: PhysicsPoint[] = [];
          for (let s = 0; s <= SEGS; s++) {
            const t = s / SEGS; // 0 = left, 1 = right
            // perspective compress x toward VP based on distance from center
            const dist = Math.abs(y0 - vpY) / (H / 2);
            const xMin = vpX * (1 - dist);
            const xMax = vpX * (1 + dist);
            const x0 = xMin + (xMax - xMin) * t;
            pts.push({ x: x0, y: y0, ox: x0, oy: y0, vx: 0, vy: 0 });
          }
          lines.push(pts);
        });
      });

      // Radial lines from VP to edges
      const radialCount = 20;
      for (let i = 0; i < radialCount; i++) {
        const angle = (i / radialCount) * Math.PI * 2;
        // Find edge intersection
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        let t = Infinity;
        if (cos !== 0) t = Math.min(t, (cos > 0 ? W - vpX : vpX) / Math.abs(cos));
        if (sin !== 0) t = Math.min(t, (sin > 0 ? H - vpY : vpY) / Math.abs(sin));
        const ex = vpX + cos * t;
        const ey = vpY + sin * t;

        const pts: PhysicsPoint[] = [];
        for (let s = 0; s <= SEGS; s++) {
          const f = s / SEGS;
          const x0 = vpX + (ex - vpX) * f;
          const y0 = vpY + (ey - vpY) * f;
          pts.push({ x: x0, y: y0, ox: x0, oy: y0, vx: 0, vy: 0 });
        }
        lines.push(pts);
      }

      linesRef.current = lines;
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", resize);
    resize();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const line of linesRef.current) {
        for (const pt of line) {
          // Spring back to origin
          const dx = pt.ox - pt.x;
          const dy = pt.oy - pt.y;
          pt.vx += dx * SPRING_K;
          pt.vy += dy * SPRING_K;

          // Mouse repulsion
          const mdx = pt.x - mx;
          const mdy = pt.y - my;
          const dist2 = mdx * mdx + mdy * mdy;
          const dist = Math.sqrt(dist2);
          if (dist < MOUSE_RADIUS && dist > 0) {
            const force = REPULSION_STR / (dist2 + 1);
            pt.vx += (mdx / dist) * force * 0.016;
            pt.vy += (mdy / dist) * force * 0.016;
          }

          // Damping + integrate
          pt.vx *= DAMPING;
          pt.vy *= DAMPING;
          pt.x += pt.vx;
          pt.y += pt.vy;
        }

        // Draw line
        if (line.length < 2) continue;
        const vpY = canvas.height / 2;
        ctx.beginPath();
        ctx.moveTo(line[0].x, line[0].y);
        for (let i = 1; i < line.length; i++) {
          ctx.lineTo(line[i].x, line[i].y);
        }
        // Opacity based on distance from VP
        const distFromVP = Math.abs(line[0].oy - vpY) / (canvas.height / 2);
        ctx.strokeStyle = `rgba(160, 140, 200, ${0.08 + distFromVP * 0.25})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="about" className="relative w-full min-h-screen flex items-center py-24 bg-background overflow-hidden">
      {/* Static background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background/95" />
      </div>

      {/* Perspective grid canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 w-full h-full"
        style={{ cursor: "crosshair" }}
      />

      {/* 朱旺个人作品集 — bottom-left label */}
      <div
        className="absolute bottom-10 left-10 z-30 pointer-events-none select-none"
        style={{
          fontFamily: "'Arial Black', 'Arial Bold', Arial, sans-serif",
          fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
          fontWeight: 900,
          color: "rgba(255,255,255,0.08)",
          WebkitTextStroke: "1px rgba(255,255,255,0.55)",
          letterSpacing: "0.05em",
          lineHeight: 1,
        }}
      >
        朱旺个人作品集
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: typographic block */}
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

          {/* Right: holographic cards */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-6 border border-white/10 bg-black/50 backdrop-blur-md relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="font-mono text-xs tracking-widest text-muted-foreground mb-4 uppercase">系统.个人信息</h3>
              <div className="flex items-end gap-6">
                <div className="w-20 h-20 bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <span className="font-mono text-2xl text-primary/80">朱</span>
                </div>
                <div>
                  <h4 className="text-2xl font-mono font-bold text-white mb-1">朱旺</h4>
                  <p className="text-sm font-mono text-primary uppercase tracking-wide">创意技术探索者</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-6 border border-white/10 bg-black/50 backdrop-blur-md"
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
