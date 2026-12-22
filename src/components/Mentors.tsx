import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarCheck2, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import { ease, Reveal, SectionHeader } from "./ui";

const skills = ["All", "AWS", "Kubernetes", "System design", "Security", "Data", "AI apps"];
const mentors = [
  { n: "Danielle Brooks", i: "DB", r: "Senior Tech Recruiter · Seattle, WA", f: "Resume teardowns · hires for cloud teams", p: 79, slots: ["Mon 6:30 PM", "Wed 8:00 PM"], s: ["AWS"] },
  { n: "Marcus Reed", i: "MR", r: "Engineering Manager · Austin, TX", f: "Career pivots into DevOps & SRE", p: 99, slots: ["Tue 12:00 PM", "Thu 6:00 PM"], s: ["Kubernetes", "System design"] },
  { n: "Kevin Nguyen", i: "KN", r: "Staff Cloud Engineer · Denver, CO", f: "Mock system design & AWS architecture", p: 149, slots: ["Tue 7:00 PM", "Sat 10:00 AM"], s: ["AWS", "System design"] },
  { n: "Aisha Okafor", i: "AO", r: "Security Engineer · Atlanta, GA", f: "SOC interviews & Security+ study plans", p: 89, slots: ["Wed 7:30 PM", "Sun 4:00 PM"], s: ["Security"] },
  { n: "Diego Alvarez", i: "DA", r: "Senior Data Engineer · Chicago, IL", f: "Pipelines, dbt and data interview loops", p: 109, slots: ["Mon 8:00 PM", "Fri 12:30 PM"], s: ["Data"] },
  { n: "Hannah Lee", i: "HL", r: "ML Engineer · San Jose, CA", f: "Shipping LLM features, evals & RAG", p: 129, slots: ["Thu 7:00 PM", "Sat 11:00 AM"], s: ["AI apps", "System design"] },
];
export function Mentors() {
  const [f, setF] = useState("All");
  const [booked, setBooked] = useState<{ n: string; slot: string } | null>(null);
  const list = mentors.filter((m) => f === "All" || m.s.includes(f)).slice(0, 3);

  return (
    <section id="mentors" className="relative bg-white section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader align="left" title="AI gets you ready." accent="People get you hired." sub="Verified engineers and recruiters, booked by the session." />
          <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:justify-end">
            {skills.map((x) => (
              <button
                key={x}
                onClick={() => setF(x)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors",
                  f === x ? "bg-ink text-white" : "text-slate-600 ring-1 ring-slate-900/10 hover:ring-slate-900/25"
                )}
              >
                {x}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((m) => (
              <motion.article
                layout
                key={m.n}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease }}
                className="lux-card group flex flex-col p-6 transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(37,99,235,0.35)]"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 text-[16px] font-bold tracking-[-0.02em] text-brand">{m.i}</span>
                  <p className="text-right">
                    <span className="text-[22px] font-bold tracking-[-0.04em] text-ink">${m.p}</span>
                    <span className="block text-[11px] text-slate-400">per session</span>
                  </p>
                </div>
                <p className="mt-5 flex items-center gap-1.5 text-[16px] font-semibold tracking-[-0.02em] text-ink">
                  {m.n} <BadgeCheck className="h-4 w-4 text-brand" strokeWidth={1.8} aria-label="Verified" />
                </p>
                <p className="text-[13px] text-slate-500">{m.r}</p>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-slate-600">{m.f}</p>
                <div className="mt-5 flex gap-1.5 border-t border-slate-900/[0.06] pt-4">
                  {m.slots.map((slot) => {
                    const on = booked?.slot === slot && booked.n === m.n.split(" ")[0];
                    return (
                      <button
                        key={slot}
                        onClick={() => setBooked({ n: m.n.split(" ")[0], slot })}
                        className={cn("flex-1 rounded-full py-1.5 text-[11.5px] font-medium ring-1 transition-colors", on ? "bg-brand text-white ring-brand" : "text-ink ring-slate-900/15 hover:ring-brand hover:text-brand")}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-6 flex min-h-[44px] flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <AnimatePresence mode="wait">
            {booked ? (
              <motion.p key="b" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-[13.5px] text-ink">
                <CalendarCheck2 className="h-4 w-4 text-brand" /> Booked with {booked.n}, {booked.slot} ET. Invite sent.
              </motion.p>
            ) : (
              <motion.p key="n" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[13px] text-slate-500">
                Work history verified · Full refund if a mentor no-shows · Sample profiles
              </motion.p>
            )}
          </AnimatePresence>
          <a href="#" className="group inline-flex items-center gap-1 text-[13.5px] font-medium text-ink">
            Become a mentor, keep 85% <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

const principles = [
  ["No fake guarantees", "We promise skills and practice, not jobs."],
  ["You approve everything", "Nothing is sent without your OK."],
  ["No invented experience", "Only what you can defend."],
  ["Your data stays yours", "Never sold. Deleted on request."],
];

export function Principles() {
  return (
    <section className="relative border-y border-slate-900/[0.06] bg-pearl">
      <div className="container-x grid gap-8 py-12 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
        <p className="text-[22px] font-extrabold tracking-[-0.035em] text-ink">
          Straight talk.
          <span className="block text-gradient">No hype.</span>
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06} y={10} blur={false} className="flex gap-3">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.4} />
              <div>
                <p className="text-[14.5px] font-semibold tracking-[-0.015em] text-ink">{t}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-slate-500">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
