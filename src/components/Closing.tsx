import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Gauge, Plus, Target } from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import { ease, LinkedinIcon, Logo, MagneticButton, Reveal, SectionHeader, SplitText } from "./ui";

const XIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />
  </svg>
);

const faqs = [
  ["How fast can I change roles?", "Bridge Programs take 4–10 weeks. Offer timing depends on your market and effort, so we track applications, interviews and offers instead of promising a date."],
  ["I was just laid off. Where do I start?", "Run the free gap scan, then the 30-day sprint: keep applying in your current role while you bridge into the next. You also get 30% off programs."],
  ["Do I need a CS degree?", "No. Cloud Support, SOC Analyst and QA Automation tracks are built for people without one."],
  ["Will you apply to jobs without asking?", "Never. Nothing is sent until you review it and click Approve."],
  ["Is this only for the US?", "Yes. Jobs, salaries, certifications and mentors are all US-focused."],
  ["Can my employer pay?", "Often. We invoice learning budgets and sell outplacement seats."],
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-pearl section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <SectionHeader align="left" title="Questions," accent="answered." />
          <Reveal delay={0.2} blur={false}>
            <p className="mt-5 max-w-xs text-[15px] text-slate-500">
              Can't find what you need?{" "}
              <a href="#" className="font-medium text-ink underline decoration-champagne decoration-2 underline-offset-4">
                Talk to us
              </a>
              .
            </p>
          </Reveal>
        </div>
        <Reveal blur={false}>
          <ul className="divide-y divide-slate-900/[0.08] border-y border-slate-900/[0.08]">
            {faqs.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <li key={q}>
                  <button onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-center gap-5 py-5 text-left" aria-expanded={isOpen}>
                    <span className="lux-num w-6 shrink-0 text-[13px] text-champagne-deep">{String(i + 1).padStart(2, "0")}</span>
                    <span className={cn("flex-1 text-[16.5px] tracking-[-0.015em] transition-colors duration-200", isOpen ? "font-medium text-ink" : "text-slate-700 group-hover:text-ink")}>{q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35, ease }}
                      className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full ring-1 transition-colors", isOpen ? "bg-ink text-white ring-ink" : "text-slate-500 ring-slate-900/15 group-hover:ring-slate-900/30")}
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pl-11 pr-12 text-[14.5px] leading-relaxed text-slate-500">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCTA() {
  const [email, setEmail] = useState("");
  return (
    <section id="start" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#EEF4FF_38%,#E6ECFE_72%,#eff6ff_100%)]" />
      <div className="absolute left-1/2 top-1/2 h-[560px] w-[900px] -translate-x-1/2 -translate-y-1/2 animate-[drift_22s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgba(147,180,255,0.45),transparent)] blur-2xl" />
      <svg className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto w-[1300px] max-w-none -translate-y-1/2 opacity-50" viewBox="0 0 1300 400" fill="none" aria-hidden>
        <path d="M0 330 C 320 120, 980 120, 1300 330" stroke="url(#cta-arc)" strokeWidth="1" />
        <path d="M80 360 C 380 170, 920 170, 1220 360" stroke="url(#cta-arc)" strokeWidth="1" strokeOpacity="0.6" />
        <defs>
          <linearGradient id="cta-arc" x1="0" x2="1">
            <stop stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="0.5" stopColor="#3b82f6" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
        <div className="absolute left-[8%] top-[26%] animate-[float_9s_ease-in-out_infinite] rounded-2xl border border-white bg-white/75 px-4 py-3 shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur">
          <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
            <Gauge className="h-3 w-3" /> Readiness
          </p>
          <p className="lux-num mt-1 text-[28px] leading-none text-brand">84</p>
        </div>
        <div className="absolute right-[8%] top-[22%] animate-[float_10s_ease-in-out_infinite] rounded-2xl border border-white bg-white/75 px-4 py-3 shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur" style={{ animationDelay: "2s" }}>
          <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-champagne-deep">
            <Target className="h-3 w-3" /> Best-fit role
          </p>
          <p className="mt-1 max-w-[180px] text-[12.5px] text-slate-600">Cloud Support Associate · 86% match</p>
        </div>
      </div>

      <div className="container-x relative py-24 text-center lg:py-28">
        <h2 className="mx-auto max-w-3xl text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[50px] lg:text-[56px]">
          <SplitText text="Know where you fit," />{" "}
          <SplitText text="in five minutes." delay={0.15} className="font-extrabold tracking-[-0.035em] text-gradient" />
        </h2>
        <Reveal delay={0.3} blur={false}>
          <p className="mx-auto mt-5 max-w-md text-[17px] text-slate-500">Best-fit roles, skill gaps and your fastest path to 80+.</p>
        </Reveal>
        <Reveal delay={0.4} blur={false}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.hash = "plan";
            }}
            className="mx-auto mt-10 flex max-w-md flex-col gap-2 rounded-[22px] bg-white/85 p-2 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_30px_60px_-30px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/[0.06] backdrop-blur sm:flex-row sm:rounded-full"
          >
            <label htmlFor="cta-email" className="sr-only">
              Work or personal email
            </label>
            <input
              id="cta-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-full bg-transparent px-5 py-3 text-[14.5px] outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="rounded-full bg-[linear-gradient(180deg,#1c2436_0%,#0b1020_100%)] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.14)_inset,0_14px_34px_-14px_rgba(11,16,32,0.7)] transition-opacity hover:opacity-90"
            >
              Get my free Pivot Plan
            </button>
          </form>
          <p className="mt-4 text-[12.5px] text-slate-500">Free forever plan · No card required · US only</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Employers() {
  return (
    <section className="grain relative overflow-hidden bg-midnight">
      <div className="container-x relative grid gap-10 py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <h2 className="max-w-2xl text-[30px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-[38px]">
            Give your people a bridge,{" "}
            <span className="text-gradient-light">not just a severance letter.</span>
          </h2>
          <p className="mt-4 text-[15px] text-slate-400">Outplacement, reskilling and career-center seats, with outcome reporting.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
          <MagneticButton href="#" variant="gold" className="w-full lg:w-[260px]">
            Talk to our team <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="#" variant="ghost-dark" className="w-full lg:w-[260px]">
            Hire Bridge graduates
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

const cols = [
  { h: "Programs", l: [["Bridge Programs", "#programs"], ["Free micro-paths", "#pricing"], ["Certification guide", "#programs"]] },
  { h: "Platform", l: [["Resume & LinkedIn Score", "#scores"], ["Interview Prep", "#interview"], ["Smart Apply", "#apply"], ["Mentors", "#mentors"]] },
  { h: "Company", l: [["For employers", "#"], ["Become a mentor", "#mentors"], ["Pricing", "#pricing"]] },
  { h: "Legal", l: [["Privacy center", "#upload"], ["Privacy policy", "#"], ["Terms", "#"]] },
];

export function Footer() {
  return (
    <footer className="relative bg-white">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-champagne to-transparent" />
      <div className="container-x grid gap-12 py-20 md:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-slate-500">
            Honest career moves for US tech workers. <span className="font-medium text-ink">Land the job you know, then grow into what's next.</span>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {cols.map((c) => (
            <div key={c.h}>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">{c.h}</p>
              <ul className="mt-5 space-y-3">
                {c.l.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="text-[13.5px] text-slate-600 transition-colors duration-200 hover:text-ink">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x flex flex-col items-center justify-between gap-4 border-t border-slate-900/[0.06] py-7 text-[12.5px] text-slate-400 sm:flex-row">
        <p>© 2026 Bridge My Role, Inc. All rights reserved.</p>
        <div className="flex gap-2">
          {[XIcon, LinkedinIcon].map((I, i) => (
            <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full text-slate-500 ring-1 ring-slate-900/10 transition-colors hover:text-ink hover:ring-slate-900/30" aria-label={i ? "LinkedIn" : "X"}>
              <I className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
