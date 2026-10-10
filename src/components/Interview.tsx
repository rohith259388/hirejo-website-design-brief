import { AnimatePresence, motion } from "framer-motion";
import { Brain, ChevronRight, Lightbulb, MessageSquareText, Mic, Puzzle, Sparkles, Video } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { AppWindow, Bar, Counter, ease, Eyebrow, Reveal, SectionHeader, SplitText, Stage, Typewriter, useOnce, Waveform } from "./ui";

const testing = [
  { icon: Brain, label: "Performance knowledge" },
  { icon: Puzzle, label: "Problem solving" },
  { icon: MessageSquareText, label: "Communication" },
];
const structure = [
  { k: "Problem", d: "Dashboard took 4.2s to become interactive." },
  { k: "Decision", d: "Profiled renders, chose memoization + virtualization." },
  { k: "Implementation", d: "Split bundles, windowed lists, moved state down." },
  { k: "Result", d: "TTI down 35%, support tickets down 20%." },
];
const qlist = [
  "Tell me about a time you improved the performance of a React application.",
  "How do you decide between local and global state?",
  "Describe a disagreement with a designer.",
];

export function InterviewPrep() {
  const [ref, go] = useOnce<HTMLDivElement>(0.3);
  return (
    <section className="relative py-24 sm:py-32" data-story="Prepare">
      <div className="container-x">
        <SectionHeader
          eyebrow="Interview Preparation"
          title="Practice what they're"
          accent="actually likely to ask."
          sub="Questions generated from the role, the company and your resume — with the reasoning behind each one."
        />
        <Reveal className="mt-14" y={50}>
          <Stage tone="sky" className="px-3 py-8 sm:px-10 sm:py-14">
            <div ref={ref} className="mx-auto max-w-[1000px]">
              <AppWindow title="hirejo.app / prep / acme">
                <div className="grid md:grid-cols-[240px_1fr]">
                  <aside className="hidden border-r border-slate-100 bg-slate-50/50 p-4 md:block">
                    <p className="px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Your plan · 24 questions</p>
                    <ul className="mt-3 space-y-1">
                      {qlist.map((q, i) => (
                        <li
                          key={q}
                          className={cn(
                            "rounded-lg px-2.5 py-2 text-[11.5px] leading-snug",
                            i === 0 ? "bg-white font-medium text-ink shadow-sm ring-1 ring-blue-100" : "text-slate-500"
                          )}
                        >
                          {q}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 rounded-lg bg-white p-3 ring-1 ring-slate-100">
                      <p className="text-[10.5px] text-muted">Progress</p>
                      <Bar value={38} go={go} className="mt-2" />
                      <p className="mt-1.5 text-[10.5px] font-medium text-ink">9 of 24 practiced</p>
                    </div>
                  </aside>
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        ["Technical", "bg-blue-50 text-brand"],
                        ["Medium", "bg-amber-50 text-amber-600"],
                        ["Frontend", "bg-violet-50 text-violet"],
                      ].map(([t, c], i) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, y: 6 }}
                          animate={go ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: 0.2 + i * 0.08, duration: 0.5, ease }}
                          className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", c)}
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                    <motion.h3
                      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                      animate={go ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                      transition={{ duration: 0.9, ease, delay: 0.3 }}
                      className="mt-4 font-serif text-[26px] leading-[1.2] tracking-[-0.01em] text-ink sm:text-[32px]"
                    >
                      "Tell me about a time you improved the performance of a React application."
                    </motion.h3>

                    <div className="mt-7 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                      <div>
                        <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                          <Sparkles className="h-3 w-3 text-brand" /> What they are testing
                        </p>
                        <ul className="mt-3 space-y-2">
                          {testing.map((t, i) => (
                            <motion.li
                              key={t.label}
                              initial={{ opacity: 0, x: -10 }}
                              animate={go ? { opacity: 1, x: 0 } : {}}
                              transition={{ duration: 0.6, ease, delay: 0.9 + i * 0.12 }}
                              className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3 py-2.5 text-[12.5px] font-medium shadow-sm"
                            >
                              <span className="grid h-7 w-7 place-items-center rounded-lg bg-blue-50 text-brand">
                                <t.icon className="h-3.5 w-3.5" />
                              </span>
                              {t.label}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">Your answer structure</p>
                        <div className="relative mt-3">
                          <svg className="absolute left-[13px] top-3 h-[calc(100%-24px)] w-1" preserveAspectRatio="none" viewBox="0 0 2 100" aria-hidden>
                            <line x1="1" y1="0" x2="1" y2="100" stroke="#E5E7EB" strokeWidth="2" />
                            <motion.line
                              x1="1"
                              y1="0"
                              x2="1"
                              y2="100"
                              stroke="#3B82F6"
                              strokeWidth="2"
                              initial={{ pathLength: 0 }}
                              animate={go ? { pathLength: 1 } : {}}
                              transition={{ duration: 1.6, ease, delay: 1.4 }}
                            />
                          </svg>
                          <ol className="space-y-3">
                            {structure.map((s, i) => (
                              <motion.li
                                key={s.k}
                                initial={{ opacity: 0, y: 12 }}
                                animate={go ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, ease, delay: 1.4 + i * 0.35 }}
                                className="relative flex gap-3"
                              >
                                <span className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-2 to-brand text-[11px] font-semibold text-white shadow-[0_4px_12px_-4px_rgba(37,99,235,0.8)]">
                                  {i + 1}
                                </span>
                                <div className="flex-1 rounded-xl bg-slate-50/80 px-3 py-2 ring-1 ring-slate-100">
                                  <p className="text-[12.5px] font-semibold text-ink">{s.k}</p>
                                  <p className="text-[11.5px] text-muted">{s.d}</p>
                                </div>
                              </motion.li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </div>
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

/* ------------------- Mock interview ------------------- */
const ANSWER =
  "We chose React because the team already knew it, and its component model let us share UI across three products. The ecosystem also gave us mature testing tools.";
const analysis = [
  { k: "Technical depth", v: 89 },
  { k: "Clarity", v: 76 },
  { k: "Structure", v: 81 },
];

export function MockInterview() {
  const [ref, go] = useOnce<HTMLDivElement>(0.4);
  const [stage, setStage] = useState(0); // 0 asking, 1 answering, 2 analyzing, 3 done
  useEffect(() => {
    if (!go) return;
    const t = setTimeout(() => setStage(1), 1400);
    return () => clearTimeout(t);
  }, [go]);
  useEffect(() => {
    if (stage !== 2) return;
    const t = setTimeout(() => setStage(3), 1200);
    return () => clearTimeout(t);
  }, [stage]);

  return (
    <section className="relative overflow-hidden py-24 sm:py-32" data-story="Practice">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[600px] w-[700px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(219,234,254,0.9),transparent)]" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Reveal y={12}>
            <Eyebrow>Mock Interviews</Eyebrow>
          </Reveal>
          <h2 className="mt-5 text-[36px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            <SplitText text="Rehearse with an interviewer" />{" "}
            <SplitText text="that listens." delay={0.15} className="font-extrabold text-gradient" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
              Speak your answer out loud. HireJo scores depth, clarity and structure — then tells you exactly what would make it stronger.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-2">
            {["Voice or text", "Adaptive follow-ups", "Instant feedback"].map((t) => (
              <span key={t} className="chip !px-3 !py-1.5 !text-[12px]">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" /> {t}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal y={40}>
          <div ref={ref}>
            <AppWindow title="Mock interview · Round 2" right={<span className="text-[10px] font-medium text-red-400">● REC</span>}>
              <div className="grid gap-px bg-slate-100 sm:grid-cols-2">
                {/* interviewer tile */}
                <div className="relative bg-gradient-to-br from-[#E0EAFF] to-[#EEF2FF] p-5">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-600">
                    <Video className="h-3.5 w-3.5" /> Interviewer
                  </div>
                  <div className="mt-4 flex flex-col items-center">
                    <div className="relative">
                      <span className="absolute inset-0 animate-ping rounded-full bg-brand-3/30" style={{ animationDuration: "2.4s" }} />
                      <span className="relative grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-2 to-violet text-[18px] font-semibold text-white shadow-lg">
                        SR
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] font-semibold">Sarah R.</p>
                    <p className="text-[10.5px] text-muted">Engineering Manager</p>
                    <Waveform bars={22} active={stage === 0} className="mt-2 h-6" />
                  </div>
                </div>
                {/* candidate tile */}
                <div className="relative bg-gradient-to-br from-white to-slate-50 p-5">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-600">
                    <Mic className="h-3.5 w-3.5" /> You
                  </div>
                  <div className="mt-4 flex flex-col items-center">
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-slate-200 to-slate-300 text-[18px] font-semibold text-slate-600">
                      JL
                    </span>
                    <p className="mt-2 text-[12px] font-semibold">Jordan L.</p>
                    <p className="text-[10.5px] text-muted">Candidate</p>
                    <Waveform bars={22} active={stage === 1} color="bg-slate-400" className="mt-2 h-6" />
                  </div>
                </div>
              </div>
              <div className="space-y-3 p-5">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={go ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, ease, delay: 0.3 }}
                  className="max-w-[85%] rounded-2xl rounded-tl-sm bg-blue-50 px-4 py-2.5 text-[13px] text-ink"
                >
                  <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wider text-brand">Interviewer</span>
                  "Why did you choose React for this project?"
                </motion.div>
                {stage >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-slate-50 px-4 py-2.5 text-[13px] text-slate-700 ring-1 ring-slate-100"
                  >
                    <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wider text-slate-400">You</span>
                    <Typewriter text={ANSWER} go speed={18} onDone={() => setStage(2)} />
                  </motion.div>
                )}
                <AnimatePresence>
                  {stage === 2 && (
                    <motion.p
                      key="an"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-shimmer flex items-center gap-1.5 text-[12px] font-medium"
                    >
                      HireJo is analyzing your answer…
                    </motion.p>
                  )}
                </AnimatePresence>
                {stage >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, ease }}
                    className="rounded-2xl border border-blue-100 bg-gradient-to-b from-[#F7F9FF] to-white p-4"
                  >
                    <p className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand">
                      <Sparkles className="h-3 w-3" /> AI analysis
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {analysis.map((a, i) => (
                        <div key={a.k}>
                          <div className="mb-1.5 flex justify-between text-[11.5px]">
                            <span className="text-muted">{a.k}</span>
                            <Counter to={a.v} start suffix="%" delay={i * 0.12} className="font-semibold" />
                          </div>
                          <Bar value={a.v} go delay={i * 0.12} />
                        </div>
                      ))}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9, duration: 0.6, ease }}
                      className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber-50/70 p-3 ring-1 ring-amber-100"
                    >
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                      <div className="text-[12.5px]">
                        <p className="font-semibold text-ink">Improve this answer</p>
                        <p className="text-slate-600">"Add the measurable outcome of your decision."</p>
                      </div>
                      <ChevronRight className="ml-auto h-4 w-4 text-slate-400" />
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </AppWindow>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
