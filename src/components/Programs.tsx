import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import { ease, SectionHeader, useOnce } from "./ui";

type Program = { from: string; to: string; skills: string; weeks: number; price: string; cert: string; tags: string[] };

const programs: Program[] = [
  { from: "Manual QA Tester", to: "AI Test Automation Engineer", skills: "Python, Playwright, CI/CD, testing LLM features", weeks: 6, price: "$799", cert: "ISTQB CT-AI", tags: ["AI"] },
  { from: "IT Help Desk / L1 Support", to: "Cloud Support Associate", skills: "AWS core services, Linux, IAM, scripting, ticket-to-automation", weeks: 6, price: "$799", cert: "AWS Cloud Practitioner", tags: ["Cloud"] },
  { from: "Systems Administrator", to: "DevOps / Platform Engineer", skills: "Terraform, Docker, Kubernetes, GitHub Actions, observability", weeks: 8, price: "$1,099", cert: "HashiCorp Terraform Associate", tags: ["Cloud"] },
  { from: "BI / Report Developer", to: "Analytics Engineer", skills: "SQL, dbt, Snowflake, data modeling, semantic layers", weeks: 6, price: "$799", cert: "dbt Analytics Engineering", tags: ["Data"] },
  { from: "Junior Web Developer", to: "AI Application Engineer", skills: "LLM APIs, RAG, agents, evals, shipping AI features", weeks: 8, price: "$1,099", cert: "Microsoft AI-103", tags: ["AI"] },
  { from: "Network Administrator", to: "Cloud Security Analyst", skills: "Zero trust, cloud IAM, SIEM, incident response", weeks: 8, price: "$1,099", cert: "CompTIA Security+", tags: ["Security", "Cloud"] },
  { from: "Database Administrator", to: "Cloud Data Engineer", skills: "Spark, Databricks, pipelines, lakehouse design", weeks: 8, price: "$1,099", cert: "Databricks DE Associate", tags: ["Data", "Cloud"] },
  { from: "Project Coordinator / Scrum Master", to: "AI Product Ops / TPM", skills: "AI product lifecycle, metrics, vendor evals, roadmaps", weeks: 4, price: "$499", cert: "Scrum.org PSPO I", tags: ["AI", "Product"] },
  { from: "Technical Writer", to: "Docs & Developer Experience Engineer", skills: "Docs-as-code, API references, AI docs tooling", weeks: 4, price: "$499", cert: "Portfolio capstone", tags: ["Product"] },
  { from: "Legacy / Mainframe Developer", to: "Cloud Migration Engineer", skills: "AWS architecture, refactoring, containers, cost control", weeks: 8, price: "$1,099", cert: "AWS Solutions Architect – Associate", tags: ["Cloud"] },
  { from: "CS / IT Student or New Grad", to: "Junior AI & Data Engineer", skills: "Python, SQL, ML basics, cloud, 2 portfolio projects", weeks: 10, price: "$1,299", cert: "AWS AI Practitioner", tags: ["AI", "Data"] },
  { from: "Non-tech Career Switcher", to: "SOC Analyst (Tier 1)", skills: "Networking, SIEM, threat triage, playbooks", weeks: 10, price: "$1,299", cert: "CompTIA Security+", tags: ["Security"] },
];
const filters = ["All", "AI", "Cloud", "Data", "Security", "Product"];

const weeks = [
  ["W1", "Kickoff"],
  ["W2", "Lab review"],
  ["W3", "1:1 unblock"],
  ["W4", "Capstone"],
  ["W5", "Mock"],
];

/* Completion strip, merged into Programs (dark) */
function FinishStrip() {
  const [ref, go] = useOnce<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className="bento-blue mt-12 grid items-center gap-10 px-7 py-9 sm:px-10 lg:grid-cols-[auto_1fr] lg:gap-16">
      <div className="text-center lg:text-left">
        <p className="text-[26px] font-medium leading-tight tracking-[-0.04em] text-white sm:text-[30px]">
          Most people never finish.
          <span className="block text-blue-100/70">You will.</span>
        </p>
        <p className="mt-3 text-[14px] text-blue-100">
          Only <span className="font-semibold text-white">1 in 8</span> finish a self-paced course.{" "}
          <a href="https://doi.org/10.19173/irrodl.v16i3.2112" target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 text-blue-100/80 underline underline-offset-4 hover:text-white">
            Source <ArrowUpRight className="h-3 w-3" />
          </a>
        </p>
      </div>
      <div>
        <div className="relative grid grid-cols-6 gap-1">
          <div className="absolute left-[8%] right-[8%] top-[17px] h-px bg-white/25" />
          <motion.div
            className="absolute left-[8%] right-[8%] top-[17px] h-px origin-left bg-white"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: go ? 1 : 0 }}
            transition={{ duration: 2, ease, delay: 0.3 }}
          />
          {[...weeks, ["Hired", "Smart Apply"]].map(([w, d], i) => (
            <motion.div
              key={w}
              initial={{ opacity: 0, y: 8 }}
              animate={go ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, ease, delay: 0.3 + i * 0.28 }}
              className="relative flex flex-col items-center text-center"
            >
              <span
                className={cn(
                  "grid h-[35px] place-items-center rounded-full text-[11px] font-semibold",
                  i === 5 ? "w-auto bg-white px-3 text-brand shadow-[0_10px_24px_-10px_rgba(15,23,42,0.5)]" : "w-[35px] bg-[#3f78ee] text-white ring-1 ring-white/40"
                )}
              >
                {w}
              </span>
              <p className="mt-2.5 text-[11px] leading-tight text-blue-100">{d}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 text-center text-[12.5px] text-blue-50 lg:text-left">A mentor every week · A cohort that keeps pace · Fall behind? We re-plan, free.</p>
      </div>
    </div>
  );
}

export function Programs() {
  const [f, setF] = useState("All");
  const [all, setAll] = useState(false);
  const filtered = programs.filter((p) => f === "All" || p.tags.includes(f));
  const list = f === "All" && !all ? filtered.slice(0, 8) : filtered;
  return (
    <section id="programs" className="relative bg-white section-y">
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            align="left"
            title="From the role that's shrinking"
            accent="to the role that's hiring."
            sub="4–10 weeks, a weekly mentor and an exam voucher."
          />
          <div className="no-scrollbar -mx-5 flex shrink-0 gap-1.5 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="tablist" aria-label="Filter programs">
            {filters.map((x) => (
              <button
                key={x}
                role="tab"
                aria-selected={f === x}
                onClick={() => setF(x)}
                className={cn(
                  "relative shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors",
                  f === x ? "text-white" : "text-slate-500 ring-1 ring-slate-900/10 hover:text-ink hover:ring-slate-900/25"
                )}
              >
                {f === x && <motion.span layoutId="prog-pill" className="absolute inset-0 rounded-full bg-brand" transition={{ duration: 0.35, ease }} />}
                <span className="relative">
                  {x}
                  <span className={cn("ml-1.5 text-[11px]", f === x ? "text-blue-100" : "text-slate-400")}>
                    {x === "All" ? programs.length : programs.filter((p) => p.tags.includes(x)).length}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article
                layout
                key={p.to}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease }}
                title={p.skills}
                className="lux-card group flex cursor-default flex-col !rounded-[22px] px-5 py-4 transition-colors duration-500 hover:bg-[#eef1f6]"
              >
                <p className="truncate text-[12px] text-slate-400">
                  <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">from</span> {p.from}
                </p>
                <h3 className="mt-2 flex-1 text-[16px] font-medium leading-snug tracking-[-0.02em] text-ink">{p.to}</h3>
                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-900/[0.06] pt-3 text-[11.5px]">
                  <span className="shrink-0 text-slate-500">
                    {p.weeks} wks · <span className="font-semibold text-ink">{p.price}</span>
                  </span>
                  <span className="flex min-w-0 items-center gap-1 text-slate-400 transition-colors group-hover:text-brand">
                    <Award className="h-3 w-3 shrink-0" strokeWidth={1.6} /> <span className="truncate">{p.cert}</span>
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {f === "All" && (
          <div className="mt-5 text-center">
            <button onClick={() => setAll((a) => !a)} className="text-[13px] font-medium text-slate-500 underline-offset-4 hover:text-ink hover:underline">
              {all ? "Show fewer" : `Show all ${programs.length} programs`}
            </button>
          </div>
        )}

        <FinishStrip />
      </div>
    </section>
  );
}
