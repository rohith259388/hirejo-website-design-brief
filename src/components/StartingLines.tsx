import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BadgePercent, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import { ease, SectionHeader } from "./ui";

const lines = [
  {
    tab: "Student / new grad",
    title: "Turn coursework into a first offer.",
    body: "Two portfolio projects that mirror real postings, plus the interviews new grads get.",
    points: ["Junior AI & Data Engineer track", "Projects reviewed by engineers", "New-grad job matching"],
    perk: "40% off with a .edu email",
    cta: "Plan my first role",
  },
  {
    tab: "I was laid off",
    title: "Get back to work first. Then level up.",
    body: "A 30-day sprint: apply in the role you know while you bridge into the next one.",
    points: ["Resume rebuilt in week one", "Smart Apply to roles you can win now", "Pay in 3 interest-free installments"],
    perk: "30% off programs + 2 months All-Access free",
    cta: "Start my 30-day sprint",
  },
  {
    tab: "My role feels at risk",
    title: "Move before you have to.",
    body: "Build the next skill set in 6–8 hours a week, quietly, with a mentor.",
    points: ["A program from your exact role", "Hidden from your current employer", "Invoices for your learning budget"],
    perk: "Often covered by employer learning budgets",
    cta: "Find my next role",
  },
  {
    tab: "Switching into tech",
    title: "No CS degree? Start where tech hires outsiders.",
    body: "We translate your past work into tech resume bullets, then build skills on top.",
    points: ["SOC Analyst & Cloud Support tracks", "CompTIA, AWS & Azure cert roadmap", "Pay in 3 interest-free installments"],
    perk: "Veterans: 30% off any program",
    cta: "Find my first tech role",
  },
];

export function StartingLines() {
  const [i, setI] = useState(0);
  return (
    <section className="relative bg-pearl section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader align="left" title="One platform," accent="four starting lines." />
          <p className="max-w-xs text-[15px] text-slate-500 lg:text-right">Pick yours. The plan, pace and price adapt to it.</p>
        </div>

        <div className="mt-12 flex flex-col gap-3 lg:h-[440px] lg:flex-row">
          {lines.map((l, j) => {
            const on = i === j;
            return (
              <div
                key={l.tab}
                role="button"
                tabIndex={0}
                aria-expanded={on}
                onClick={() => setI(j)}
                onMouseEnter={() => setI(j)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setI(j)}
                className={cn(
                  "group relative cursor-pointer overflow-hidden rounded-[26px] outline-none transition-[flex-grow,background-color,box-shadow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] focus-visible:ring-2 focus-visible:ring-brand",
                  on ? "grain bg-midnight text-white lg:flex-[2.8]" : "bg-white text-ink ring-1 ring-slate-900/[0.07] hover:ring-slate-900/20 lg:flex-1"
                )}
              >
                <div className="relative flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className={cn("text-[13px] font-semibold tabular-nums", on ? "text-brand-3" : "text-slate-400")}>{String(j + 1).padStart(2, "0")}</span>
                    <span className={cn("grid h-8 w-8 place-items-center rounded-full transition-all duration-500", on ? "rotate-45 bg-white/10 text-white" : "text-slate-400 ring-1 ring-slate-900/10")}>
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {!on && <p className="mt-4 text-[17px] font-semibold leading-snug tracking-[-0.025em] lg:mt-auto">{l.tab}</p>}

                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: 0.25 } }}
                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                        className="mt-5 flex flex-1 flex-col lg:mt-auto lg:w-[min(560px,100%)]"
                      >
                        <p className="text-[13px] font-medium text-brand-3">{l.tab}</p>
                        <h3 className="mt-2 text-[24px] font-bold leading-[1.12] tracking-[-0.035em] sm:text-[28px]">{l.title}</h3>
                        <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-slate-400">{l.body}</p>
                        <ul className="mt-4 space-y-1.5">
                          {l.points.map((p) => (
                            <li key={p} className="flex items-center gap-2 text-[13.5px] text-slate-200">
                              <Check className="h-3.5 w-3.5 shrink-0 text-brand-3" strokeWidth={2.4} /> {p}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-white/10 pt-5">
                          <span className="flex items-center gap-2 text-[12.5px] text-slate-300">
                            <BadgePercent className="h-4 w-4 text-brand-3" strokeWidth={1.8} /> {l.perk}
                          </span>
                          <a href="#plan" onClick={(e) => e.stopPropagation()} className="group/cta inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-blue-50">
                            {l.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
