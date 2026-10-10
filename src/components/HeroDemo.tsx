import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Briefcase,
  Building2,
  Check,
  FileText,
  Loader2,
  MapPin,
  MessageSquare,
  Sparkles,
  Users,
  ArrowRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { AppWindow, Bar, Counter, ease, Ring } from "./ui";

const steps = ["Analyzing job…", "Understanding requirements…", "Matching your experience…", "Preparing interview…"];
const skills = ["React", "TypeScript", "Next.js", "System Design"];
const scores = [
  { label: "Resume Match", v: 94 },
  { label: "Technical", v: 89 },
  { label: "Behavioral", v: 82 },
  { label: "Company Knowledge", v: 91 },
];
// phase timeline (ms)
const timeline = [0, 1300, 2400, 3500, 4600, 5800, 8600];
const LOOP = 14500;

export function useHeroPhase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (reduce) {
      setPhase(6);
      return;
    }
    if (!inView) return;
    const ids = timeline.map((t, i) => setTimeout(() => setPhase(i), t + 400));
    const loop = setTimeout(() => setCycle((c) => c + 1), LOOP);
    return () => {
      ids.forEach(clearTimeout);
      clearTimeout(loop);
    };
  }, [inView, cycle, reduce]);
  return { ref, phase };
}

export function HeroDemo({ phase }: { phase: number }) {
  const analyzing = phase >= 1 && phase <= 4;
  const status = phase === 0 ? "Ready" : phase <= 4 ? "Analyzing" : phase === 5 ? "Scoring" : "Plan ready";

  return (
    <AppWindow
      title="hirejo.app / opportunities / acme"
      right={
        <span
          className={cn(
            "flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors duration-500",
            phase >= 6 ? "bg-green-50 text-green-600" : "bg-blue-50 text-brand"
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", phase >= 6 ? "bg-ok" : "animate-pulse bg-brand")} />
          {status}
        </span>
      }
    >
      <div className="grid min-h-[440px] grid-cols-1 md:grid-cols-[52px_1fr_1.05fr]">
        {/* sidebar */}
        <aside className="hidden flex-col items-center gap-2 border-r border-slate-100 bg-slate-50/60 py-4 md:flex">
          {[Briefcase, FileText, MessageSquare, BarChart3, Users].map((Icon, i) => (
            <span
              key={i}
              className={cn(
                "grid h-8 w-8 place-items-center rounded-lg transition-colors",
                i === 0 ? "bg-white text-brand shadow-sm ring-1 ring-blue-100" : "text-slate-400"
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
          ))}
        </aside>

        {/* job column */}
        <div className="relative overflow-hidden border-b border-slate-100 p-5 md:border-b-0 md:border-r md:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Job opportunity</p>
          <motion.div
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="mt-4 flex items-center gap-3"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-slate-800 to-slate-600 text-[15px] font-bold text-white shadow-md">
              A
            </span>
            <div>
              <p className="text-[13px] font-semibold text-ink">Acme Technologies</p>
              <p className="flex items-center gap-1 text-[11px] text-muted">
                <MapPin className="h-3 w-3" /> San Francisco · Hybrid
              </p>
            </div>
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.45 }}
            className="mt-4 text-[22px] font-semibold leading-tight tracking-[-0.03em] text-ink"
          >
            Senior Frontend Engineer
          </motion.h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {skills.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease, delay: 0.6 + i * 0.08 }}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all duration-500",
                  phase >= 2 ? "border-blue-200 bg-blue-50 text-brand shadow-[0_0_0_3px_rgba(59,130,246,0.08)]" : "border-line bg-white text-slate-600"
                )}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {phase >= 2 && <Check className="-ml-0.5 mr-1 inline h-3 w-3" />}
                {s}
              </motion.span>
            ))}
          </div>

          {/* JD lines with scanner */}
          <div className="relative mt-5 space-y-2.5">
            {[92, 78, 86, 64, 88, 72, 54].map((w, i) => (
              <div key={i} className="relative h-2 overflow-hidden rounded-full bg-slate-100" style={{ width: `${w}%` }}>
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-3/70 to-lilac/60"
                  initial={{ width: 0 }}
                  animate={{ width: phase >= 2 && [0, 2, 4].includes(i) ? `${40 + i * 8}%` : 0 }}
                  transition={{ duration: 0.8, ease, delay: i * 0.12 }}
                />
              </div>
            ))}
            <AnimatePresence>
              {analyzing && (
                <motion.div
                  key="scan"
                  initial={{ opacity: 0, top: "-10%" }}
                  animate={{ opacity: 1, top: ["-10%", "100%"] }}
                  exit={{ opacity: 0 }}
                  transition={{ top: { duration: 1.8, repeat: Infinity, ease: "easeInOut" }, opacity: { duration: 0.3 } }}
                  className="pointer-events-none absolute inset-x-[-12px] h-8 bg-gradient-to-b from-transparent via-brand-3/25 to-transparent"
                >
                  <div className="absolute inset-x-0 top-1/2 h-px bg-brand-3/70" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-[11px] text-muted">
            <span className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" /> 4 interview rounds
            </span>
            <span className="font-medium text-ink">$180k – $220k</span>
          </div>
        </div>

        {/* AI column */}
        <div className="relative bg-gradient-to-b from-[#F8FAFF] to-white p-5 md:p-6">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
              <span className="grid h-5 w-5 place-items-center rounded-md bg-gradient-to-br from-brand-2 to-violet text-white">
                <Sparkles className="h-3 w-3" />
              </span>
              HireJo AI
            </p>
            <span className="text-[10px] font-medium text-slate-400">Context: job · resume · company</span>
          </div>

          <div className="relative mt-4 min-h-[300px]">
            <AnimatePresence mode="wait">
              {phase < 5 ? (
                <motion.ul
                  key="steps"
                  exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease }}
                  className="space-y-2.5"
                >
                  {steps.map((s, i) => {
                    const state = phase > i + 1 ? "done" : phase === i + 1 ? "active" : "idle";
                    return (
                      <motion.li
                        key={s}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: phase >= i + 1 || phase === 0 ? 1 : 0.45, x: 0 }}
                        transition={{ duration: 0.5, ease, delay: phase === 0 ? 0.7 + i * 0.08 : 0 }}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border px-3.5 py-3 text-[12.5px] transition-all duration-500",
                          state === "active"
                            ? "border-blue-200 bg-white shadow-[var(--shadow-glow)]"
                            : state === "done"
                              ? "border-slate-100 bg-white"
                              : "border-dashed border-slate-200 bg-transparent"
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-5 w-5 shrink-0 place-items-center rounded-full",
                            state === "done" ? "bg-brand text-white" : state === "active" ? "text-brand" : "bg-slate-100 text-slate-300"
                          )}
                        >
                          {state === "done" ? (
                            <Check className="h-3 w-3" strokeWidth={3} />
                          ) : state === "active" ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                          )}
                        </span>
                        <span className={cn("font-medium", state === "active" ? "text-shimmer" : state === "done" ? "text-ink" : "text-slate-400")}>
                          {s}
                        </span>
                        {state === "done" && <span className="ml-auto text-[10px] text-slate-400">{[0.8, 1.1, 0.9, 1.2][i]}s</span>}
                      </motion.li>
                    );
                  })}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1 }}
                    className="!mt-5 rounded-xl border border-slate-100 bg-white p-3.5"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Your profile</p>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      <span className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-3 to-lilac" />
                      <div className="flex-1 space-y-1.5">
                        <div className="h-2 w-2/3 rounded-full bg-slate-100" />
                        <div className="h-2 w-1/2 rounded-full bg-slate-100" />
                      </div>
                      <span className="text-[10px] font-medium text-brand">resume.pdf</span>
                    </div>
                  </motion.div>
                </motion.ul>
              ) : (
                <motion.div
                  key="score"
                  initial={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.9, ease }}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Interview readiness</p>
                  <div className="mt-3 flex items-center gap-5">
                    <Ring value={87} go size={104} stroke={8} id="hero">
                      <div className="text-center">
                        <Counter to={87} start suffix="%" className="text-[26px] font-semibold tracking-[-0.04em] text-ink" />
                        <p className="text-[9px] font-medium uppercase tracking-wider text-slate-400">Ready</p>
                      </div>
                    </Ring>
                    <div className="flex-1 text-[12px] leading-relaxed text-muted">
                      You're a <span className="font-semibold text-ink">strong match</span>. Focus on behavioral stories and system design depth.
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {scores.map((s, i) => (
                      <div key={s.label}>
                        <div className="mb-1.5 flex justify-between text-[11.5px]">
                          <span className="font-medium text-slate-600">{s.label}</span>
                          <Counter to={s.v} start suffix="%" delay={0.15 + i * 0.12} className="font-semibold text-ink" />
                        </div>
                        <Bar value={s.v} go delay={0.15 + i * 0.12} />
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {phase >= 6 && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.7, ease }}
                className="mt-4 flex items-center gap-3 rounded-xl bg-gradient-to-r from-brand to-brand-3 p-3 text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.8)]"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-[12.5px] font-semibold tracking-[-0.01em]">Your interview plan is ready.</span>
                <span className="ml-auto flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-brand">
                  Open <ArrowRight className="h-3 w-3" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppWindow>
  );
}
