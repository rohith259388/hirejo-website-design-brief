import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, CalendarCheck2, Compass, FileCheck2, Gauge, TrendingUp } from "lucide-react";
import { useRef } from "react";
import { HeroDemo, useHeroPhase } from "./HeroDemo";
import { ease, Eyebrow, MagneticButton } from "./ui";

function Landscape() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6EA8FA" />
          <stop offset="35%" stopColor="#A9CBFD" />
          <stop offset="58%" stopColor="#DCE7FF" />
          <stop offset="70%" stopColor="#eff6ff" />
        </linearGradient>
        <radialGradient id="sun" cx="0.5" cy="0.56" r="0.42">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="35%" stopColor="#f8faff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#f8faff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="h1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="50%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#BFDBFE" />
        </linearGradient>
        <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7FB0FB" />
          <stop offset="100%" stopColor="#C7DBFE" />
        </linearGradient>
        <linearGradient id="h3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F8DF7" />
          <stop offset="100%" stopColor="#9CC2FC" />
        </linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E7EFFF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <clipPath id="groundClip">
          <path d="M0 600 C 260 570, 480 615, 760 590 S 1100 575, 1200 595 V760 H0Z" />
        </clipPath>
      </defs>
      <rect width="1200" height="760" fill="url(#sky)" />
      <motion.circle
        cx="600"
        cy="430"
        r="420"
        fill="url(#sun)"
        animate={{ opacity: [0.85, 1, 0.85], scale: [1, 1.04, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "600px 430px" }}
      />
      {/* orbit arcs = career trajectories */}
      {[260, 340, 430].map((r, i) => (
        <motion.circle
          key={r}
          cx="600"
          cy="470"
          r={r}
          fill="none"
          stroke="#fff"
          strokeOpacity={0.35 - i * 0.08}
          strokeDasharray="2 10"
          animate={{ rotate: i % 2 ? -360 : 360 }}
          transition={{ duration: 120 + i * 40, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "600px 470px" }}
        />
      ))}
      <motion.path
        d="M-40 490 C 180 430, 380 470, 600 450 S 1020 410, 1240 480 V760 H-40Z"
        fill="url(#h1)"
        animate={{ x: [0, -18, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M-40 540 C 220 480, 440 545, 660 515 S 1020 470, 1240 530 V760 H-40Z"
        fill="url(#h2)"
        opacity="0.85"
        animate={{ x: [0, 22, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M-40 575 C 160 545, 360 590, 560 565 S 960 530, 1240 572 V760 H-40Z"
        fill="url(#h3)"
        opacity="0.55"
        animate={{ x: [0, -14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <path d="M0 600 C 260 570, 480 615, 760 590 S 1100 575, 1200 595 V760 H0Z" fill="url(#ground)" />
      {/* perspective path grid */}
      <g clipPath="url(#groundClip)" stroke="#93C5FD" strokeOpacity="0.45">
        {Array.from({ length: 17 }).map((_, i) => (
          <line key={i} x1="600" y1="560" x2={-600 + i * 150} y2="760" />
        ))}
        {[615, 640, 675, 720].map((y) => (
          <line key={y} x1="0" y1={y} x2="1200" y2={y} strokeOpacity="0.3" />
        ))}
      </g>
      {/* data points */}
      {[
        [180, 300],
        [1010, 260],
        [880, 380],
        [300, 420],
        [720, 210],
        [470, 250],
      ].map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="2.5"
          fill="#fff"
          animate={{ opacity: [0.2, 0.9, 0.2], cy: [y, y - 8, y] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
        />
      ))}
    </svg>
  );
}

function FloatCard({
  children,
  className,
  delay,
  y,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
  y: MotionValue<number>;
}) {
  return (
    <motion.div style={{ y }} className={`absolute z-20 hidden lg:block ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1, ease, delay }}
      >
        <div className="animate-[float_8s_ease-in-out_infinite] rounded-2xl border border-white/80 bg-white/85 p-3.5 shadow-[var(--shadow-float)] backdrop-blur-md" style={{ animationDelay: `${delay}s` }}>
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const shapesY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const textO = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const productY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const landY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const cardA = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const cardB = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const cardC = useTransform(scrollYProgress, [0, 1], [0, -220]);

  // cursor tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 80, damping: 20 });

  const { ref: demoRef, phase } = useHeroPhase();

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pt-36">
      {/* layer 1: photo background */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://res.cloudinary.com/ddr8ylakx/image/upload/v1791610596/PHOTO-2026-10-10-11-05-06_whoq6m.jpg"
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0.55)_30%,rgba(255,255,255,0.85)_55%,#FFFFFF_75%)]" />
      </motion.div>
      {/* layer 2: abstract shapes */}
      <motion.div style={{ y: shapesY }} className="pointer-events-none absolute inset-0 z-0">
        <svg className="absolute left-1/2 top-24 w-[1400px] -translate-x-1/2 opacity-60" viewBox="0 0 1400 500" fill="none" aria-hidden>
          <motion.path
            d="M0 420 C 300 300, 520 120, 700 110 S 1100 300, 1400 420"
            stroke="url(#arc)"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, ease, delay: 0.4 }}
          />
          <motion.path
            d="M0 470 C 320 380, 540 220, 700 210 S 1080 380, 1400 470"
            stroke="url(#arc)"
            strokeWidth="1"
            strokeOpacity="0.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.6, ease, delay: 0.6 }}
          />
          <defs>
            <linearGradient id="arc" x1="0" x2="1">
              <stop stopColor="#60A5FA" stopOpacity="0" />
              <stop offset="0.5" stopColor="#3B82F6" />
              <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* layer 5: text (almost static) */}
      <motion.div style={{ y: textY, opacity: textO }} className="container-x relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.2 }}>
          <Eyebrow>
            <span className="sm:hidden">For US tech workers &amp; switchers</span>
            <span className="hidden sm:inline">For US tech workers · grads · laid-off · career switchers</span>
          </Eyebrow>
        </motion.div>
        <h1 className="mx-auto mt-6 max-w-5xl text-[38px] font-extrabold leading-[0.98] tracking-[-0.03em] text-ink sm:text-[60px] lg:text-[72px] xl:text-[80px]">
          <span className="-mb-2 block overflow-hidden pb-3">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.3 }}>
              Land the job you know.
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-3">
            <motion.span
              className="block font-extrabold tracking-[-0.03em] text-gradient"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease, delay: 0.42 }}
            >
              Grow into what's next.
            </motion.span>
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease, delay: 0.6 }}
          className="mx-auto mt-5 max-w-[580px] text-[16.5px] leading-relaxed text-slate-600 sm:text-[18px]"
        >
          AI is reshaping IT work. Bridge My Role gets you hired in the role you already know, then closes your skill gaps and pairs you with a mentor to move into an AI-era role.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.75 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <MagneticButton href="#plan">
            Get my free Pivot Plan <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </MagneticButton>
          <MagneticButton variant="ghost" href="#programs">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-blue-50 text-brand">
              <Compass className="h-3 w-3" />
            </span>
            Browse Bridge Programs
          </MagneticButton>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-4 text-[12.5px] text-slate-500">
          Free plan forever · No card required · You approve every application we send
        </motion.p>
      </motion.div>

      {/* product stage */}
      <motion.div id="product" style={{ y: productY }} className="relative mx-auto mt-12 max-w-[1240px] px-3 sm:mt-14 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.4, ease, delay: 0.7 }}
      >
        <div
          className="relative [perspective:1600px]"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          <div className="relative overflow-hidden rounded-[24px] border border-white/80 shadow-[0_40px_120px_-40px_rgba(37,99,235,0.55)] sm:rounded-[36px]">
            <motion.div style={{ y: landY }} className="absolute inset-[-60px_0_-80px_0]">
              <Landscape />
            </motion.div>
            <div className="relative px-3 pb-10 pt-8 sm:px-10 sm:pb-16 sm:pt-12 md:px-20">
              {/* status pill */}
              <div className="mb-5 flex justify-center">
                <div className="flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-1.5 text-[11.5px] font-medium text-slate-600 shadow-sm backdrop-blur-md">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-gradient-to-br from-brand-2 to-brand">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  <motion.span key={phase >= 7 ? "r" : phase >= 4 ? "p" : phase >= 1 ? "a" : "i"} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
                    {phase >= 7 ? "Pivot Plan generated" : phase >= 4 ? "Building your 3-stage plan" : phase >= 1 ? "Bridge My Role is reading your resume" : "Resume uploaded"}
                  </motion.span>
                  <span className="hidden text-[10.5px] text-slate-400 sm:inline">· sample plan</span>
                </div>
              </div>
              <motion.div ref={demoRef} style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="mx-auto max-w-[960px]">
                <HeroDemo phase={phase} />
              </motion.div>
            </div>
          </div>

          {/* layer 4: floating UI cards */}
          <FloatCard className="-left-2 top-[20%] w-[220px] xl:-left-10" delay={1.6} y={cardA}>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
                <FileCheck2 className="h-3.5 w-3.5 text-brand" /> Resume Score
              </span>
              <span className="flex items-center gap-0.5 text-[11px] font-semibold text-ok">
                <TrendingUp className="h-3 w-3" />
                +18
              </span>
            </div>
            <p className="mt-1.5 font-display text-[26px] font-semibold tracking-[-0.04em] text-ink">
              72 <span className="text-[14px] text-slate-400">→</span> <span className="text-brand">90</span>
            </p>
            <div className="mt-1.5 flex h-8 items-end gap-1">
              {[30, 45, 38, 60, 52, 74, 68, 88, 94].map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-brand to-brand-3"
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.8, ease, delay: 1.8 + i * 0.06 }}
                />
              ))}
            </div>
            <p className="mt-1.5 text-[10.5px] text-muted">3 fixes for Cloud Support roles</p>
          </FloatCard>
          <FloatCard className="-right-2 top-[14%] w-[230px] xl:-right-8" delay={2} y={cardB}>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-brand">
                <CalendarCheck2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[12px] font-semibold text-ink">Mentor mock booked</p>
                <p className="text-[11px] text-muted">Tue 7:00 PM ET · System design</p>
              </div>
            </div>
          </FloatCard>
          <FloatCard className="-right-4 bottom-[14%] w-[220px] xl:-right-12" delay={2.4} y={cardC}>
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-brand">
              <Gauge className="h-3.5 w-3.5" /> Readiness Score
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-[26px] font-semibold tracking-[-0.04em] text-ink">84</span>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10.5px] font-semibold text-blue-600">Ready to apply</span>
            </div>
            <div className="relative mt-2 h-1.5 rounded-full bg-[linear-gradient(90deg,#e2e8f0_0%,#e2e8f0_59%,#bfdbfe_59%,#bfdbfe_79%,#3b82f6_79%)]">
              <motion.span
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-ink shadow"
                initial={{ left: "58%" }}
                animate={{ left: "84%" }}
                transition={{ duration: 1.6, ease, delay: 2.8 }}
              />
            </div>
            <p className="mt-2 text-[10.5px] text-muted">First mock 58 → 84 after 3 weeks</p>
          </FloatCard>
        </div>
      </motion.div>
      </motion.div>
    </section>
  );
}
