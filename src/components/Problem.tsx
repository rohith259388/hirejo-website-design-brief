import { motion } from "framer-motion";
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

export function Problem() {
  const [ref, go] = useOnce<HTMLDivElement>(0.5);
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
            animate={{ scaleX: go ? 1 : 0 }}
            transition={{ duration: 1.8, ease, delay: 0.2 }}
          />
          <ol className="relative grid grid-cols-2 gap-y-10 sm:grid-cols-4">
            {order.map(([t, d], i) => (
              <motion.li
                key={t}
                initial={{ opacity: 0, y: 10 }}
                animate={go ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease, delay: 0.3 + i * 0.35 }}
                className="flex flex-col items-center px-2 text-center"
              >
                <span className={i === 3 ? "h-[19px] w-[19px] rounded-full bg-brand ring-[6px] ring-blue-100" : "h-[19px] w-[19px] rounded-full border-[1.5px] border-brand bg-white"} />
                <span className={i === 3 ? "mt-5 text-[16px] font-semibold tracking-[-0.02em] text-brand" : "mt-5 text-[16px] font-semibold tracking-[-0.02em] text-ink"}>{t}</span>
                <span className="mt-1 text-[13px] text-slate-500">{d}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
