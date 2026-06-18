import { motion } from "framer-motion";
import resumeBg from "@/assets/resume-bg.png";

export default function ResumeSection() {
  const experiences = [
    {
      year: "2023-至今",
      role: "首席空间工程师",
      company: "神经动力学实验室",
      desc: "为高科技制造客户构建沉浸式网页环境，利用自定义 GLSL 着色器将加载时间降低 40%。"
    },
    {
      year: "2020-2023",
      role: "创意开发者",
      company: "虚空集体工作室",
      desc: "为时尚与艺术品牌开发实验性界面及屡获殊荣的数字营销项目。"
    }
  ];

  const skills = [
    { name: "前端架构", level: 95 },
    { name: "3D WebGL / Three.js", level: 85 },
    { name: "动效与物理交互", level: 90 },
    { name: "系统设计", level: 80 }
  ];

  return (
    <section id="resume" className="relative w-full min-h-screen py-24 bg-background flex flex-col justify-center border-y border-white/5">
      {/* 背景 */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${resumeBg})` }}
        />
        <div className="absolute inset-0 bg-background/90" />

        {/* 网格线 */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-20 container mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-primary font-mono text-sm tracking-widest">// 02</span>
          <h2 className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-white uppercase">
            数据控制<br />系统
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* 时间轴 */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="border border-white/10 bg-black/40 backdrop-blur-sm p-6 font-mono">
              <div className="text-xs text-muted-foreground mb-6 uppercase tracking-widest border-b border-white/10 pb-2">
                操作记录.历史档案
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

          {/* 技能进度条 */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border border-white/10 bg-black/40 backdrop-blur-sm p-6 font-mono h-full">
              <div className="text-xs text-muted-foreground mb-6 uppercase tracking-widest border-b border-white/10 pb-2">
                系统.能力评估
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
                教育模块
              </div>
              <div>
                <div className="text-white text-sm">计算机科学与设计 学士</div>
                <div className="text-white/50 text-xs mt-1">控制论研究院 / 2020</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
