import { motion } from "framer-motion";
import { ArrowRight, Download, Lightbulb, PlayCircle, TrendingUp } from "lucide-react";
import { AppWindow, Bar, Counter, ease, Reveal, Ring, SectionHeader, Stage, useOnce } from "./ui";

const metrics = [
  { k: "Communication", v: 82 },
  { k: "Technical Depth", v: 91 },
  { k: "Clarity", v: 76 },
  { k: "Confidence", v: 87 },
  { k: "Relevance", v: 89 },
];
const trend = [52, 58, 61, 66, 64, 72, 77, 84];

export function Report() {
  const [ref, go] = useOnce<HTMLDivElement>(0.3);
  const pts = trend.map((v, i) => `${(i / (trend.length - 1)) * 200},${60 - ((v - 45) / 45) * 56}`).join(" ");
  return (
    <section className="relative py-24 sm:py-32" data-story="Report">
      <div className="container-x">
        <SectionHeader
          eyebrow="Interview Intelligence"
          title="Every interview should"
          accent="make you better."
          sub="After every practice or real interview, HireJo builds a report that shows exactly where to focus next."
        />
        <Reveal className="mt-14" y={50}>
          <Stage tone="blue" className="px-3 py-8 sm:px-10 sm:py-14">
            <div ref={ref} className="mx-auto max-w-[1000px]">
              <AppWindow
                title="Interview report · Acme · Round 2"
                right={
                  <span className="hidden items-center gap-1 text-[10px] font-medium text-slate-400 sm:flex">
                    <Download className="h-3 w-3" /> PDF
                  </span>
                }
              >
                <div className="grid gap-px bg-slate-100 md:grid-cols-[0.9fr_1.1fr]">
                  <div className="bg-white p-6 sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Overall performance</p>
                    <div className="mt-5 flex items-center gap-6">
                      <Ring value={84} go={go} size={140} stroke={10} id="report" delay={0.3}>
                        <div className="text-center">
                          <Counter to={84} start={go} delay={0.3} suffix="%" className="text-[34px] font-semibold tracking-[-0.05em]" />
                          <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Overall</p>
                        </div>
                      </Ring>
                      <div>
                        <p className="flex items-center gap-1 text-[13px] font-semibold text-ok">
                          <TrendingUp className="h-4 w-4" /> +7 pts
                        </p>
                        <p className="mt-1 text-[12px] text-muted">vs. your last session</p>
                      </div>
                    </div>
                    <div className="mt-7">
                      <p className="text-[11px] font-medium text-slate-500">Progress over 8 sessions</p>
                      <svg viewBox="0 0 200 64" className="mt-2 h-20 w-full overflow-visible">
                        <defs>
                          <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
                            <stop stopColor="#3B82F6" stopOpacity="0.25" />
                            <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <motion.polygon
                          points={`0,64 ${pts} 200,64`}
                          fill="url(#trend-fill)"
                          initial={{ opacity: 0 }}
                          animate={go ? { opacity: 1 } : {}}
                          transition={{ duration: 1, delay: 1.4 }}
                        />
                        <motion.polyline
                          points={pts}
                          fill="none"
                          stroke="#2563EB"
                          strokeWidth="2"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={go ? { pathLength: 1 } : {}}
                          transition={{ duration: 1.6, ease, delay: 0.5 }}
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="bg-white p-6 sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">Breakdown</p>
                    <ul className="mt-5 space-y-4">
                      {metrics.map((m, i) => (
                        <li key={m.k}>
                          <div className="mb-1.5 flex justify-between text-[13px]">
                            <span className="font-medium text-slate-700">{m.k}</span>
                            <Counter to={m.v} start={go} delay={0.4 + i * 0.12} suffix="%" className="font-semibold" />
                          </div>
                          <Bar value={m.v} go={go} delay={0.4 + i * 0.12} className="h-2" color={m.v < 80 ? "from-amber-400 to-amber-300" : "from-brand to-brand-3"} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="grid gap-3 border-t border-slate-100 bg-slate-50/50 p-4 sm:p-5 md:grid-cols-2">
                  <motion.div
                    initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                    animate={go ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                    transition={{ duration: 0.8, ease, delay: 1.5 }}
                    className="rounded-xl bg-white p-4 ring-1 ring-amber-100"
                  >
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-600">
                      <Lightbulb className="h-3.5 w-3.5" /> Your biggest opportunity
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-ink">
                      "Your technical answers are strong. Your explanations need more structure."
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                    animate={go ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                    transition={{ duration: 0.8, ease, delay: 1.7 }}
                    className="group flex items-center gap-4 rounded-xl bg-gradient-to-r from-brand to-brand-3 p-4 text-white shadow-[0_14px_30px_-14px_rgba(37,99,235,0.9)]"
                  >
                    <PlayCircle className="h-9 w-9 shrink-0 opacity-90" strokeWidth={1.5} />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100">Next step</p>
                      <p className="mt-1 text-[14px] font-semibold">Practice 5 behavioral questions.</p>
                    </div>
                    <ArrowRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </motion.div>
                </div>
              </AppWindow>
            </div>
          </Stage>
        </Reveal>
      </div>
    </section>
  );
}
