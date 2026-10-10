import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { Counter, ease, Eyebrow, Reveal, SplitText, Typewriter, useOnce } from "./ui";

const metrics = [
  { v: 94, suffix: "%", label: "Job match", tone: "text-brand" },
  { v: 12, prefix: "+", label: "Relevant keywords", tone: "text-ok" },
  { v: 3, label: "Missing skills", tone: "text-amber-500" },
  { v: 8, label: "Relevant experiences", tone: "text-violet" },
];
const AFTER = "Optimized React rendering architecture, reducing page interaction latency by 35%.";

function ResumeDoc({ go }: { go: boolean }) {
  const [stage, setStage] = useState(0); // 0 idle, 1 flagged, 2 rewriting, 3 done
  useEffect(() => {
    if (!go) return;
    const a = setTimeout(() => setStage(1), 900);
    const b = setTimeout(() => setStage(2), 2300);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [go]);

  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-blue-100 via-indigo-50 to-violet-100 sm:-inset-10" />
      <div className="bg-grid absolute -inset-6 rounded-[36px] opacity-50 sm:-inset-10 [mask-image:radial-gradient(ellipse,black,transparent_75%)]" />
      <motion.div
        initial={{ rotate: -2, y: 30, opacity: 0 }}
        whileInView={{ rotate: 0, y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease }}
        className="relative mx-auto max-w-[460px] rounded-2xl border border-white bg-white p-6 shadow-[var(--shadow-float)] sm:p-8"
      >
        <div className="flex items-center gap-3">
          <span className="h-11 w-11 rounded-full bg-gradient-to-br from-brand-3 to-lilac" />
          <div>
            <p className="text-[15px] font-semibold tracking-tight">Jordan Lee</p>
            <p className="text-[11.5px] text-muted">Frontend Engineer · San Francisco</p>
          </div>
          <span className="ml-auto rounded-full bg-blue-50 px-2 py-1 text-[10px] font-semibold text-brand">Tailored for Acme</span>
        </div>
        <div className="mt-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Experience</div>
        <div className="mt-2 flex items-baseline justify-between">
          <p className="text-[13px] font-semibold">Senior Engineer · Northwind</p>
          <p className="text-[11px] text-slate-400">2021 — now</p>
        </div>

        {/* the line being rewritten */}
        <div
          className={cn(
            "relative mt-3 rounded-xl border p-3 transition-all duration-700",
            stage === 0 ? "border-transparent" : stage === 1 ? "border-amber-200 bg-amber-50/60" : "border-blue-200 bg-blue-50/50 shadow-[var(--shadow-glow)]"
          )}
        >
          <AnimatePresence mode="wait">
            {stage < 2 ? (
              <motion.p key="before" exit={{ opacity: 0, y: -6, filter: "blur(4px)" }} className="text-[12.5px] text-slate-600">
                <span className={cn("transition-all duration-500", stage === 1 && "text-slate-400 line-through decoration-amber-400")}>
                  • Worked on React applications.
                </span>
              </motion.p>
            ) : (
              <motion.p key="after" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[12.5px] font-medium text-ink">
                • <Typewriter text={AFTER} go speed={22} onDone={() => setStage(3)} />
              </motion.p>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {stage >= 1 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={cn(
                  "absolute -right-2 -top-3 rounded-full px-2 py-0.5 text-[9.5px] font-semibold shadow-sm",
                  stage === 1 ? "bg-amber-400 text-white" : "bg-brand text-white"
                )}
              >
                {stage === 1 ? "Too vague" : stage === 2 ? "Rewriting…" : "Improved"}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3 space-y-2 px-3">
          {[88, 74, 80].map((w, i) => (
            <div key={i} className="h-2 rounded-full bg-slate-100" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="mt-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Skills</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["React", "TypeScript", "Next.js", "GraphQL", "Testing"].map((s, i) => (
            <span key={s} className={cn("rounded-md px-2 py-0.5 text-[11px] font-medium", i < 3 ? "bg-blue-50 text-brand" : "bg-slate-100 text-slate-500")}>
              {s}
            </span>
          ))}
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={stage >= 3 ? { opacity: 1, scale: 1 } : {}}
            className="rounded-md border border-dashed border-ok/50 bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-600"
          >
            + Web Vitals
          </motion.span>
        </div>
      </motion.div>

      {/* floating keyword chip */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={stage >= 3 ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease }}
        className="absolute -right-2 bottom-10 hidden rounded-xl border border-white bg-white/95 p-3 shadow-[var(--shadow-float)] backdrop-blur sm:block lg:-right-8"
      >
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Keywords matched</p>
        <p className="mt-1 text-[12px] font-semibold text-ink">performance · latency · architecture</p>
      </motion.div>
    </div>
  );
}

export function Resume() {
  const [ref, go] = useOnce<HTMLDivElement>(0.35);
  return (
    <section className="relative overflow-hidden py-24 sm:py-32" data-story="Resume">
      <div ref={ref} className="container-x grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <ResumeDoc go={go} />
        </div>
        <div className="order-1 lg:order-2">
          <Reveal y={12}>
            <Eyebrow>AI Resume Intelligence</Eyebrow>
          </Reveal>
          <h2 className="mt-5 text-[36px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl md:text-[58px]">
            <SplitText text="Your resume." />
            <br />
            <SplitText text="Optimized for the job." delay={0.15} className="font-extrabold tracking-[-0.03em] text-gradient" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
              HireJo compares every line of your resume against the role — and rewrites weak bullets into measurable impact.
            </p>
          </Reveal>
          <div className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {metrics.map((m, i) => (
              <Reveal key={m.label} delay={0.1 + i * 0.08} y={16} blur={false} className="bg-white p-5">
                <Counter
                  to={m.v}
                  prefix={m.prefix}
                  suffix={m.suffix}
                  start={go}
                  delay={0.3 + i * 0.12}
                  className={cn("text-[34px] font-semibold tracking-[-0.04em]", m.tone)}
                />
                <p className="mt-0.5 text-[13px] text-muted">{m.label}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3} className="mt-5 rounded-2xl border border-blue-100 bg-gradient-to-br from-[#F5F8FF] to-white p-5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              <Sparkles className="h-3.5 w-3.5" /> AI suggestion
            </p>
            <div className="mt-3 grid gap-2 text-[13px] sm:grid-cols-[1fr_auto_1.4fr] sm:items-center">
              <p className="rounded-lg bg-slate-50 px-3 py-2 text-slate-400 line-through decoration-slate-300">"Worked on React applications."</p>
              <ArrowRight className="mx-auto hidden h-4 w-4 text-brand-3 sm:block" />
              <p className="rounded-lg bg-white px-3 py-2 font-medium text-ink ring-1 ring-blue-100">
                "Optimized React rendering architecture, reducing latency by <span className="text-brand">35%</span>."
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
