import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Plus, Sparkles } from "lucide-react";

const XIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />
  </svg>
);
const LinkedinIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.76v5.69h-4v-5.04c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.95 1.3-1.95 2.66v5.13h-4v-11Z" />
  </svg>
);
const GithubIcon = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
);
import { useState } from "react";
import { cn } from "../utils/cn";
import { ease, Logo, MagneticButton, Reveal, SplitText } from "./ui";

const faqs = [
  ["What is HireJo?", "HireJo is an AI career and interview intelligence platform. It understands the job you want, your experience and the company — then turns that context into personalized preparation, practice and real-time support."],
  ["How does HireJo prepare me for interviews?", "Paste a job post and HireJo builds an interview plan: likely questions, what each question is testing, answer structures grounded in your own projects, mock interviews with scoring, and a report after every session."],
  ["Can HireJo analyze my resume?", "Yes. HireJo compares your resume line-by-line against a specific role, shows your match score, missing skills and keywords, and rewrites weak bullets into measurable impact statements."],
  ["Does HireJo support technical interviews?", "Absolutely. Frontend, backend, system design, Gen AI, data and cybersecurity are all supported — including deep-dive follow-ups and structured feedback on technical depth."],
  ["What is HireJo Buddy?", "Buddy lets you invite a friend, mentor or peer into your prep. They can review your answers, play the interviewer and leave feedback alongside HireJo's AI analysis."],
  ["How does the live interview copilot work?", "During an interview, HireJo transcribes the conversation in real time and surfaces short, contextual cues — like which of your projects to mention and which result to emphasize. You stay in control of what you say."],
  ["Can I use HireJo for different jobs?", "Yes. Every opportunity gets its own analysis, plan and readiness score, while your Career Memory carries your experience and strongest answers across all of them."],
  ["Is HireJo free?", "HireJo is free to start — no credit card required. Advanced features like unlimited mock interviews and the live copilot are available on paid plans."],
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <h2 className="text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[44px]">
            <SplitText text="Frequently asked" /> <SplitText text="questions" delay={0.1} className="font-extrabold text-gradient" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-xs text-[15px] text-muted">
              Can't find what you need?{" "}
              <a href="#" className="font-medium text-brand underline-offset-4 hover:underline">
                Talk to us
              </a>
              .
            </p>
          </Reveal>
        </div>
        <Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {faqs.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <li key={q}>
                  <button onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-center justify-between gap-6 py-5 text-left" aria-expanded={isOpen}>
                    <span className={cn("text-[16px] font-medium tracking-[-0.01em] transition-colors duration-200", isOpen ? "text-brand" : "text-ink group-hover:text-brand")}>{q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease }}
                      className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-colors", isOpen ? "border-blue-200 bg-blue-50 text-brand" : "border-line text-slate-500")}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 pr-10 text-[15px] leading-relaxed text-muted">{a}</p>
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
  return (
    <section id="start" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#FFFFFF_0%,#EAF2FF_40%,#E4E9FE_75%,#EFEAFE_100%)]" />
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 animate-[drift_20s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgba(96,165,250,0.4),transparent)] blur-2xl" />
      <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      {/* floating UI */}
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
        <div className="absolute left-[7%] top-[22%] animate-[float_9s_ease-in-out_infinite] rounded-2xl border border-white bg-white/80 p-3.5 shadow-[var(--shadow-float)] backdrop-blur">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Readiness</p>
          <p className="mt-0.5 font-display text-[26px] font-semibold tracking-[-0.04em] text-brand">87%</p>
        </div>
        <div className="absolute bottom-[18%] left-[12%] rotate-[-4deg] animate-[float_11s_ease-in-out_infinite] rounded-2xl border border-white bg-white/80 px-3.5 py-3 shadow-[var(--shadow-float)] backdrop-blur" style={{ animationDelay: "1s" }}>
          <p className="flex items-center gap-1.5 text-[12px] font-semibold">
            <Check className="h-3.5 w-3.5 text-ok" /> Interview plan ready
          </p>
        </div>
        <div className="absolute right-[8%] top-[18%] rotate-[5deg] animate-[float_10s_ease-in-out_infinite] rounded-2xl border border-white bg-white/80 p-3.5 shadow-[var(--shadow-float)] backdrop-blur" style={{ animationDelay: "2s" }}>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-brand">
            <Sparkles className="h-3 w-3" /> Copilot
          </p>
          <p className="mt-1 max-w-[170px] text-[12px] text-slate-600">Mention the 35% performance win.</p>
        </div>
        <div className="absolute bottom-[22%] right-[10%] grid h-16 w-16 rotate-[-8deg] animate-[float_8s_ease-in-out_infinite] place-items-center rounded-2xl border border-white bg-gradient-to-br from-white to-blue-50 shadow-[var(--shadow-float)]" style={{ animationDelay: "0.5s" }}>
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
            <path d="M19.5 8.5v9.25a5 5 0 0 1-9.6 1.95" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="12" cy="11" r="2.1" fill="#60A5FA" />
          </svg>
        </div>
      </div>

      <div className="container-x relative py-28 text-center sm:py-40">
        <h2 className="mx-auto max-w-3xl text-[38px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl md:text-[68px]">
          <SplitText text="Your next interview" />
          <br />
          <SplitText text="starts before the interview." delay={0.15} className="font-extrabold tracking-[-0.03em] text-gradient" />
        </h2>
        <Reveal delay={0.3}>
          <div className="mx-auto mt-7 flex max-w-md flex-col items-center justify-center gap-1 text-[17px] text-slate-600 sm:flex-row sm:gap-4">
            <span>Know the role.</span>
            <span className="hidden h-1 w-1 rounded-full bg-brand-3 sm:block" />
            <span>Know the questions.</span>
            <span className="hidden h-1 w-1 rounded-full bg-brand-3 sm:block" />
            <span>Know your answers.</span>
          </div>
        </Reveal>
        <Reveal delay={0.4} className="mt-10 flex flex-col items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 -z-10 animate-pulse-soft rounded-full bg-brand-3/40 blur-xl" />
            <MagneticButton href="#" className="px-8 py-4 text-[15px]" strength={0.4}>
              Start preparing free <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </div>
          <p className="text-[12.5px] text-slate-500">Free to start · No credit card required</p>
        </Reveal>
      </div>
    </section>
  );
}

const cols = [
  { h: "Product", l: ["AI Resume", "Interview Prep", "Live Copilot", "Buddy", "Interview Intelligence"] },
  { h: "Resources", l: ["Interview Questions", "Career Guides", "Company Insights"] },
  { h: "Company", l: ["About", "Contact"] },
  { h: "Legal", l: ["Privacy", "Terms"] },
];

export function Footer() {
  return (
    <footer className="relative bg-white">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-3 to-transparent" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">AI career and interview intelligence. Prepare smarter, get hired faster.</p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[12px] text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" /> All systems operational
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {cols.map((c) => (
            <div key={c.h}>
              <p className="text-[13px] font-semibold text-ink">{c.h}</p>
              <ul className="mt-4 space-y-2.5">
                {c.l.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[13.5px] text-muted transition-colors duration-200 hover:text-brand">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x flex flex-col items-center justify-between gap-4 border-t border-line py-6 text-[12.5px] text-slate-500 sm:flex-row">
        <p>© 2026 HireJo, Inc. All rights reserved.</p>
        <div className="flex gap-2">
          {[XIcon, LinkedinIcon, GithubIcon].map((I, i) => (
            <a key={i} href="#" className="grid h-8 w-8 place-items-center rounded-full text-slate-500 transition-colors hover:bg-blue-50 hover:text-brand" aria-label="Social link">
              <I className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
