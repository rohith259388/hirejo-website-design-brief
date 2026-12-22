import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";
import { ease, MagneticButton, Reveal, SectionHeader, useOnce } from "./ui";

const skills = [
  { k: "Linux & troubleshooting", have: 85, need: 80, s: "Have it" },
  { k: "Networking basics", have: 70, need: 78, s: "Brush up" },
  { k: "AWS core services", have: 10, need: 80, s: "Gap" },
  { k: "IAM & access control", have: 15, need: 75, s: "Gap" },
  { k: "Monitoring (CloudWatch)", have: 5, need: 65, s: "Gap" },
];
const status: Record<string, string> = {
  "Have it": "bg-brand",
  "Brush up": "bg-blue-300",
  Gap: "bg-slate-300",
};

const roadmap = [
  ["Weeks 1–2", "AWS core + IAM", "3 labs"],
  ["Week 3", "Monitoring & automation", "CloudWatch, scripts"],
  ["Week 4", "Capstone project", "Reviewed by an engineer"],
  ["Week 5", "AWS Cloud Practitioner", "Voucher included"],
  ["Week 6", "Rebrand & apply", "Mentor mock + Smart Apply"],
];

export function GapRoadmap() {
  const [ref, go] = useOnce<HTMLDivElement>(0.3);
  return (
    <section className="relative bg-pearl section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader align="left" title="See exactly what's missing," accent="then close it week by week." />
          <p className="shrink-0 text-[12.5px] text-slate-400">Sample · IT Help Desk → Cloud Support Associate</p>
        </div>

        <Reveal y={30} className="mt-10">
        <div ref={ref} className="lux-card grid overflow-hidden lg:grid-cols-[1.15fr_1fr]">
            <div className="h-full p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <p className="text-[17px] font-semibold tracking-[-0.025em] text-ink">Your skill gap</p>
                <div className="flex items-center gap-5 text-[11.5px] text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1 w-4 rounded-full bg-gradient-to-r from-[#1e40af] to-brand-3" /> You have
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-3 w-px bg-ink" /> Role needs
                  </span>
                </div>
              </div>
              <ul className="mt-7 space-y-4">
                {skills.map((s, i) => (
                  <li key={s.k} className="grid grid-cols-[1fr_1.4fr_auto] items-center gap-4 sm:grid-cols-[170px_1fr_84px]">
                    <span className="text-[13.5px] leading-tight text-slate-700">{s.k}</span>
                    <div className="relative h-1.5 rounded-full bg-slate-900/[0.06]">
                      <motion.div
                        className="h-full origin-left rounded-full bg-gradient-to-r from-[#1e40af] to-brand-3"
                        style={{ width: `${s.have}%` }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: go ? 1 : 0 }}
                        transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.08 }}
                      />
                      <span className="absolute -top-[5px] h-4 w-px bg-ink" style={{ left: `${s.need}%` }} />
                    </div>
                    <span className="flex items-center gap-1.5 justify-self-end text-[12px] text-slate-600">
                      <span className={cn("h-1.5 w-1.5 rounded-full", status[s.s])} />
                      {s.s}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-slate-900/[0.06] pt-6">
                <div className="flex items-baseline justify-between">
                  <p className="text-[14px] font-medium text-ink">Role readiness</p>
                  <p className="text-[13px] text-slate-500">
                    <span className="lux-num text-[18px] text-ink">58%</span> today <span className="mx-1 text-slate-300">→</span>{" "}
                    <span className="lux-num text-[18px] text-gradient">92%</span> after your plan
                  </p>
                </div>
                <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-slate-900/[0.06]">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-champagne/60"
                    initial={{ width: 0 }}
                    animate={{ width: go ? "92%" : 0 }}
                    transition={{ duration: 1.4, ease, delay: 1 }}
                  />
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-ink"
                    initial={{ width: 0 }}
                    animate={{ width: go ? "58%" : 0 }}
                    transition={{ duration: 1.1, ease, delay: 0.6 }}
                  />
                </div>
              </div>
            </div>

            <div className="relative h-full bg-pearl p-7 sm:p-9 lg:border-l lg:border-slate-900/[0.06]">
              <div className="relative flex items-center justify-between">
                <p className="text-[17px] font-semibold tracking-[-0.025em] text-ink">Your 6-week roadmap</p>
                <p className="text-[12px] text-slate-500">6–8 hrs / week</p>
              </div>
              <ol className="relative mt-6 space-y-3.5 pl-8">
                <span className="absolute bottom-2 left-[7px] top-2 w-px bg-slate-900/10" />
                <motion.span
                  className="absolute left-[7px] top-2 w-px origin-top bg-gradient-to-b from-brand to-brand/20"
                  style={{ bottom: 8 }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: go ? 1 : 0 }}
                  transition={{ duration: 1.8, ease, delay: 0.4 }}
                />
                {roadmap.map(([w, t, d], i) => (
                  <motion.li
                    key={w}
                    initial={{ opacity: 0, x: 10 }}
                    animate={go ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, ease, delay: 0.4 + i * 0.25 }}
                    className="relative"
                  >
                    <span className="absolute -left-8 top-1.5 h-3.5 w-3.5 rounded-full border-[1.5px] border-brand bg-white" />
                    <p className="text-[11.5px] font-semibold text-brand">{w}</p>
                    <p className="flex items-baseline justify-between gap-3 text-[14.5px] font-medium text-ink">
                      {t} <span className="text-[12px] font-normal text-slate-500">{d}</span>
                    </p>
                  </motion.li>
                ))}
              </ol>
              <MagneticButton href="#plan" variant="ink" className="relative mt-7">
                Get my own gap analysis <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
