import { motion } from "framer-motion";
import { Building2, Clock3, Gauge, Layers, ShieldCheck, Users2 } from "lucide-react";
import { cn } from "../utils/cn";
import { ease, Eyebrow, Reveal, SplitText, useOnce } from "./ui";

const rounds = ["Recruiter screen", "Technical deep-dive", "System design", "Values & team fit"];
const topics = ["React", "TypeScript", "AWS", "System Design"];

export function Company() {
  const [ref, go] = useOnce<HTMLDivElement>(0.35);
  const enter = (i: number) => ({
    initial: { opacity: 0, y: 18, filter: "blur(6px)" },
    animate: go ? { opacity: 1, y: 0, filter: "blur(0px)" } : {},
    transition: { duration: 0.7, ease, delay: 0.25 + i * 0.1 },
  });
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <Reveal y={12}>
            <Eyebrow>Company Intelligence</Eyebrow>
          </Reveal>
          <h2 className="mt-5 text-[36px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl md:text-[54px]">
            <SplitText text="Know the company" /> <SplitText text="before you meet them." delay={0.15} className="font-extrabold text-gradient" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
              Rounds, difficulty, style and recurring topics — aggregated from real candidate experiences and public signals.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8 flex items-center gap-3 text-[13px] text-muted">
            <div className="flex -space-x-2">
              {["from-blue-300 to-blue-500", "from-violet-300 to-violet-500", "from-sky-300 to-sky-500", "from-indigo-300 to-indigo-500"].map((g) => (
                <span key={g} className={cn("h-7 w-7 rounded-full border-2 border-white bg-gradient-to-br", g)} />
              ))}
            </div>
            Built from 1,240 Acme interview reports
          </Reveal>
        </div>

        <Reveal y={40}>
          <div ref={ref} className="relative">
            <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-br from-[#E0EAFF] via-[#F0F5FF] to-[#EDE9FE] sm:-inset-8" />
            <div className="relative rounded-2xl border border-white bg-white p-5 shadow-[var(--shadow-float)] sm:p-7">
              <motion.div {...enter(0)} className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-600 text-lg font-bold text-white">A</span>
                <div>
                  <p className="text-[17px] font-semibold tracking-[-0.02em]">ACME TECHNOLOGIES</p>
                  <p className="flex items-center gap-1 text-[12px] text-muted">
                    <Building2 className="h-3 w-3" /> Developer tools · 1,200 employees
                  </p>
                </div>
                <span className="ml-auto hidden items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[10.5px] font-semibold text-green-600 sm:flex">
                  <ShieldCheck className="h-3 w-3" /> Verified data
                </span>
              </motion.div>

              <div className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-4">
                {[
                  { i: Layers, k: "Interview process", v: "4 rounds" },
                  { i: Gauge, k: "Difficulty", v: "Medium", meter: 3 },
                  { i: Users2, k: "Interview style", v: "Technical + Behavioral" },
                  { i: Clock3, k: "Timeline", v: "~3 weeks" },
                ].map((t, i) => (
                  <motion.div key={t.k} {...enter(i + 1)} className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
                    <t.i className="h-4 w-4 text-brand" />
                    <p className="mt-2 text-[10.5px] font-medium text-muted">{t.k}</p>
                    <p className="mt-0.5 text-[13px] font-semibold leading-snug">{t.v}</p>
                    {t.meter && (
                      <div className="mt-1.5 flex gap-1">
                        {[1, 2, 3, 4, 5].map((m) => (
                          <span key={m} className={cn("h-1 flex-1 rounded-full", m <= t.meter! ? "bg-amber-400" : "bg-slate-200")} />
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              <motion.div {...enter(5)} className="mt-6">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">Likely topics</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {topics.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={go ? { opacity: 1, scale: 1 } : {}}
                      transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.9 + i * 0.08 }}
                      className="rounded-full bg-blue-50 px-3 py-1 text-[12px] font-medium text-brand ring-1 ring-blue-100"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              <motion.div {...enter(6)} className="mt-6">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">Interview process</p>
                <div className="relative mt-4">
                  <div className="absolute left-0 right-0 top-[11px] h-px bg-slate-200" />
                  <motion.div
                    className="absolute left-0 top-[11px] h-px origin-left bg-gradient-to-r from-brand to-lilac"
                    style={{ width: "100%" }}
                    initial={{ scaleX: 0 }}
                    animate={go ? { scaleX: 1 } : {}}
                    transition={{ duration: 1.4, ease, delay: 1.1 }}
                  />
                  <ol className="relative grid grid-cols-4 gap-2">
                    {rounds.map((r, i) => (
                      <li key={r} className="flex flex-col items-start">
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={go ? { scale: 1 } : {}}
                          transition={{ type: "spring", stiffness: 400, damping: 20, delay: 1.2 + i * 0.25 }}
                          className="grid h-6 w-6 place-items-center rounded-full bg-white text-[10px] font-semibold text-brand ring-2 ring-brand-3"
                        >
                          {i + 1}
                        </motion.span>
                        <p className="mt-2 text-[11px] font-medium leading-snug text-slate-600 sm:text-[12px]">{r}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
