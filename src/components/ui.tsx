import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

/* ---------- motion tokens ---------- */
export const ease = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.65, 0, 0.35, 1] as const;
export const dur = { fast: 0.25, base: 0.75, slow: 1.2 };
export const stagger = 0.08;

export const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: dur.base, ease } },
};
export const staggerParent = (s = stagger, d = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: s, delayChildren: d } },
});

/* ---------- Reveal ---------- */
type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number; blur?: boolean; amount?: number };
export function Reveal({ children, delay = 0, y = 30, blur = true, amount = 0.3, className, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ duration: dur.base, ease, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Stagger words heading ---------- */
export function SplitText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <motion.span
      className={cn("inline", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={staggerParent(0.06, delay)}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "105%", opacity: 0 },
              show: { y: "0%", opacity: 1, transition: { duration: 0.8, ease } },
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* ---------- useInViewOnce ---------- */
export function useOnce<T extends Element>(amount = 0.4) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount });
  return [ref, inView] as const;
}

/* ---------- Counter ---------- */
export function Counter({
  to,
  duration = 1.6,
  suffix = "",
  prefix = "",
  className,
  start,
  delay = 0,
}: {
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  start?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const go = start ?? inView;
  useEffect(() => {
    if (!ref.current) return;
    if (!go) {
      ref.current.textContent = `${prefix}0${suffix}`;
      return;
    }
    const c = animate(0, to, {
      duration,
      delay,
      ease,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });
    return () => c.stop();
  }, [go, to, duration, prefix, suffix, delay]);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}0{suffix}
    </span>
  );
}

/* ---------- Progress bar ---------- */
export function Bar({
  value,
  go,
  delay = 0,
  className,
  color = "from-brand to-brand-3",
}: {
  value: number;
  go: boolean;
  delay?: number;
  className?: string;
  color?: string;
}) {
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-slate-100", className)}>
      <motion.div
        className={cn("h-full origin-left rounded-full bg-gradient-to-r", color)}
        style={{ width: `${value}%` }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: go ? 1 : 0 }}
        transition={{ duration: 1.3, ease, delay }}
      />
    </div>
  );
}

/* ---------- Score ring ---------- */
export function Ring({
  value,
  go,
  size = 120,
  stroke = 9,
  delay = 0,
  children,
  id = "ring",
}: {
  value: number;
  go: boolean;
  size?: number;
  stroke?: number;
  delay?: number;
  children?: ReactNode;
  id?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="60%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#EFF6FF" strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={`url(#g-${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: go ? c * (1 - value / 100) : c }}
          transition={{ duration: 1.6, ease, delay }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

/* ---------- App window chrome ---------- */
export function AppWindow({
  children,
  className,
  title = "hirejo.app",
  right,
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  right?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[18px] border border-white/70 bg-white/95 shadow-[var(--shadow-float)] ring-1 ring-slate-900/[0.04]",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-slate-100 bg-gradient-to-b from-white to-slate-50/60 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FCA5A5]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FCD34D]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#86EFAC]" />
        </div>
        <div className="mx-auto flex items-center gap-1.5 rounded-md bg-slate-100/80 px-3 py-0.5 text-[10.5px] font-medium text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-3" />
          {title}
        </div>
        <div className="flex min-w-[42px] justify-end">{right}</div>
      </div>
      {children}
    </div>
  );
}

/* ---------- Eyebrow ---------- */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand shadow-sm backdrop-blur",
        className
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-brand-3 opacity-60" />
        <span className="relative h-1.5 w-1.5 rounded-full bg-brand" />
      </span>
      {children}
    </span>
  );
}

/* ---------- Section header ---------- */
export function SectionHeader({
  eyebrow,
  title,
  accent,
  sub,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  sub?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-xl", className)}>
      {eyebrow && (
        <Reveal y={12}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <h2 className="mt-5 text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl md:text-[56px]">
        <SplitText text={title} />
        {accent && (
          <>
            {" "}
            <SplitText text={accent} delay={0.15} className="font-extrabold tracking-[-0.03em] text-gradient" />
          </>
        )}
      </h2>
      {sub && (
        <Reveal delay={0.2} y={16}>
          <p className={cn("mt-5 text-[17px] leading-relaxed text-muted", align === "center" && "mx-auto max-w-xl")}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Magnetic button ---------- */
export function MagneticButton({
  children,
  className,
  variant = "primary",
  href = "#",
  strength = 0.3,
}: {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
  href?: string;
  strength?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });
  return (
    <motion.a
      href={href}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-[14px] font-semibold tracking-[-0.01em] transition-shadow duration-300",
        variant === "primary"
          ? "bg-gradient-to-b from-brand-2 to-brand text-white shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_10px_30px_-10px_rgba(37,99,235,0.8)] hover:shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_16px_40px_-10px_rgba(37,99,235,0.9)]"
          : "border border-line bg-white/80 text-ink shadow-sm backdrop-blur hover:border-blue-200 hover:bg-white",
        className
      )}
    >
      {variant === "primary" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <span className="relative flex items-center gap-2">{children}</span>
    </motion.a>
  );
}

/* ---------- Logo ---------- */
export function Logo({ className, mark = 40 }: { className?: string; mark?: number }) {
  return (
    <a href="#top" className={cn("flex items-center gap-2", className)} aria-label="HireJo home">
      <img
        src="https://res.cloudinary.com/ddr8ylakx/image/upload/v1791522738/Minimalist_Blue_Humanist_H_Logo_kghyez.png"
        width={mark}
        height={mark}
        alt=""
        aria-hidden
        className="rounded-[9px]"
      />
      <span className="font-display text-[18px] font-semibold tracking-[-0.04em] text-ink">
        Hire<span className="text-brand">Jo</span>
      </span>
    </a>
  );
}

/* ---------- Typing text ---------- */
export function Typewriter({
  text,
  go,
  speed = 28,
  className,
  onDone,
  caret = true,
}: {
  text: string;
  go: boolean;
  speed?: number;
  className?: string;
  onDone?: () => void;
  caret?: boolean;
}) {
  const [n, setN] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    if (!go) {
      setN(0);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i++;
      setN(i);
      if (i >= text.length) {
        clearInterval(id);
        doneRef.current?.();
      }
    }, speed);
    return () => clearInterval(id);
  }, [go, text, speed]);
  return (
    <span className={className}>
      {text.slice(0, n)}
      {caret && go && n < text.length && (
        <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-brand" />
      )}
    </span>
  );
}

/* ---------- Waveform ---------- */
export function Waveform({ bars = 40, active = true, className, color = "bg-brand-3" }: { bars?: number; active?: boolean; className?: string; color?: string }) {
  const seeds = useRef(Array.from({ length: bars }, (_, i) => 0.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 0.75));
  return (
    <div className={cn("flex h-10 items-center gap-[3px]", className)}>
      {seeds.current.map((s, i) => (
        <motion.span
          key={i}
          className={cn("w-[3px] rounded-full", color)}
          initial={{ height: "15%" }}
          animate={
            active
              ? { height: [`${15 + s * 20}%`, `${s * 100}%`, `${20 + s * 30}%`, `${s * 85}%`, `${15 + s * 20}%`] }
              : { height: "12%" }
          }
          transition={{ duration: 1.4 + (i % 5) * 0.18, repeat: Infinity, ease: "easeInOut", delay: (i % 7) * 0.06 }}
        />
      ))}
    </div>
  );
}

/* ---------- Soft gradient stage ---------- */
export function Stage({ children, className, tone = "blue" }: { children: ReactNode; className?: string; tone?: "blue" | "lilac" | "sky" }) {
  const bg =
    tone === "blue"
      ? "from-[#DBEAFE] via-[#EFF6FF] to-[#E0E7FF]"
      : tone === "lilac"
        ? "from-[#E0E7FF] via-[#EEF2FF] to-[#F5F3FF]"
        : "from-[#E0F2FE] via-[#EFF6FF] to-[#DBEAFE]";
  return (
    <div className={cn("relative overflow-hidden rounded-[28px] border border-white bg-gradient-to-br shadow-[var(--shadow-card)]", bg, className)}>
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 animate-[drift_18s_ease-in-out_infinite] rounded-full bg-brand-3/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 animate-[drift_22s_ease-in-out_infinite_reverse] rounded-full bg-lilac/25 blur-3xl" />
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative">{children}</div>
    </div>
  );
}
