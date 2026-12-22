import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { ease, Reveal, SectionHeader, useOnce, Waveform } from "./ui";

const questions = [
  ["Behavioral", "All roles", "Tell me about a time you resolved a production incident under pressure. What did you change afterwards?"],
  ["Technical", "Cloud Support", "An EC2 instance is unreachable over SSH. Walk me through how you troubleshoot it."],
  ["System design", "DevOps", "Design a CI/CD pipeline that deploys to Kubernetes with zero downtime and automatic rollback."],
  ["Technical", "Analytics Eng.", "Write a query that finds each customer's first and most recent order in one pass."],
  ["Technical", "SOC Analyst", "Your SIEM flags 40 failed logins followed by a success from a new country. What do you do first?"],
  ["Technical", "AI App Eng.", "How do you choose chunk size and overlap when building retrieval over long documents?"],
  ["Hiring manager", "Career switcher", "You don't have a CS degree. Why should we bet on you for this role?"],
  ["Technical", "QA Automation", "How would you test a feature whose output comes from an LLM and changes every run?"],
  ["Recruiter screen", "All roles", "What salary range are you targeting, and why?"],
  ["Behavioral", "Laid off", "Walk me through why you left your last role."],
  ["System design", "Cloud Data Eng.", "Design a pipeline that lands clickstream events in a lakehouse within five minutes."],
] as const;
const qFilters = ["All", "Behavioral", "Technical", "System design"];
const tagTone: Record<string, string> = {
  Behavioral: "bg-blue-300",
  Technical: "bg-brand-2",
  "System design": "bg-white",
  "Hiring manager": "bg-blue-200",
  "Recruiter screen": "bg-slate-400",
};

function Library() {
  const [f, setF] = useState("All");
  const list = questions.filter((q) => f === "All" || q[0] === f);
  const loop = list.length > 3;
  return (
    <div className="grain relative flex h-full flex-col overflow-hidden rounded-[24px] bg-midnight p-6 text-white">
      <div className="flex items-center justify-between">
        <p className="text-[17px] font-semibold tracking-[-0.025em]">Question library</p>
        <p className="lux-num text-[22px] leading-none text-champagne">10,000+</p>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {qFilters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            className={cn("rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors", f === x ? "bg-white text-midnight" : "text-slate-400 ring-1 ring-white/10 hover:text-white")}
          >
            {x}
          </button>
        ))}
      </div>
      <div className="relative mt-3 h-[236px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_85%,transparent)]">
        <div key={f} className={cn("space-y-2.5", loop && "animate-[marquee-y_40s_linear_infinite] hover:[animation-play-state:paused]")}>
          {(loop ? [...list, ...list] : list).map(([type, role, q], i) => (
            <div key={i} className="lux-inset-dark p-4">
              <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-slate-400">
                <span className={cn("h-1.5 w-1.5 rounded-full", tagTone[type])} />
                {type} <span className="text-slate-600">·</span> <span className="normal-case tracking-normal text-slate-500">{role}</span>
              </div>
              <p className="mt-2 text-[13.5px] leading-snug text-slate-200">{q}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="relative mt-3 text-[12px] text-slate-500">Each with a model answer and common mistakes.</p>
    </div>
  );
}

const interviewers = [
  { k: "Friendly recruiter", name: "Maya", role: "Recruiter, phone screen", q: "Walk me through your background and why Cloud Support is the right next step." },
  { k: "Skeptical senior engineer", name: "Alex", role: "Senior engineer, technical round", q: "Your resume says you cut ticket volume by 30%. Walk me through exactly how, and what you personally built." },
  { k: "Hiring manager", name: "Priya", role: "Engineering manager, final round", q: "Tell me about a time you disagreed with your manager about priorities. What happened?" },
  { k: "Panel of 3", name: "Panel", role: "Manager, senior engineer, peer", q: "We'll each ask one question. First: how would you explain IAM roles to a new teammate?" },
];

function Mock() {
  const [iv, setIv] = useState(1);
  const [secs, setSecs] = useState(84);
  const [ref, go] = useOnce<HTMLDivElement>(0.4);
  useEffect(() => {
    if (!go) return;
    const t = setInterval(() => setSecs((s) => (s >= 179 ? 60 : s + 1)), 1000);
    return () => clearInterval(t);
  }, [go]);
  const cur = interviewers[iv];

  return (
    <div ref={ref} className="lux-card h-full p-6">
      <div className="flex items-center justify-between">
        <p className="text-[17px] font-semibold tracking-[-0.025em] text-ink">Role-play mock interview</p>
        <a href="#plan" className="group flex items-center gap-1 text-[13px] font-medium text-ink">
          Start free <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
        {interviewers.map((x, i) => (
          <button
            key={x.k}
            onClick={() => setIv(i)}
            className={cn("rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors", iv === i ? "bg-ink text-white" : "bg-white text-slate-600 ring-1 ring-slate-900/10 hover:ring-slate-900/25")}
          >
            {x.k}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl bg-pearl p-4 ring-1 ring-slate-900/[0.05]">
        <AnimatePresence mode="wait">
          <motion.div
            key={iv}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease }}
            className="flex gap-3"
          >
            <span className="lux-num grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-[10.5px] text-champagne">AI</span>
            <div className="rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 ring-1 ring-slate-900/[0.05]">
              <p className="text-[11px] text-slate-500">
                {cur.name} · {cur.role}
              </p>
              <p className="mt-0.5 text-[13.5px] leading-snug text-ink">{cur.q}</p>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-3 flex justify-end">
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 ring-1 ring-slate-900/[0.06]">
            <Waveform bars={10} active={go} className="h-5" color="bg-champagne-deep" />
            <span className="text-[12px] font-medium text-slate-600">
              You're answering… {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
            </span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-900/[0.06] pt-3 sm:grid-cols-4">
          {[
            ["Structure (STAR)", "8/10", "text-ink"],
            ["Technical depth", "7/10", "text-ink"],
            ["Clarity", "9/10", "text-ink"],
            ["Filler words", '6 "um"s', "text-champagne-deep"],
          ].map(([k, v, c]) => (
            <div key={k}>
              <p className="text-[11px] text-slate-500">{k}</p>
              <p className={cn("lux-num text-[17px] leading-tight", c)}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2.5 border-l-[1.5px] border-champagne bg-champagne-soft/50 py-2.5 pl-3 pr-3 text-[12.5px] text-slate-700">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-champagne-deep" strokeWidth={1.6} />
          <p>
            <span className="font-semibold text-ink">Coach:</span> strong result, but you said "we" 9 times. Say what <em>you</em> did, then close with the metric.
          </p>
        </div>

      </div>
    </div>
  );
}

function Readiness() {
  const [ref, go] = useOnce<HTMLDivElement>(0.5);
  return (
    <div ref={ref} className="lux-card px-6 py-5">
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
        <p className="text-[15px] font-semibold tracking-[-0.025em] text-ink">Readiness Score</p>
        <p className="text-[12px] text-slate-500">Sample: 58 → 84 in 3 weeks</p>
      </div>
      <div className="relative mt-8">
        <div className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
          <span className="w-[60%] bg-slate-200" />
          <span className="w-[20%] bg-champagne/70" />
          <span className="w-[20%] bg-gradient-to-r from-[#1e40af] to-brand-3" />
        </div>
        <motion.div
          className="absolute -top-8 -translate-x-1/2"
          initial={{ left: "58%" }}
          animate={go ? { left: "84%" } : {}}
          transition={{ duration: 2.2, ease, delay: 0.5 }}
        >
          <span className="block rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-white">You</span>
          <span className="mx-auto mt-0.5 block h-2 w-2 rotate-45 bg-ink" style={{ marginTop: -4 }} />
        </motion.div>
      </div>
      <div className="mt-3 grid grid-cols-[60fr_20fr_20fr] text-[12px]">
        <div>
          <p className="text-slate-500">0–59 · Build</p>
          
        </div>
        <div>
          <p className="text-champagne-deep">60–79 · Sharpen</p>
          
        </div>
        <div>
          <p className="font-medium text-ink">80+ · Ready</p>
          
        </div>
      </div>
    </div>
  );
}

export function InterviewPrep() {
  return (
    <section id="interview" className="relative bg-pearl section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            align="left"
            title="Walk into interviews"
            accent="ready, not hopeful."
            sub="Practice with an AI interviewer until your Readiness Score hits 80."
          />
          <Reveal y={16} className="w-full lg:max-w-[480px]">
            <Readiness />
          </Reveal>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal y={30}>
            <Library />
          </Reveal>
          <Reveal y={30} delay={0.1}>
            <Mock />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
