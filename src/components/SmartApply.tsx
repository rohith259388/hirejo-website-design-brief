import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck, UserPlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { ease, MagneticButton, Reveal, SectionHeader } from "./ui";

const jobs = [
  { t: "Cloud Support Engineer I", c: "Fintech · Remote (US)", m: 94 },
  { t: "Junior DevOps Engineer", c: "Healthcare SaaS · Austin, TX · Hybrid", m: 91 },
  { t: "IT Automation Specialist", c: "Retail tech · Remote (US)", m: 88 },
];
const flow = ["We find jobs", "We fill applications", "We queue them", "You click Approve"];

// per job: 0 hidden, 1 filling, 2 ready to approve, 3 sent
function useQueue() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [st, setSt] = useState([0, 0, 0]);
  const [intro, setIntro] = useState(false);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (reduce) {
      setSt([3, 3, 3]);
      setIntro(true);
      return;
    }
    if (!inView) return;
    setSt([0, 0, 0]);
    setIntro(false);
    const ids: ReturnType<typeof setTimeout>[] = [];
    jobs.forEach((_, i) => {
      const base = 400 + i * 1500;
      ids.push(setTimeout(() => setSt((s) => s.map((v, j) => (j === i ? 1 : v))), base));
      ids.push(setTimeout(() => setSt((s) => s.map((v, j) => (j === i ? 2 : v))), base + 1300));
      ids.push(setTimeout(() => setSt((s) => s.map((v, j) => (j === i ? 3 : v))), base + 2300));
    });
    ids.push(setTimeout(() => setIntro(true), 400 + 3 * 1500 + 1400));
    ids.push(setTimeout(() => setCycle((c) => c + 1), 11000));
    return () => ids.forEach(clearTimeout);
  }, [inView, cycle, reduce]);
  return { ref, st, intro };
}

export function SmartApply() {
  const { ref, st, intro } = useQueue();
  const scanned = st.filter((v) => v > 0).length;
  return (
    <section id="apply" className="relative bg-white section-y">
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <SectionHeader
            align="left"
            title="We fill the applications."
            accent="You approve each one."
            sub={
              <>
                Only 85%+ matches. You review and click <span className="font-medium text-brand">Approve</span>.
              </>
            }
          />
          <Reveal y={14} blur={false} className="mt-9 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {flow.map((f, i) => (
              <span key={f} className={cn("rounded-2xl px-4 py-3.5", i === 3 ? "bg-[linear-gradient(180deg,#5d93f7,#3a74ee)]" : "bg-[#f4f6f9]")}>
                <span className={cn("lux-num block text-[13px]", i === 3 ? "text-blue-100" : "text-brand")}>{String(i + 1).padStart(2, "0")}</span>
                <span className={cn("mt-1 block text-[12.5px]", i === 3 ? "font-medium text-white" : "text-slate-600")}>{f}</span>
              </span>
            ))}
          </Reveal>
          <Reveal y={14} blur={false} className="mt-6 flex gap-3 py-1">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.6} />
            <p className="text-[13px] leading-relaxed text-slate-500">
              <span className="font-semibold text-ink">Never auto-applied.</span> Spray-and-pray bots get candidates flagged as spam. You approve every one.
            </p>
          </Reveal>
          <div className="mt-8">
            <MagneticButton href="#plan" variant="gold">
              See my matched jobs <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        <Reveal y={40} className="lux-card p-3 sm:p-5">
          <div ref={ref} className="mock-dark p-6">
            <div className="flex items-center justify-between text-[11.5px] tracking-[0.02em]">
              <span className="text-slate-400">Scanning US tech jobs…</span>
              <span className="text-champagne">85%+ match only</span>
            </div>
            <div className="mt-3 h-px overflow-hidden bg-white/10">
              <motion.div className="h-full bg-champagne" animate={{ width: `${20 + scanned * 26}%` }} transition={{ duration: 0.8, ease }} />
            </div>
            <div className="mt-4 space-y-3">
              {jobs.map((j, i) => (
                <motion.div
                  key={j.t}
                  initial={false}
                  animate={{ opacity: st[i] ? 1 : 0.25, y: st[i] ? 0 : 8 }}
                  transition={{ duration: 0.5, ease }}
                  className="lux-inset-dark px-4 py-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[14px] font-semibold text-white">{j.t}</p>
                      <p className="text-[11.5px] text-slate-400">{j.c}</p>
                    </div>
                    <span className="lux-num shrink-0 text-[15px] leading-none text-champagne">{j.m}%</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    {[0, 1, 2].map((k) => (
                      <div key={k} className="h-px flex-1 overflow-hidden bg-white/10">
                        <motion.div
                          className="h-full bg-champagne"
                          initial={false}
                          animate={{ width: st[i] >= 2 ? "100%" : st[i] === 1 ? "100%" : "0%" }}
                          transition={{ duration: 0.4, delay: st[i] === 1 ? k * 0.35 : 0, ease }}
                        />
                      </div>
                    ))}
                    <motion.button
                      type="button"
                      tabIndex={-1}
                      animate={st[i] === 2 ? { scale: [1, 0.92, 1] } : {}}
                      transition={{ duration: 0.4, delay: 0.6 }}
                      className={cn(
                        "flex min-w-[124px] items-center justify-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors duration-300",
                        st[i] === 3 ? "bg-[linear-gradient(180deg,#60a5fa,#2563eb)] text-[#ffffff]" : st[i] === 2 ? "bg-white text-midnight" : "bg-white/[0.06] text-slate-500"
                      )}
                    >
                      {st[i] === 3 ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Approved & sent
                        </>
                      ) : st[i] === 2 ? (
                        "Review & approve"
                      ) : (
                        "Filling…"
                      )}
                    </motion.button>
                  </div>
                                  </motion.div>
              ))}
            </div>
            <AnimatePresence>
              {intro && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="mt-3 flex items-center gap-3 rounded-2xl bg-white p-4 text-ink"
                >
                  <UserPlus className="h-5 w-5 text-champagne-deep" strokeWidth={1.6} />
                  <div>
                    <p className="text-[13px] font-semibold">A hiring manager viewed your application</p>
                    <p className="text-[12px] text-slate-500">Engineering Manager · Cloud Platform team · intro call requested</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
