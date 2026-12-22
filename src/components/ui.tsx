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
  color = "from-[#1e40af] to-brand-3",
}: {
  value: number;
  go: boolean;
  delay?: number;
  className?: string;
  color?: string;
}) {
  return (
    <div className={cn("h-1 w-full overflow-hidden rounded-full bg-slate-900/[0.06]", className)}>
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
  colors = ["#2563EB", "#60A5FA", "#60a5fa"],
  track = "#EFF6FF",
}: {
  value: number;
  go: boolean;
  size?: number;
  stroke?: number;
  delay?: number;
  children?: ReactNode;
  id?: string;
  colors?: [string, string, string];
  track?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colors[0]} />
            <stop offset="60%" stopColor={colors[1]} />
            <stop offset="100%" stopColor={colors[2]} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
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
  title = "bridgemyrole.com",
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
          <span className="h-2.5 w-2.5 rounded-full bg-[#cbd5e1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#cbd5e1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#cbd5e1]" />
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
export function Eyebrow({ children, className, dark }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] shadow-sm backdrop-blur",
        dark ? "border-white/10 bg-white/5 text-brand-3" : "border-blue-100 bg-white/80 text-brand",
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
  title,
  accent,
  sub,
  align = "center",
  className,
  dark,
}: {
  title: string;
  accent?: string;
  sub?: ReactNode;
  align?: "center" | "left";
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      <h2
        className={cn(
          "text-[32px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[40px] lg:text-[46px]",
          dark ? "text-white" : "text-ink"
        )}
      >
        <SplitText text={title} />
        {accent && (
          <>
            {" "}
            <motion.span
              initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, ease, delay: 0.25 }}
              className={cn(
                "inline-block pb-[0.06em] font-extrabold tracking-[-0.035em] sm:block sm:w-fit",
                align === "center" && "sm:mx-auto",
                dark ? "text-gradient-light" : "text-gradient"
              )}
            >
              {accent}
            </motion.span>
          </>
        )}
      </h2>
      {sub && (
        <Reveal delay={0.2} y={14} blur={false}>
          <p className={cn("mt-4 max-w-xl text-[16.5px] leading-relaxed", dark ? "text-slate-400" : "text-slate-500", align === "center" && "mx-auto")}>{sub}</p>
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
  variant?: "primary" | "ghost" | "gold" | "ghost-dark" | "ink";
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
          : variant === "gold"
            ? "bg-[linear-gradient(180deg,#60a5fa_0%,#2563eb_100%)] text-[#ffffff] shadow-[0_1px_0_rgba(255,255,255,0.55)_inset,0_14px_34px_-14px_rgba(37, 99, 235,0.65)] hover:shadow-[0_1px_0_rgba(255,255,255,0.55)_inset,0_18px_44px_-14px_rgba(37, 99, 235,0.8)]"
            : variant === "ink"
              ? "bg-[linear-gradient(180deg,#1c2436_0%,#0b1020_100%)] text-white shadow-[0_1px_0_rgba(255,255,255,0.14)_inset,0_14px_34px_-14px_rgba(11,16,32,0.7)] hover:shadow-[0_1px_0_rgba(255,255,255,0.14)_inset,0_18px_44px_-14px_rgba(11,16,32,0.8)]"
              : variant === "ghost-dark"
                ? "border border-white/15 bg-white/[0.04] text-white backdrop-blur hover:border-champagne/50 hover:bg-white/[0.07]"
              : "border border-line bg-white/80 text-ink shadow-sm backdrop-blur hover:border-blue-200 hover:bg-white",
        className
      )}
    >
      {(variant === "primary" || variant === "gold" || variant === "ink") && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <span className="relative flex items-center gap-2">{children}</span>
    </motion.a>
  );
}

/* ---------- Logo ---------- */
// Black B-ribbon mark, cropped to the symbol (transparent background).
export const LOGO_SRC =
  "https://res.cloudinary.com/bqvwhvsg/image/upload/c_crop,x_372,y_392,w_524,h_484/c_pad,w_524,h_524,b_transparent/c_scale,w_160/f_png/v1797936298/Bold_Black_Abstract_B-Ribbon_Symbol.png";
export function Logo({ className, mark = 40 }: { className?: string; mark?: number }) {
  return (
    <a href="#top" className={cn("flex items-center gap-2", className)} aria-label="Bridge My Role home">
      <img
        src={LOGO_SRC}
        width={mark}
        height={mark}
        alt=""
        aria-hidden
        className="shrink-0 object-contain"
      />
      <span className="whitespace-nowrap font-display text-[17px] sm:text-[18px] font-semibold tracking-[-0.04em] text-ink">
        Bridge <span className="text-brand">My Role</span>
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
      ? "from-[#DBEAFE] via-[#EFF6FF] to-[#dbeafe]"
      : tone === "lilac"
        ? "from-[#dbeafe] via-[#eff6ff] to-[#f8faff]"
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

export const LinkedinIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.76v5.69h-4v-5.04c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.95 1.3-1.95 2.66v5.13h-4v-11Z" />
  </svg>
);
