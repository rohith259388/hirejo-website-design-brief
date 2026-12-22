import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Counter, ease, Reveal, SectionHeader, useOnce } from "./ui";

const stats = [
  { to: 39, suffix: "%", label: "of core skills will change by 2030" },
  { to: 170, suffix: "M", label: "new jobs by 2030, 92M displaced" },
  { text: "AI & data", label: "among the fastest-growing roles" },
];

export function Shift() {
  return (
    <section className="relative border-y border-slate-100 bg-soft">
      <div className="container-x grid gap-6 py-10 lg:grid-cols-[0.8fr_2fr] lg:items-center">
        <Reveal y={12}>
          <p className="text-[20px] font-semibold tracking-[-0.02em] text-ink">The shift is already here.</p>
          <a
            href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/"
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-[12px] text-slate-500 underline-offset-4 hover:text-brand hover:underline"
          >
            WEF Future of Jobs Report 2025 <ArrowUpRight className="h-3 w-3" />
          </a>
        </Reveal>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.08 * i} y={16} blur={false} className="bg-white px-5 py-4">
              <p className="font-display text-[30px] font-semibold tracking-[-0.04em] text-brand">{s.text ?? <Counter to={s.to!} suffix={s.suffix} />}</p>
              <p className="text-[13px] text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const order = [
  ["Check your fit", "Free scores against the role"],
  ["Close your gaps", "Only what's missing"],
  ["Rehearse", "Mock interviews until 80+"],
  ["Then apply", "To roles you can win"],
];

function useJourney(go: boolean) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  useEffect(() => {
    if (!go) return;
    if (reduce) {
      setStep(3);
      return;
    }
    let t: ReturnType<typeof setTimeout>;
    const run = (s: number) => {
      setStep(s);
      // linger on the last step, short reset, steady pace between steps
      t = setTimeout(() => run(s >= 3 ? -1 : s + 1), s === 3 ? 2800 : s === -1 ? 700 : 1100);
    };
    t = setTimeout(() => run(0), 600);
    return () => clearTimeout(t);
  }, [go, reduce]);
  return step;
}

export function Problem() {
  const [ref, go] = useOnce<HTMLDivElement>(0.5);
  const step = useJourney(go);
  const progress = step < 0 ? 0 : step / 3;
  return (
    <section className="relative bg-white pb-16 pt-12 lg:pb-20 lg:pt-14">
      <div className="container-x">
        <SectionHeader title="Most people apply" accent="before they're ready." />
        <Reveal delay={0.15} y={12} blur={false}>
          <p className="mx-auto mt-5 max-w-2xl text-center text-[16.5px] leading-relaxed text-slate-500">
            Missing keywords, hidden gaps, practice on real interviews. <span className="font-medium text-ink">We fix the order.</span>
          </p>
        </Reveal>

        <div ref={ref} className="relative mx-auto mt-14 max-w-4xl">
          <div className="absolute left-[12.5%] right-[12.5%] top-[9px] hidden h-px bg-slate-200 sm:block" />
          <motion.div
            className="absolute left-[12.5%] right-[12.5%] top-[9px] hidden h-px origin-left bg-brand sm:block"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress }}
            transition={{ duration: step < 0 ? 0.5 : 0.9, ease }}
          />
          {/* travelling glow at the tip of the line */}
          <motion.span
            className="pointer-events-none absolute top-[9px] hidden h-2 w-10 -translate-x-full -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.9),transparent)] blur-[2px] sm:block"
            initial={{ left: "12.5%", opacity: 0 }}
            animate={{ left: `${12.5 + 75 * progress}%`, opacity: step > 0 && step < 3 ? 1 : 0 }}
            transition={{ duration: step < 0 ? 0.5 : 0.9, ease }}
          />
          <ol className="relative grid grid-cols-2 gap-y-10 sm:grid-cols-4">
            {order.map(([t, d], i) => {
              const done = i <= step;
              const current = i === step;
              const last = i === 3;
              return (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, y: 10 }}
                  animate={go ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.12 }}
                  className="flex flex-col items-center px-2 text-center"
                >
                  <span className="relative grid h-[19px] w-[19px] place-items-center">
                    {/* halo on the final step */}
                    <motion.span
                      className="absolute -inset-[6px] rounded-full bg-blue-100"
                      initial={false}
                      animate={{ scale: last && done ? 1 : 0.4, opacity: last && done ? 1 : 0 }}
                      transition={{ duration: 0.5, ease }}
                    />
                    <motion.span
                      className="relative h-[19px] w-[19px] rounded-full border-[1.5px] border-brand"
                      initial={false}
                      animate={{ backgroundColor: done ? "#2563eb" : "#ffffff", scale: current ? [1, 1.35, 1] : 1 }}
                      transition={{ duration: 0.5, ease }}
                    />
                    {/* ripple when a step is reached */}
                    <AnimatePresence>
                      {current && (
                        <motion.span
                          key={`r-${step}`}
                          className="absolute inset-0 rounded-full border-2 border-brand"
                          initial={{ scale: 1, opacity: 0.7 }}
                          animate={{ scale: 2.6, opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      )}
                    </AnimatePresence>
                  </span>
                  <span className={`mt-5 text-[16px] font-semibold tracking-[-0.02em] transition-colors duration-500 ${current ? "text-brand" : "text-ink"}`}>{t}</span>
                  <span className="mt-1 text-[13px] text-slate-500">{d}</span>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
