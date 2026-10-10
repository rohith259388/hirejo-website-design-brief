import { motion } from "framer-motion";
import { Award, Briefcase, Code2, FolderGit2, History, MessageSquareQuote, TrendingUp } from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import { ease, Reveal, SectionHeader, useOnce } from "./ui";

const items = [
  { t: "Projects", c: "12", d: "React migration, Design system", i: FolderGit2 },
  { t: "Skills", c: "24", d: "React · TS · GraphQL", i: Code2 },
  { t: "Experience", c: "6 yrs", d: "Northwind, Globex, Initech", i: Briefcase },
  { t: "Achievements", c: "9", d: "−35% latency, team lead", i: Award },
  { t: "Previous Interviews", c: "7", d: "Last: Acme · Round 2", i: History },
  { t: "Strong Answers", c: "15", d: "Conflict, ownership, scale", i: MessageSquareQuote },
  { t: "Improvement Areas", c: "3", d: "Structure, brevity, metrics", i: TrendingUp },
];
const CX = 500;
const CY = 270;
const pos = items.map((_, i) => {
  const a = ((-90 + (i * 360) / items.length) * Math.PI) / 180;
  return { x: CX + Math.cos(a) * 390, y: CY + Math.sin(a) * 215 };
});

export function CareerMemory() {
  const [ref, go] = useOnce<HTMLDivElement>(0.3);
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Career Memory"
          title="HireJo gets to know"
          accent="your career."
          sub="Every resume, project, answer and interview becomes part of a living profile — so preparation gets sharper over time."
        />

        <div ref={ref} className="relative mx-auto mt-12 hidden aspect-[1000/560] max-w-[1080px] lg:block">
          <div className="bg-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse,black_30%,transparent_70%)]" />
          <div className="absolute left-1/2 top-1/2 h-[70%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(191,219,254,0.7),transparent)]" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 560" fill="none" aria-hidden>
            <defs>
              <radialGradient id="mem-line">
                <stop stopColor="#2563EB" />
                <stop offset="1" stopColor="#A78BFA" />
              </radialGradient>
            </defs>
            {/* ring connections between neighbours */}
            {pos.map((p, i) => {
              const q = pos[(i + 1) % pos.length];
              return (
                <motion.line
                  key={`r${i}`}
                  x1={p.x}
                  y1={p.y}
                  x2={q.x}
                  y2={q.y}
                  stroke="#DBEAFE"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                  initial={{ pathLength: 0 }}
                  animate={go ? { pathLength: 1 } : {}}
                  transition={{ duration: 1.2, delay: 1.2 + i * 0.08 }}
                />
              );
            })}
            {pos.map((p, i) => {
              const d = `M${CX} ${CY} Q ${(CX + p.x) / 2 + (i % 2 ? 40 : -40)} ${(CY + p.y) / 2} ${p.x} ${p.y}`;
              return (
                <g key={i}>
                  <motion.path
                    d={d}
                    stroke={hover === i ? "#2563EB" : "#93C5FD"}
                    strokeWidth={hover === i ? 2 : 1.2}
                    initial={{ pathLength: 0 }}
                    animate={go ? { pathLength: 1 } : {}}
                    transition={{ duration: 1.2, ease, delay: 0.4 + i * 0.1 }}
                    style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
                  />
                  {go && (
                    <circle r="3" fill="#3B82F6">
                      <animateMotion dur={`${3 + (i % 3)}s`} begin={`${1.5 + i * 0.3}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* center */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={go ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, ease }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(CX / 1000) * 100}%`, top: `${(CY / 560) * 100}%` }}
          >
            <div className="relative">
              <span className="absolute inset-[-18px] animate-ping rounded-full bg-brand-3/15" style={{ animationDuration: "3s" }} />
              <div className="relative flex flex-col items-center rounded-3xl border border-white bg-white px-6 py-5 shadow-[var(--shadow-float)]">
                <span className="h-14 w-14 rounded-full bg-gradient-to-br from-brand-3 via-brand to-violet p-[3px]">
                  <span className="grid h-full w-full place-items-center rounded-full bg-white text-[16px] font-semibold text-brand">JL</span>
                </span>
                <p className="mt-2 text-[14px] font-semibold">Jordan Lee</p>
                <p className="text-[11px] text-muted">Career profile · 94% complete</p>
              </div>
            </div>
          </motion.div>

          {items.map((it, i) => (
            <motion.div
              key={it.t}
              initial={{ opacity: 0, scale: 0.85, filter: "blur(6px)" }}
              animate={go ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.7, ease, delay: 0.8 + i * 0.1 }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(pos[i].x / 1000) * 100}%`, top: `${(pos[i].y / 560) * 100}%` }}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <div
                className={cn(
                  "flex w-[210px] animate-[float_10s_ease-in-out_infinite] cursor-default items-center gap-3 rounded-2xl border bg-white/95 p-3 shadow-[var(--shadow-soft)] backdrop-blur transition-all duration-300",
                  hover === i ? "border-blue-200 shadow-[var(--shadow-glow)]" : "border-slate-200/70"
                )}
                style={{ animationDelay: `${i * 0.7}s` }}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-brand">
                  <it.i className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="flex items-baseline gap-1.5 text-[12.5px] font-semibold">
                    {it.t} <span className="text-[11px] font-medium text-brand">{it.c}</span>
                  </p>
                  <p className="truncate text-[11px] text-muted">{it.d}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* compact layout for mobile / tablet */}
        <div className="mt-12 lg:hidden">
          <Reveal className="mx-auto flex w-fit flex-col items-center rounded-3xl border border-white bg-white px-6 py-5 shadow-[var(--shadow-float)]">
            <span className="h-14 w-14 rounded-full bg-gradient-to-br from-brand-3 via-brand to-violet p-[3px]">
              <span className="grid h-full w-full place-items-center rounded-full bg-white text-[16px] font-semibold text-brand">JL</span>
            </span>
            <p className="mt-2 text-[14px] font-semibold">Jordan Lee</p>
            <p className="text-[11px] text-muted">Career profile · 94% complete</p>
          </Reveal>
          <div className="mx-auto h-8 w-px bg-gradient-to-b from-brand-3 to-transparent" />
          <div className="grid gap-2.5 sm:grid-cols-2">
            {items.map((it, i) => (
              <Reveal key={it.t} delay={i * 0.05} y={16} className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white p-3 shadow-[var(--shadow-soft)]">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-brand">
                  <it.i className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold">
                    {it.t} <span className="text-[11px] text-brand">{it.c}</span>
                  </p>
                  <p className="text-[11.5px] text-muted">{it.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
