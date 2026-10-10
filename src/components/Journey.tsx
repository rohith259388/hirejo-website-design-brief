import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { Briefcase, Check, FileText, GraduationCap, Mic, PartyPopper, Radio, Search, TrendingUp } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { ease, SectionHeader, Waveform } from "./ui";

const Mini = ({ children }: { children: ReactNode }) => (
  <div className="w-full max-w-[340px] rounded-2xl border border-slate-200/70 bg-white p-4 shadow-[var(--shadow-card)]">{children}</div>
);

const stages: { k: string; t: string; d: string; icon: typeof Briefcase; ui: ReactNode }[] = [
  {
    k: "Job",
    t: "Find the opportunity",
    d: "Save any job post from anywhere. HireJo starts working immediately.",
    icon: Briefcase,
    ui: (
      <Mini>
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-800 text-sm font-bold text-white">A</span>
          <div>
            <p className="text-[13px] font-semibold">Senior Frontend Engineer</p>
            <p className="text-[11px] text-muted">Acme Technologies · Saved just now</p>
          </div>
        </div>
      </Mini>
    ),
  },
  {
    k: "Understand",
    t: "Decode the role",
    d: "Requirements, hidden expectations and likely topics — extracted in seconds.",
    icon: Search,
    ui: (
      <Mini>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Likely topics</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {["React architecture", "Performance", "System design", "Leadership"].map((t) => (
            <span key={t} className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-brand">
              {t}
            </span>
          ))}
        </div>
      </Mini>
    ),
  },
  {
    k: "Resume",
    t: "Tailor your story",
    d: "Your resume rewritten around what this role values most.",
    icon: FileText,
    ui: (
      <Mini>
        <div className="flex justify-between text-[12px]">
          <span className="font-medium">Resume match</span>
          <span className="font-semibold text-brand">72% → 94%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-brand to-brand-3" />
        </div>
      </Mini>
    ),
  },
  {
    k: "Prepare",
    t: "Build your plan",
    d: "A personalized set of questions with structures for every answer.",
    icon: GraduationCap,
    ui: (
      <Mini>
        {["React performance story", "State management tradeoffs", "Mentoring example"].map((q, i) => (
          <div key={q} className="flex items-center gap-2 py-1 text-[12px]">
            <span className={cn("grid h-4 w-4 place-items-center rounded-full", i < 2 ? "bg-brand text-white" : "bg-slate-100")}>
              {i < 2 && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
            </span>
            <span className={i < 2 ? "text-slate-400 line-through" : "font-medium"}>{q}</span>
          </div>
        ))}
      </Mini>
    ),
  },
  {
    k: "Practice",
    t: "Rehearse out loud",
    d: "Mock interviews that score your answers and coach you between takes.",
    icon: Mic,
    ui: (
      <Mini>
        <div className="flex items-center gap-3">
          <Waveform bars={24} className="h-7 flex-1" />
          <span className="rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-semibold text-green-600">81%</span>
        </div>
      </Mini>
    ),
  },
  {
    k: "Interview",
    t: "Show up supported",
    d: "The live copilot brings your best stories forward at the right moment.",
    icon: Radio,
    ui: (
      <Mini>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-brand">Copilot</p>
        <p className="mt-1 text-[12.5px]">
          Connect to <span className="font-semibold">React migration</span> · emphasize <span className="font-semibold">−35% latency</span>
        </p>
      </Mini>
    ),
  },
  {
    k: "Improve",
    t: "Learn from every round",
    d: "Reports turn each interview into a sharper next attempt.",
    icon: TrendingUp,
    ui: (
      <Mini>
        <div className="flex h-12 items-end gap-1.5">
          {[48, 56, 62, 60, 71, 78, 84].map((h, i) => (
            <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand to-brand-3" style={{ height: `${h}%`, opacity: 0.4 + i * 0.09 }} />
          ))}
        </div>
      </Mini>
    ),
  },
  {
    k: "Get hired",
    t: "Accept the offer",
    d: "Walk in prepared. Walk out with the job.",
    icon: PartyPopper,
    ui: (
      <div className="relative w-full max-w-[340px] overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-violet p-5 text-white shadow-[0_24px_50px_-20px_rgba(37,99,235,0.8)]">
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-100">Offer received</p>
        <p className="mt-1 text-[17px] font-semibold tracking-tight">Senior Frontend Engineer</p>
        <p className="text-[12px] text-blue-100">Acme Technologies</p>
        <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-brand">
          <Check className="h-3 w-3" strokeWidth={3} /> Accepted
        </span>
      </div>
    ),
  },
];

function Stage({ s, i }: { s: (typeof stages)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const passed = useInView(ref, { once: true, margin: "0px 0px -50% 0px" });
  const on = active || passed;
  const left = i % 2 === 0;
  return (
    <div ref={ref} className="relative grid grid-cols-[44px_1fr] gap-5 py-8 md:grid-cols-[1fr_88px_1fr] md:gap-0 md:py-12">
      {/* text */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={on ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className={cn("col-start-2 row-start-1", left ? "md:col-start-1 md:pr-10 md:text-right" : "md:col-start-3 md:pl-10")}
      >
        <p className={cn("text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-500", on ? "text-brand" : "text-slate-400")}>
          {String(i + 1).padStart(2, "0")} · {s.k}
        </p>
        <h3 className="mt-2 text-[24px] font-semibold tracking-[-0.03em] sm:text-[28px]">{s.t}</h3>
        <p className={cn("mt-2 max-w-sm text-[15px] leading-relaxed text-muted", left && "md:ml-auto")}>{s.d}</p>
        <div className={cn("mt-5 flex md:hidden")}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={on ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease, delay: 0.1 }} className="w-full">
            {s.ui}
          </motion.div>
        </div>
      </motion.div>
      {/* node */}
      <div className="col-start-1 row-start-1 flex justify-center md:col-start-2">
        <motion.span
          animate={on ? { scale: 1 } : { scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={cn(
            "relative z-10 mt-1 grid h-11 w-11 place-items-center rounded-full border-2 transition-all duration-500",
            on ? "border-transparent bg-gradient-to-br from-brand-2 to-brand text-white shadow-[0_0_0_6px_rgba(59,130,246,0.12),0_10px_24px_-8px_rgba(37,99,235,0.8)]" : "border-slate-200 bg-white text-slate-400"
          )}
        >
          <s.icon className="h-[18px] w-[18px]" />
        </motion.span>
      </div>
      {/* ui (desktop) */}
      <motion.div
        initial={{ opacity: 0, x: left ? 30 : -30, filter: "blur(8px)" }}
        animate={on ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.9, ease, delay: 0.1 }}
        className={cn("hidden md:row-start-1 md:flex", left ? "md:col-start-3 md:pl-10" : "md:col-start-1 md:justify-end md:pr-10")}
      >
        {s.ui}
      </motion.div>
    </div>
  );
}

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 55%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.3 });
  return (
    <section className="relative py-24 sm:py-32" data-story="Hired">
      <div className="container-x">
        <SectionHeader eyebrow="Your Career Journey" title="From job post" accent="to job offer." sub="One connected system that moves with you through every stage." />
        <div ref={ref} className="relative mx-auto mt-16 max-w-[1040px]">
          {/* track */}
          <div className="absolute bottom-8 left-[21px] top-8 w-[2px] rounded-full bg-slate-100 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            style={{ scaleY: fill }}
            className="absolute bottom-8 left-[21px] top-8 w-[2px] origin-top rounded-full bg-gradient-to-b from-brand-3 via-brand to-violet shadow-[0_0_12px_rgba(59,130,246,0.6)] md:left-1/2 md:-translate-x-1/2"
          />
          {stages.map((s, i) => (
            <Stage key={s.k} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
