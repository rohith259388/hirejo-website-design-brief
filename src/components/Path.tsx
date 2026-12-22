import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, BellRing, Check, GraduationCap, Mic, Send, Target, Trophy, UserRound } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { Bar, ease, MagneticButton, Ring, SectionHeader } from "./ui";

const steps = [
  { title: "Score your profile", price: "Free", desc: "Scored against your target role, with fixes.", icon: Target, week: "Day 1" },
  { title: "Find your gaps", price: "Free", desc: "The exact skills between you and each role.", icon: Target, week: "Day 1" },
  { title: "Learn with a mentor", price: "From $499", desc: "A short program on your gaps, with a weekly mentor.", icon: GraduationCap, week: "Weeks 1–6" },
  { title: "Practice interviews", price: "From $12/mo", desc: "AI mocks, then a real engineer before the real thing.", icon: Mic, week: "Weeks 3–7" },
  { title: "Apply with one click", price: "From $16/mo", desc: "We fill applications. Nothing sends until you approve.", icon: Send, week: "Weeks 5–8" },
  { title: "Land the offer", price: "From $49", desc: "Intros, final-round mocks and an offer review.", icon: Trophy, week: "Week 8+" },
];
const DURATION = 6000;

function Screen({ title, meta, children }: { title: string; meta: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-3.5">
        <p className="text-[12.5px] font-medium tracking-[-0.01em] text-white">{title}</p>
        <p className="text-[11px] text-slate-400">{meta}</p>
      </div>
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}

function StepScreen({ i }: { i: number }) {
  if (i === 0)
    return (
      <Screen title="Profile scores" meta="Target: Cloud Support Associate">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { k: "Resume Score", v: 72, note: "3 fixes could add +18" },
            { k: "LinkedIn Score", v: 58, note: "Headline rewrite +12" },
          ].map((r, j) => (
            <div key={r.k} className="lux-inset-dark flex items-center gap-4 p-4">
              <Ring value={r.v} go size={78} stroke={7} delay={j * 0.2} id={`path-${j}`} track="rgba(255,255,255,0.1)" colors={j ? ["#1d4ed8", "#3b82f6", "#60a5fa"] : ["#3b82f6", "#60a5fa", "#bfdbfe"]}>
                <span className="lux-num text-[22px] text-white">{r.v}</span>
              </Ring>
              <div>
                <p className="text-[13px] font-semibold text-white">{r.k}</p>
                <p className="mt-1 text-[11.5px] text-champagne">{r.note}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="lux-inset-dark mt-4 p-4 text-[12.5px] text-slate-300">
          <span className="font-semibold text-white">Top fix:</span> add AWS, IAM and Linux to your skills and work them into two bullets. 6 of 9 matching postings list them.
        </div>
      </Screen>
    );
  if (i === 1)
    return (
      <Screen title="Skill gaps" meta="IT Help Desk → Cloud Support">
        <div className="space-y-3">
          {[
            ["Linux & troubleshooting", 88, "Have it", "text-blue-300"],
            ["Networking basics", 70, "Brush up", "text-slate-300"],
            ["AWS core services", 12, "Gap", "text-slate-500"],
            ["IAM & access control", 15, "Gap", "text-slate-500"],
            ["CloudWatch monitoring", 6, "Gap", "text-slate-500"],
          ].map(([k, v, s, c], j) => (
            <div key={k as string}>
              <div className="mb-1.5 flex justify-between text-[12px]">
                <span className="text-slate-300">{k}</span>
                <span className={cn("font-semibold", c as string)}>{s}</span>
              </div>
              <Bar value={v as number} go delay={j * 0.08} className="bg-white/[0.07]" color="from-[#60a5fa] to-[#3b82f6]" />
            </div>
          ))}
        </div>
        <p className="mt-5 text-[12px] text-slate-400">
          Role readiness <span className="font-semibold text-white">58% today</span> → <span className="font-semibold text-brand-3">92% after your plan</span>
        </p>
      </Screen>
    );
  if (i === 2)
    return (
      <Screen title="Bridge Program" meta="Cloud Support Associate · 6 wks">
        <ol className="space-y-2.5">
          {[
            ["W1–2", "AWS core + IAM", "3 labs · mentor kickoff", true],
            ["W3", "Monitoring & automation", "Check-in + lab review", true],
            ["W4", "Capstone project", "Reviewed by an engineer", false],
            ["W5", "AWS Cloud Practitioner", "Exam voucher included", false],
            ["W6", "Rebrand & apply", "Mentor mock interview", false],
          ].map(([w, t, d, done], j) => (
            <motion.li
              key={w as string}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: j * 0.08, duration: 0.5, ease }}
              className="lux-inset-dark flex items-center gap-3 px-3.5 py-2.5"
            >
              <span className="lux-num w-10 text-[11.5px] text-champagne">{w}</span>
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold text-white">{t}</p>
                <p className="text-[11px] text-slate-400">{d}</p>
              </div>
              <span className={cn("grid h-5 w-5 place-items-center rounded-full", done ? "bg-champagne text-midnight" : "ring-1 ring-white/20")}>
                {done && <Check className="h-3 w-3" strokeWidth={3} />}
              </span>
            </motion.li>
          ))}
        </ol>
      </Screen>
    );
  if (i === 3)
    return (
      <Screen title="Interview practice" meta="Readiness Score">
        <div className="lux-inset-dark p-4">
          <div className="flex items-baseline justify-between">
            <p className="text-[13px] font-semibold text-white">First mock → today</p>
            <p className="text-[24px] font-semibold tracking-[-0.03em] text-white">
              58 <span className="text-slate-500">→</span> <span className="text-champagne">84</span>
            </p>
          </div>
          <div className="relative mt-4 h-2 rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.12)_59%,#1d4ed8_59%,#3b82f6_79%,#60a5fa_79%)]">
            <motion.span
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-midnight bg-white"
              initial={{ left: "58%" }}
              animate={{ left: "84%" }}
              transition={{ duration: 1.4, ease, delay: 0.3 }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10.5px] text-slate-400">
            <span>0–59 Build</span>
            <span>60–79 Sharpen</span>
            <span>80+ Ready</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            ["STAR structure", "8/10"],
            ["Technical depth", "7/10"],
            ["Clarity", "9/10"],
          ].map(([k, v]) => (
            <div key={k} className="lux-inset-dark p-3">
              <p className="lux-num text-[20px] leading-tight text-white">{v}</p>
              <p className="text-[10.5px] text-slate-400">{k}</p>
            </div>
          ))}
        </div>
      </Screen>
    );
  if (i === 4)
    return (
      <Screen title="Smart Apply" meta="85%+ match only">
        <div className="space-y-2.5">
          {[
            ["Cloud Support Engineer I", "Fintech · Remote (US)", 94],
            ["Junior DevOps Engineer", "Healthcare SaaS · Austin, TX", 91],
            ["IT Automation Specialist", "Retail tech · Remote (US)", 88],
          ].map(([t, c, m], j) => (
            <motion.div
              key={t as string}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: j * 0.15, duration: 0.5, ease }}
              className="lux-inset-dark flex items-center gap-3 px-3.5 py-3"
            >
              <div className="flex-1">
                <p className="text-[12.5px] font-semibold text-white">{t}</p>
                <p className="text-[11px] text-slate-400">{c}</p>
              </div>
              <span className="text-[11px] font-medium text-slate-300">{m}% match</span>
              <motion.span
                initial={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                animate={{ backgroundColor: "rgba(59, 130, 246,0.95)" }}
                transition={{ delay: 0.8 + j * 0.4 }}
                className="flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-midnight"
              >
                <Check className="h-3 w-3" /> Approved
              </motion.span>
            </motion.div>
          ))}
        </div>
        <p className="mt-3 text-[11.5px] text-slate-400">Found, filled and queued by Bridge My Role · you clicked Approve on each</p>
      </Screen>
    );
  return (
    <Screen title="Offers & mentors" meta="Week 8+">
      <p className="text-[11px] text-slate-400">Notifications</p>
      <div className="mt-2 space-y-2">
        {[
          [UserRound, "Hiring manager connected", "Cloud Platform team · intro call booked"],
          [BellRing, "Final round scheduled", "Thu 2:00 PM ET · mentor mock loop booked Tue"],
        ].map(([I, t, d], j) => {
          const Icon = I as typeof UserRound;
          return (
            <motion.div
              key={t as string}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: j * 0.2, duration: 0.5, ease }}
              className="lux-inset-dark flex items-center gap-2.5 px-3.5 py-2.5 text-[12px]"
            >
              <Icon className="h-4 w-4 text-champagne" strokeWidth={1.6} />
              <span className="font-semibold text-white">{t as string}</span>
              <span className="text-slate-400">· {d as string}</span>
            </motion.div>
          );
        })}
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.6, ease }}
        className="mt-3 rounded-2xl bg-[linear-gradient(135deg,#60a5fa,#2563eb)] p-5 text-[#ffffff]"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em]">Offer received</p>
        <p className="mt-1 text-[22px] font-semibold leading-tight tracking-[-0.03em]">Cloud Support Engineer I</p>
        <p className="text-[12px]">Your mentor reviews the offer with you before you sign.</p>
      </motion.div>
    </Screen>
  );
}

export function Path() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const running = inView && !paused && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), DURATION);
    return () => clearTimeout(t);
  }, [active, running]);

  return (
    <section id="how" className="grain relative overflow-hidden bg-midnight section-y">
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            dark
            align="left"
            title="Everything between your last job"
            accent="and your next one."
            sub="Use the whole path, or only the step you need."
          />
          <div className="shrink-0 lg:text-right">
            <MagneticButton href="#plan" variant="gold">
              Start my path free <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <p className="mt-2 text-[11.5px] text-slate-500">Example: IT Help Desk → Cloud Support. Results vary.</p>
          </div>
        </div>

        <div ref={ref} className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <ol className="divide-y divide-white/[0.07] border-y border-white/[0.07]" role="tablist" aria-label="Career path steps">
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title}>
                  <button
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    className={cn(
                      "group relative w-full overflow-hidden px-1 py-3.5 text-left transition-colors duration-300"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className={cn("lux-num w-7 shrink-0 text-[13px] leading-none transition-colors", on ? "text-champagne" : "text-slate-600 group-hover:text-slate-400")}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={cn("flex-1 text-[15.5px] font-medium tracking-[-0.01em] transition-colors", on ? "text-white" : "text-slate-400 group-hover:text-slate-200")}>{s.title}</span>
                      <span className={cn("text-[12px]", s.price === "Free" ? "text-blue-300/90" : "text-slate-500")}>{s.price}</span>
                    </div>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                          <p className="pl-10 pt-1.5 text-[13.5px] leading-relaxed text-slate-400">{s.desc}</p>
                          <div className="ml-10 mt-3 h-px overflow-hidden bg-white/10">
                            <motion.div
                              key={`${active}-${running}`}
                              className="h-full origin-left bg-champagne"
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: running ? 1 : 0 }}
                              transition={{ duration: running ? DURATION / 1000 : 0, ease: "linear" }}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="lux-card-dark relative min-h-[380px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease }}
                className="h-full"
              >
                <StepScreen i={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

              </div>
    </section>
  );
}
