import { motion } from "framer-motion";
import { Award, Briefcase, Check, Code2, FileText, FolderGit2, Sparkles, Target } from "lucide-react";
import { cn } from "../utils/cn";
import { ease, Reveal, SectionHeader, useOnce } from "./ui";

const reqs = ["React", "TypeScript", "Performance", "Leadership"];
const topics = ["Component architecture", "Rendering performance", "Mentoring juniors"];

function OpportunityCard() {
  const [ref, go] = useOnce<HTMLDivElement>(0.4);
  return (
    <div
      ref={ref}
      className="group relative h-full overflow-hidden rounded-[28px] bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#6D7CF5] p-7 text-white shadow-[0_30px_70px_-30px_rgba(37,99,235,0.8)] sm:p-9"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 animate-[drift_14s_ease-in-out_infinite] rounded-full bg-white/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-lilac/40 blur-3xl" />
      <h3 className="relative text-[24px] font-semibold leading-tight tracking-[-0.03em] sm:text-[28px]">
        HireJo{" "}
        <span className="rounded-lg bg-white/15 px-2 py-0.5 font-extrabold ring-1 ring-white/25">understands</span> the
        opportunity.
      </h3>
      <p className="relative mt-3 max-w-sm text-[15px] leading-relaxed text-blue-100">
        Paste any job post. HireJo extracts what really matters and predicts what you'll be asked.
      </p>

      <div className="relative mt-8 grid gap-3 sm:grid-cols-[1fr_1fr]">
        {/* JD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={go ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="relative overflow-hidden rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur"
        >
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100">
            <FileText className="h-3 w-3" /> Job description
          </p>
          <div className="mt-3 space-y-2">
            {[90, 70, 84, 60, 76, 50].map((w, i) => (
              <div key={i} className="h-1.5 rounded-full bg-white/20" style={{ width: `${w}%` }} />
            ))}
          </div>
          <motion.div
            className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-white/30 to-transparent"
            animate={go ? { top: ["10%", "90%", "10%"] } : {}}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        {/* analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={go ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="rounded-2xl bg-white p-4 text-ink shadow-xl"
        >
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
            <Sparkles className="h-3 w-3" /> AI analysis
          </p>
          <p className="mt-3 text-[10.5px] font-medium text-slate-400">Requirements</p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {reqs.map((r, i) => (
              <motion.span
                key={r}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={go ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, ease, delay: 0.6 + i * 0.1 }}
                className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[10.5px] font-medium text-brand"
              >
                {r}
              </motion.span>
            ))}
          </div>
          <p className="mt-3 text-[10.5px] font-medium text-slate-400">Likely interview topics</p>
          <ul className="mt-1.5 space-y-1.5">
            {topics.map((t, i) => (
              <motion.li
                key={t}
                initial={{ opacity: 0, x: -8 }}
                animate={go ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, ease, delay: 1.1 + i * 0.12 }}
                className="flex items-center gap-1.5 text-[11.5px] font-medium"
              >
                <Target className="h-3 w-3 text-brand-3" /> {t}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

const you = [
  { icon: FileText, label: "Resume", detail: "resume_2026.pdf" },
  { icon: FolderGit2, label: "Projects", detail: "React migration · Design system" },
  { icon: Code2, label: "Skills", detail: "React, TS, Node, GraphQL" },
  { icon: Briefcase, label: "Experience", detail: "6 years · 3 companies" },
  { icon: Award, label: "Achievements", detail: "−35% latency · Led 4 engineers" },
];

function YouCard() {
  const [ref, go] = useOnce<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className="relative h-full overflow-hidden rounded-[28px] border border-slate-200/70 bg-gradient-to-b from-[#F8FAFF] to-[#EFF4FF] p-7 sm:p-9">
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <h3 className="relative text-[24px] font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[28px]">
        HireJo{" "}
        <span className="rounded-lg bg-blue-50 px-2 py-0.5 font-extrabold text-brand ring-1 ring-blue-100">understands</span>{" "}
        you.
      </h3>
      <p className="relative mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
        Your resume, projects and wins become structured context — so every answer sounds like you.
      </p>
      <div className="relative mt-8 rounded-2xl border border-white bg-white/90 p-2 shadow-[var(--shadow-card)]">
        {you.map((y, i) => (
          <motion.div
            key={y.label}
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={go ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.12 }}
            className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5", i !== you.length - 1 && "border-b border-slate-100")}
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-brand">
              <y.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold text-ink">{y.label}</p>
              <p className="truncate text-[11.5px] text-muted">{y.detail}</p>
            </div>
            <motion.span
              initial={{ scale: 0 }}
              animate={go ? { scale: 1 } : {}}
              transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.7 + i * 0.15 }}
              className="grid h-5 w-5 place-items-center rounded-full bg-ok/10 text-ok"
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </motion.span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function HowItHelps() {
  return (
    <section id="how" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader align="left" title="How HireJo helps you" accent="get ready." />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <OpportunityCard />
          </Reveal>
          <Reveal delay={0.12}>
            <YouCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
