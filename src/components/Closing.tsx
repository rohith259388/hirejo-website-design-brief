import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Gauge, Target } from "lucide-react";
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
    <section id="faq" className="relative bg-white section-y">
      <div className="container-x">
        <SectionHeader title="Frequently asked" accent="questions." />
        <Reveal blur={false} className="mx-auto mt-12 max-w-2xl">
          <ul className="divide-y divide-slate-900/[0.07]">
            {faqs.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <li key={q}>
                  <button onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-center gap-5 py-5 text-left" aria-expanded={isOpen}>
                    <span className="flex-1 text-[15.5px] font-medium tracking-[-0.015em] text-ink">{q}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.35, ease }} className="text-slate-400 group-hover:text-ink">
                      <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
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
                        <p className="pb-6 pr-10 text-[14.5px] leading-relaxed text-slate-500">{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-center text-[14px] text-slate-500">
            Still curious?{" "}
            <a href="#" className="font-medium text-brand hover:underline">
              Talk to us
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* Glossy 3D key tile (Cluely-style) */
function KeyTile({ icon: Icon, className, glow }: { icon: typeof Target; className: string; glow?: boolean }) {
  return (
    <div
      className={cn(
        "absolute grid h-[108px] w-[108px] place-items-center rounded-[26px] bg-[linear-gradient(145deg,#ffffff_0%,#e7ecf5_100%)] shadow-[inset_0_2px_0_#fff,inset_0_-6px_14px_rgba(148,163,184,0.25),0_30px_50px_-20px_rgba(30,58,138,0.35)]",
        glow && "shadow-[inset_0_2px_0_#fff,inset_0_-6px_14px_rgba(148,163,184,0.25),0_0_60px_-6px_rgba(59,130,246,0.55),0_30px_50px_-20px_rgba(30,58,138,0.35)]",
        className
      )}
    >
      <Icon className={cn("h-10 w-10", glow ? "text-brand-2" : "text-slate-400")} strokeWidth={1.4} />
    </div>
  );
}

export function FinalCTA() {
  const [email, setEmail] = useState("");
  return (
    <section id="start" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#e9edf5_30%,#dfe5f1_100%)]">
      <div className="container-x relative grid items-center gap-12 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
        <div>
          <h2 className="max-w-xl text-[34px] font-medium leading-[1.08] tracking-[-0.04em] text-ink sm:text-[44px]">
            <SplitText text="Know where you fit," /> <br className="hidden sm:block" /><SplitText text="in five minutes." delay={0.15} className="text-slate-400" />
          </h2>
          <Reveal delay={0.3} blur={false}>
            <p className="mt-4 max-w-md text-[16px] text-slate-500">Best-fit roles, skill gaps and your fastest path to 80+.</p>
          </Reveal>
          <Reveal delay={0.4} blur={false}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.hash = "plan";
              }}
              className="mt-8 flex max-w-md flex-col gap-2 rounded-2xl bg-white p-1.5 shadow-[0_0_0_1px_rgba(15,23,42,0.06),0_20px_40px_-24px_rgba(15,23,42,0.35)] sm:flex-row"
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
                className="flex-1 rounded-xl bg-transparent px-4 py-3 text-[14.5px] outline-none placeholder:text-slate-400"
              />
              <button type="submit" className="btn-gloss">
                Get my free Pivot Plan
              </button>
            </form>
            <p className="mt-4 text-[12.5px] text-slate-500">Free forever plan · No card required · US only</p>
          </Reveal>
        </div>
        <div className="relative hidden h-[300px] lg:block" aria-hidden>
          <KeyTile icon={Target} className="right-[14%] top-[4%] rotate-[10deg] animate-[float_9s_ease-in-out_infinite]" />
          <KeyTile icon={Gauge} glow className="left-[16%] top-[42%] -rotate-[8deg] animate-[float_11s_ease-in-out_infinite]" />
          <KeyTile icon={ArrowRight} className="bottom-[2%] right-[6%] h-[84px] w-[84px] rotate-[6deg] animate-[float_10s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}

export function Employers() {
  return (
    <section className="relative bg-white pb-6">
      <div className="container-x">
        <div className="lux-card grid gap-8 px-7 py-10 sm:px-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="max-w-2xl text-[28px] font-medium leading-[1.1] tracking-[-0.04em] text-ink sm:text-[34px]">
              Give your people a bridge, <span className="text-slate-400">not just a severance letter.</span>
            </h2>
            <p className="mt-3 text-[15px] text-slate-500">Outplacement, reskilling and career-center seats, with outcome reporting.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <MagneticButton href="#" variant="gold" className="w-full lg:w-[240px]">
              Talk to our team <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#" variant="ghost-dark" className="w-full lg:w-[240px]">
              Hire Bridge graduates
            </MagneticButton>
          </div>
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
      <div className="h-px w-full bg-slate-900/[0.06]" />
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
