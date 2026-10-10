import { motion } from "framer-motion";
import { Sparkles, Wand2 } from "lucide-react";
import { AppWindow, Bar, Counter, ease, Reveal, Ring, SectionHeader, Stage, useOnce } from "./ui";

const reqs = ["React", "TypeScript", "Next.js", "Performance", "System Design"];
const topics = [
  { t: "React architecture", p: 92 },
  { t: "Performance", p: 88 },
  { t: "State management", p: 74 },
  { t: "System design", p: 81 },
  { t: "Leadership", p: 63 },
];

function Mark({ children, go, delay }: { children: string; go: boolean; delay: number }) {
  return (
    <span className="relative whitespace-nowrap">
      <motion.span
        className="absolute inset-x-[-3px] inset-y-[1px] -z-0 origin-left rounded bg-gradient-to-r from-blue-100 to-violet-100"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: go ? 1 : 0 }}
        transition={{ duration: 0.6, ease, delay }}
      />
      <span className="relative font-medium text-ink">{children}</span>
    </span>
  );
}

export function JobAnalysis() {
  const [ref, go] = useOnce<HTMLDivElement>(0.35);
  return (
    <section className="relative py-24 sm:py-32" data-story="Analyze">
      <div className="container-x">
        <SectionHeader
          eyebrow="AI Job Analysis"
          title="Understand the job"
          accent="before you apply."
          sub="HireJo turns a job description into an interview strategy."
        />
        <Reveal className="mt-14" y={50}>
          <Stage tone="lilac" className="px-3 py-8 sm:px-10 sm:py-14 md:px-16">
            <div ref={ref} className="mx-auto max-w-[980px]">
              <AppWindow title="hirejo.app / analysis">
                <div className="grid md:grid-cols-[1.1fr_1fr]">
                  {/* JD */}
                  <div className="border-b border-slate-100 p-6 md:border-b-0 md:border-r md:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Job description</p>
                    <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.03em]">Senior Frontend Engineer</h3>
                    <p className="text-[12px] text-muted">Acme Technologies · Full-time</p>
                    <p className="mt-5 text-[13px] leading-[1.9] text-slate-500">
                      We're looking for an engineer to lead our web platform. You'll build with{" "}
                      <Mark go={go} delay={0.5}>React</Mark> and <Mark go={go} delay={0.7}>TypeScript</Mark> on a{" "}
                      <Mark go={go} delay={0.9}>Next.js</Mark> stack, own <Mark go={go} delay={1.1}>performance</Mark> across
                      critical flows, contribute to <Mark go={go} delay={1.3}>system design</Mark> decisions, and mentor a growing team.
                    </p>
                    <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">Requirements</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {reqs.map((r, i) => (
                        <motion.span
                          key={r}
                          initial={{ opacity: 0, y: 8 }}
                          animate={go ? { opacity: 1, y: 0 } : {}}
                          transition={{ duration: 0.5, ease, delay: 1.5 + i * 0.08 }}
                          className="chip"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-3" />
                          {r}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                  {/* analysis */}
                  <div className="relative bg-gradient-to-b from-[#F7F9FF] to-white p-6 md:p-8">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={go ? { opacity: 1 } : {}}
                      transition={{ delay: 1.8 }}
                      className="flex items-center gap-2 text-[12px] font-semibold"
                    >
                      <Wand2 className="h-4 w-4 text-brand" /> Interview strategy
                      <span className="ml-auto rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-600">Generated</span>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
                      animate={go ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
                      transition={{ duration: 0.9, ease, delay: 2 }}
                      className="mt-5 flex items-center gap-5 rounded-2xl border border-blue-100 bg-white p-4 shadow-[var(--shadow-soft)]"
                    >
                      <Ring value={94} go={go} size={86} stroke={7} delay={2.1} id="job">
                        <Counter to={94} start={go} delay={2.1} suffix="%" className="text-[20px] font-semibold tracking-tight" />
                      </Ring>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Match score</p>
                        <p className="mt-1 text-[14px] font-semibold text-ink">Excellent fit</p>
                        <p className="text-[12px] text-muted">5 of 5 core requirements met</p>
                      </div>
                    </motion.div>
                    <p className="mt-6 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      <Sparkles className="h-3 w-3 text-brand" /> Likely interview topics
                    </p>
                    <ul className="mt-3 space-y-3">
                      {topics.map((t, i) => (
                        <motion.li
                          key={t.t}
                          initial={{ opacity: 0, x: 14 }}
                          animate={go ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, ease, delay: 2.4 + i * 0.1 }}
                        >
                          <div className="mb-1 flex justify-between text-[12px]">
                            <span className="font-medium text-ink">{t.t}</span>
                            <span className="text-slate-400">{t.p}% likely</span>
                          </div>
                          <Bar value={t.p} go={go} delay={2.5 + i * 0.1} color="from-brand-2 to-lilac" />
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AppWindow>
            </div>
          </Stage>
        </Reveal>
      </div>
    </section>
  );
}
