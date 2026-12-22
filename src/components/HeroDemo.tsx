import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, FileText, Loader2, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { AppWindow, Counter, ease } from "./ui";

const parse = ["Reading your resume…", "Mapping 5 years of QA work…", "Comparing with live US postings…"];
const have = ["Manual testing", "Jira", "SQL basics", "Regression suites", "Agile"];

const stages = [
  {
    tag: "NOW",
    weeks: "Weeks 0–3",
    title: "Get hired in your current role",
    chips: ["Resume + LinkedIn tuned", "QA interview drills", "Smart Apply"],
    target: "QA Tester roles you can win today",
    match: [86, 86],
    tone: "green",
  },
  {
    tag: "NEXT",
    weeks: "Weeks 3–6",
    title: "Close quick gaps, widen your options",
    chips: ["Python basics", "Playwright", "CI pipelines"],
    target: "QA Automation Engineer",
    match: [74, 90],
    tone: "blue",
  },
  {
    tag: "FUTURE",
    weeks: "Weeks 6–12",
    title: "Move into an AI-era role with a mentor",
    chips: ["LLM testing & evals", "Weekly mentor", "ISTQB CT-AI", "Capstone"],
    target: "AI Test Automation Engineer",
    match: [0, 0],
    tone: "gold",
  },
] as const;

const tones = {
  green: { tag: "bg-blue-100 text-blue-700", ring: "ring-blue-200", line: "bg-ok" },
  blue: { tag: "bg-blue-100 text-brand", ring: "ring-blue-200", line: "bg-brand" },
  gold: { tag: "bg-blue-100 text-blue-700", ring: "ring-blue-200", line: "bg-gold" },
};

// phase: 0 idle, 1-3 parsing steps, 4-6 stages revealed, 7 done
const timeline = [0, 900, 1800, 2700, 3700, 4700, 5700, 6800];
const LOOP = 14000;

export function useHeroPhase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (reduce) {
      setPhase(7);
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
  const status = phase === 0 ? "Ready" : phase <= 3 ? "Reading" : phase < 7 ? "Planning" : "Plan ready";
  return (
    <AppWindow
      title="bridgemyrole.com / pivot-plan"
      right={
        <span
          className={cn(
            "flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors duration-500",
            phase >= 7 ? "bg-blue-50 text-blue-600" : "bg-blue-50 text-brand"
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", phase >= 7 ? "bg-ok" : "animate-pulse bg-brand")} />
          {status}
        </span>
      }
    >
      <div className="grid min-h-[460px] grid-cols-1 text-left md:grid-cols-[0.8fr_1.2fr]">
        {/* profile column */}
        <div className="relative border-b border-slate-100 p-5 md:border-b-0 md:border-r md:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">You today</p>
          <div className="mt-4 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-slate-800 to-slate-600 text-[13px] font-bold text-white shadow-md">
              MR
            </span>
            <div>
              <p className="text-[14px] font-semibold text-ink">Manual QA Tester</p>
              <p className="text-[11px] text-muted">5 years · Columbus, OH</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-[11px] text-slate-600">
            <FileText className="h-3.5 w-3.5 text-brand" /> resume.pdf
            <span className="ml-auto text-[10px] text-slate-400">name &amp; email masked</span>
          </div>

          <ul className="mt-4 space-y-2">
            {parse.map((s, i) => {
              const state = phase > i + 1 ? "done" : phase === i + 1 ? "active" : "idle";
              return (
                <li key={s} className={cn("flex items-center gap-2.5 text-[12px] transition-opacity duration-500", state === "idle" && phase > 0 && "opacity-40")}>
                  <span
                    className={cn(
                      "grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full",
                      state === "done" ? "bg-brand text-white" : state === "active" ? "text-brand" : "bg-slate-100"
                    )}
                    style={{ width: 18, height: 18 }}
                  >
                    {state === "done" ? <Check className="h-3 w-3" strokeWidth={3} /> : state === "active" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                  </span>
                  <span className={cn("font-medium", state === "active" ? "text-shimmer" : state === "done" ? "text-ink" : "text-slate-400")}>{s}</span>
                </li>
              );
            })}
          </ul>

          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Skills you have</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {have.map((s, i) => (
              <span
                key={s}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all duration-500",
                  phase >= 2 ? "border-blue-200 bg-blue-50 text-brand" : "border-line bg-white text-slate-500"
                )}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                {s}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Missing for AI-era QA</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["Python", "Playwright", "LLM evals"].map((s, i) => (
              <motion.span
                key={s}
                initial={false}
                animate={{ opacity: phase >= 3 ? 1 : 0.35 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-full border border-dashed border-blue-300 bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </div>

        {/* plan column */}
        <div className="relative bg-gradient-to-b from-[#F8FAFF] to-white p-5 md:p-6">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
              <span className="grid h-5 w-5 place-items-center rounded-md bg-gradient-to-br from-brand-2 to-brand text-white">
                <Sparkles className="h-3 w-3" />
              </span>
              Your 3-stage Pivot Plan
            </p>
            <span className="text-[10px] font-medium text-slate-400">6–8 hrs / week</span>
          </div>

          <ol className="relative mt-4 space-y-2.5">
            <span className="absolute bottom-6 left-[15px] top-6 w-px bg-slate-200" />
            <motion.span
              className="absolute left-[15px] top-6 w-px origin-top bg-gradient-to-b from-ok via-brand to-gold"
              initial={false}
              animate={{ height: phase >= 6 ? "calc(100% - 48px)" : phase >= 5 ? "45%" : "0%" }}
              transition={{ duration: 0.9, ease }}
            />
            {stages.map((st, i) => {
              const shown = phase >= 4 + i;
              const t = tones[st.tone];
              return (
                <motion.li
                  key={st.tag}
                  initial={false}
                  animate={{ opacity: shown ? 1 : 0.35, x: shown ? 0 : 6 }}
                  transition={{ duration: 0.6, ease }}
                  className="relative flex gap-3"
                >
                  <span
                    className={cn(
                      "relative z-10 mt-3 grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-white text-[11px] font-bold ring-2 transition-all duration-500",
                      shown ? t.ring : "ring-slate-200",
                      shown ? "text-ink" : "text-slate-300"
                    )}
                  >
                    {i + 1}
                  </span>
                  <div
                    className={cn(
                      "flex-1 rounded-xl border bg-white p-3 transition-shadow duration-500",
                      shown && phase === 4 + i ? "border-blue-200 shadow-[var(--shadow-glow)]" : "border-slate-100"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span className={cn("rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider", t.tag)}>{st.tag}</span>
                      <span className="text-[10.5px] text-slate-400">{st.weeks}</span>
                      <span className="ml-auto text-[10.5px] font-semibold text-brand">
                        {st.tone === "gold" ? (
                          <span className="text-blue-600">Future-proof role</span>
                        ) : st.match[0] === st.match[1] ? (
                          <>{shown ? <Counter to={st.match[0]} start suffix="%" /> : "–"} match</>
                        ) : (
                          <>
                            {st.match[0]}% → {shown ? <Counter to={st.match[1]} start suffix="%" delay={0.3} /> : "–"} match
                          </>
                        )}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] font-semibold tracking-[-0.01em] text-ink">{st.title}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {st.chips.map((c) => (
                        <span key={c} className="rounded-md bg-slate-50 px-1.5 py-0.5 text-[10.5px] text-slate-600 ring-1 ring-slate-100">
                          {c}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-ink">
                      <ArrowRight className="h-3 w-3 text-brand" /> {st.target}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>

          <AnimatePresence>
            {phase >= 7 && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.7, ease }}
                className="mt-3 flex items-center gap-3 rounded-xl bg-gradient-to-r from-brand to-brand-3 p-3 text-white shadow-[0_14px_30px_-12px_rgba(37,99,235,0.8)]"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-[12.5px] font-semibold tracking-[-0.01em]">Earn now. Grow into what's next.</span>
                <span className="ml-auto hidden items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-brand sm:flex">
                  Open plan <ArrowRight className="h-3 w-3" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppWindow>
  );
}
