import { AnimatePresence, motion } from "framer-motion";
import { Check, Gift, Percent } from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import { ease, SectionHeader } from "./ui";

type Plan = {
  name: string;
  monthly?: number;
  annual?: number;
  flat?: string;
  unit?: string;
  note?: string;
  features: string[];
  cta: string;
  featured?: boolean;
};
type Goal = { key: string; label: string; hint: string; plans: Plan[] };

const goals: Goal[] = [
  {
    key: "profile",
    label: "Resume & LinkedIn",
    hint: "Fix how you look on paper",
    plans: [
      { name: "Free", flat: "$0", note: "No card needed", features: ["Resume & LinkedIn Score, 3 a month", "Top fixes for each score", "Skill-gap scan"], cta: "Score my profile" },
      {
        name: "Profile Pro",
        monthly: 12,
        annual: 8,
        featured: true,
        features: ["Unlimited scores against any role", "Resume tailored to each job in one click", "LinkedIn headline, About and skills rewritten"],
        cta: "Start Profile Pro",
      },
      { name: "Expert teardown", flat: "From $59", unit: "per session", note: "One-time, with a verified recruiter", features: ["Line-by-line review by a tech recruiter", "45-minute video call", "Rewrite notes saved to your plan"], cta: "Browse recruiters" },
    ],
  },
  {
    key: "apply",
    label: "Job applications",
    hint: "Get more interviews, faster",
    plans: [
      { name: "Free", flat: "$0", note: "No card needed", features: ["Daily matched jobs", "5 applications queued a month", "Job tracker (10 roles)"], cta: "See my matches" },
      {
        name: "Apply Pro",
        monthly: 24,
        annual: 16,
        featured: true,
        features: ["Unlimited matched jobs, 85%+ fit only", "Up to 150 applications filled & queued a month; you approve each", "Hiring-manager intros"],
        cta: "Start Apply Pro",
      },
      { name: "Concierge", flat: "$349", unit: "/ month", note: "Cancel anytime", features: ["A career coach runs your search with you", "Weekly 1:1 strategy call", "Up to 25 hand-researched applications a month"], cta: "Book an intro call" },
    ],
  },
  {
    key: "prep",
    label: "Learning & interviews",
    hint: "Build skills, practice on your time",
    plans: [
      { name: "Free", flat: "$0", note: "No card needed", features: ["2 AI mock interviews a month", "Free micro-paths", "Community access"], cta: "Start practicing" },
      {
        name: "Prep Pass",
        monthly: 18,
        annual: 12,
        featured: true,
        features: ["Unlimited AI mock interviews", "Full 10,000+ question library", "Every micro-path and cert study plan"],
        cta: "Start Prep Pass",
      },
      { name: "Mentor mocks", flat: "From $79", unit: "per session", note: "With a verified engineer", features: ["Live coding or system design mock", "Written feedback and a replay", "Hand-off from your AI practice history"], cta: "Book a mock" },
    ],
  },
  {
    key: "expert",
    label: "Expert advice",
    hint: "Talk to a real person",
    plans: [
      { name: "Profile teardown", flat: "$59–$129", unit: "per session", features: ["Resume and LinkedIn review", "Portfolio and GitHub review", "Recruiter's-eye notes"], cta: "Find a recruiter" },
      { name: "Mock interview", flat: "$79–$249", unit: "per session", featured: true, features: ["Coding or system design loop", "Behavioral round with a hiring manager", "Scored feedback saved to your plan"], cta: "Find an engineer" },
      { name: "Career & offer", flat: "$69–$199", unit: "per session", features: ["Career pivot strategy", "Offer review before you sign", "Salary negotiation prep"], cta: "Find a mentor" },
    ],
  },
  {
    key: "program",
    label: "Program + mentor",
    hint: "Change roles with a guide",
    plans: [
      {
        name: "Short track",
        flat: "$499",
        unit: "4 weeks",
        note: "AI Product Ops · Docs & DX",
        features: ["Weekly mentor check-ins", "Live labs with a small cohort", "Capstone, plus exam voucher where the track has a cert"],
        cta: "See short tracks",
      },
      {
        name: "Standard track",
        flat: "$799",
        unit: "6 weeks",
        note: "QA → AI Test · Help Desk → Cloud · BI → Analytics",
        featured: true,
        features: ["Everything in Short, plus:", "Mentor mock interview before you apply", "Resume and LinkedIn rebuilt for the new role"],
        cta: "See standard tracks",
      },
      {
        name: "Extended track",
        flat: "From $1,099",
        unit: "8–10 weeks",
        note: "DevOps · Security · Data · AI apps · SOC",
        features: ["Everything in Standard, plus:", "Two capstone reviews by engineers", "Deeper labs for multi-tool stacks"],
        cta: "See extended tracks",
      },
    ],
  },
];

function Price({ p, annual }: { p: Plan; annual: boolean }) {
  if (p.monthly) {
    const v = annual ? p.annual! : p.monthly;
    return (
      <>
        <div className="flex items-baseline gap-1">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={v}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className="lux-num text-[38px] leading-none"
            >
              ${v}
            </motion.span>
          </AnimatePresence>
          <span className="ml-1 text-[13px] opacity-60">/ month</span>
        </div>
        <p className="mt-2 text-[12px] opacity-55">{annual ? `Billed $${p.annual! * 12} yearly · cancel anytime` : "Billed monthly · cancel anytime"}</p>
      </>
    );
  }
  return (
    <>
      <div className="flex items-baseline gap-1">
        <span className="lux-num text-[38px] leading-none">{p.flat}</span>
        {p.unit && <span className="ml-1 text-[13px] opacity-60">{p.unit}</span>}
      </div>
      <p className="mt-2 text-[12px] opacity-55">{p.note ?? "\u00A0"}</p>
    </>
  );
}

export function Pricing() {
  const [g, setG] = useState(1);
  const [annual, setAnnual] = useState(true);
  const goal = goals[g];
  return (
    <section id="pricing" className="relative bg-white section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader align="left" title="Pay only for" accent="what you came for." sub="Pick your goal. Buy only that." />
          <div className="shrink-0 space-y-3 lg:w-[400px]">
            <div className="flex rounded-full bg-pearl p-1 ring-1 ring-slate-900/[0.06]" role="group" aria-label="Billing period">
              {[
                [false, "Monthly"],
                [true, "Annual · save 33%"],
              ].map(([v, l]) => (
                <button
                  key={String(v)}
                  onClick={() => setAnnual(v as boolean)}
                  className={cn("relative flex-1 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors", annual === v ? "text-white" : "text-slate-500")}
                >
                  {annual === v && <motion.span layoutId="bill" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.3, ease }} />}
                  <span className="relative">{l as string}</span>
                </button>
              ))}
            </div>
            <a href="#plan" className="grain group relative flex items-center gap-3 overflow-hidden rounded-2xl bg-midnight px-5 py-3.5 text-white">
              <div className="relative flex-1">
                <p className="text-[14px] font-medium">All-Access · <span className="lux-num text-[15px] text-champagne">${annual ? 18 : 27}</span>/mo</p>
                <p className="text-[11.5px] text-slate-400">Profile + Prep + Apply, 10% off mentors</p>
              </div>
              <span className="relative rounded-full bg-[linear-gradient(180deg,#60a5fa,#2563eb)] px-3.5 py-1.5 text-[12px] font-semibold text-[#ffffff]">Try 14 days free</span>
            </a>
          </div>
        </div>

        <div className="no-scrollbar -mx-5 mt-10 flex gap-8 overflow-x-auto border-b border-slate-900/[0.08] px-5 sm:mx-0 sm:px-0" role="tablist">
          {goals.map((x, i) => (
            <button
              key={x.key}
              role="tab"
              aria-selected={g === i}
              title={x.hint}
              onClick={() => setG(i)}
              className={cn(
                "relative shrink-0 pb-4 text-left text-[14px] transition-colors",
                g === i ? "font-medium text-ink" : "text-slate-400 hover:text-slate-700"
              )}
            >
              <span className="relative">{x.label}</span>
              {g === i && <motion.span layoutId="goal" className="absolute inset-x-0 -bottom-px h-[1.5px] bg-ink" transition={{ duration: 0.4, ease }} />}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={g}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease }}
            className="mt-8 grid gap-5 md:grid-cols-3"
          >
            {goal.plans.map((p) => (
              <div
                key={p.name}
                className={cn("relative flex flex-col overflow-hidden p-6", p.featured ? "grain rounded-[24px] bg-midnight text-white ring-1 ring-champagne/30 shadow-[0_40px_80px_-40px_rgba(6,9,18,0.7)]" : "lux-card text-ink")}
              >
                <div className="flex items-center justify-between">
                  <p className="relative text-[15px] font-medium tracking-[-0.01em]">{p.name}</p>
                  {p.featured && <span className="relative rounded-full px-2.5 py-0.5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-champagne ring-1 ring-champagne/40">Most picked</span>}
                </div>
                <div className="relative mt-4">
                  <Price p={p} annual={annual} />
                </div>
                <ul className={cn("relative mt-5 flex-1 space-y-2.5 border-t pt-5", p.featured ? "border-white/10" : "border-slate-900/[0.06]")}>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2 text-[13px] leading-snug">
                      <Check className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", p.featured ? "text-champagne" : "text-champagne-deep")} strokeWidth={2.2} />
                      <span className={p.featured ? "text-slate-300" : "text-slate-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#plan"
                  className={cn(
                    "relative mt-6 rounded-full py-3 text-center text-[13.5px] font-semibold transition-all",
                    p.featured
                      ? "bg-[linear-gradient(180deg,#60a5fa,#2563eb)] text-[#ffffff] shadow-[0_1px_0_rgba(255,255,255,0.5)_inset] hover:brightness-105"
                      : "border border-slate-900/15 bg-white text-ink hover:border-ink"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-7 flex flex-col gap-2 border-t border-slate-900/[0.06] pt-5 text-[12.5px] text-slate-500 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex items-center gap-1.5">
            <Gift className="h-3.5 w-3.5 text-champagne-deep" strokeWidth={1.6} /> <b className="font-medium text-ink">Always free:</b> 3 scores a month, gap scan, Pivot Plan, 2 AI mocks a month
          </p>
          <p className="flex items-center gap-1.5">
            <Percent className="h-3.5 w-3.5 text-champagne-deep" strokeWidth={1.6} /> Laid off: <b className="font-medium text-ink">30% off</b> · Students: <b className="font-medium text-ink">40% off</b> · Veterans: <b className="font-medium text-ink">30% off</b>
          </p>
        </div>
      </div>
    </section>
  );
}
