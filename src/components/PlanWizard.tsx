import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { ease } from "./ui";

const situations = [
  ["Student or new grad", "In college or graduated in the last 2 years", ".edu email: 40% off"],
  ["Recently laid off", "Looking for my next role now", "30% off Bridge Programs + 2 months All-Access free"],
  ["Employed, but my role feels at risk", "Want to move before I have to", "Hidden from your current employer"],
  ["Switching into tech", "Coming from a non-tech career", "Pay in 3 interest-free installments"],
  ["Returning after a break", "Caregiving, health, military or other", "Veterans: 30% off"],
] as const;

const targetsByRole: Record<string, string[]> = {
  "Manual QA Tester": ["QA Automation Engineer", "AI Test Automation Engineer"],
  "IT Help Desk / Support": ["Cloud Support Associate", "DevOps / Platform Engineer", "SOC Analyst (Tier 1)"],
  "Systems Administrator": ["DevOps / Platform Engineer", "Cloud Migration Engineer"],
  "BI / Report Developer": ["Analytics Engineer", "Cloud Data Engineer"],
  "Web Developer": ["AI Application Engineer", "DevOps / Platform Engineer"],
  "Network Administrator": ["Cloud Security Analyst", "DevOps / Platform Engineer"],
  "Database Administrator": ["Cloud Data Engineer", "Analytics Engineer"],
  "Project Coordinator / Scrum Master": ["AI Product Ops / TPM"],
  "Student / non-tech": ["Junior AI & Data Engineer", "SOC Analyst (Tier 1)", "Cloud Support Associate"],
};
const roles = Object.keys(targetsByRole);
const years = ["Under 1 yr", "1–3 yrs", "3–5 yrs", "5+ yrs"];
const hours = ["3–5 hrs/wk", "6–10 hrs/wk", "10+ hrs/wk"];
const timelines = ["Under 1 month", "1–3 months", "3–6 months"];

const why = [
  "Someone laid off last month needs a different plan than a sophomore. Your answer sets your timeline and unlocks the discounts you qualify for.",
  "Your current role is the fastest way back to a paycheck and the foundation we bridge from. We never start you from zero.",
  "We suggest targets that reuse most of what you already know. Pick up to two; you can change them anytime.",
  "Bridge Programs are built for 6–8 hours a week alongside a job search. We'll size your roadmap to the time you actually have.",
];

function Option({ on, onClick, title, sub }: { on: boolean; onClick: () => void; title: string; sub?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "relative rounded-2xl border p-4 text-left transition-all duration-200",
        on ? "border-brand bg-blue-50/60 shadow-[0_0_0_3px_rgba(59,130,246,0.15)]" : "border-line bg-white hover:border-slate-300"
      )}
    >
      {on && (
        <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-brand text-white">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
      )}
      <p className="pr-6 text-[14.5px] font-semibold text-ink">{title}</p>
      {sub && <p className="mt-0.5 text-[12.5px] text-slate-500">{sub}</p>}
    </button>
  );
}

function Chips({ list, value, onPick }: { list: string[]; value: string | null; onPick: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {list.map((x) => (
        <button
          key={x}
          type="button"
          onClick={() => onPick(x)}
          className={cn("rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors", value === x ? "bg-ink text-white" : "bg-white text-slate-600 ring-1 ring-line hover:ring-slate-400")}
        >
          {x}
        </button>
      ))}
    </div>
  );
}

export function PlanWizard() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [sit, setSit] = useState<number | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [yrs, setYrs] = useState<string | null>(null);
  const [targets, setTargets] = useState<string[]>([]);
  const [hrs, setHrs] = useState<string | null>(null);
  const [tl, setTl] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#plan") {
        setOpen(true);
        setStep(0);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const canNext = [sit !== null, !!role && !!yrs, targets.length > 0, !!hrs && !!tl][step] ?? true;
  const total = 4;

  const summary = [
    ["Situation", sit !== null ? situations[sit][0] : null],
    ["Starting from", role ? `${role}${yrs ? ` · ${yrs}` : ""}` : null],
    ["Target", targets.length ? targets.join(", ") : null],
    ["Pace", hrs ? `${tl ?? "…"} · ${hrs}` : null],
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] overflow-y-auto bg-soft"
          role="dialog"
          aria-modal="true"
          aria-label="Build your free Pivot Plan"
        >
          <header className="sticky top-0 z-10 bg-night text-white">
            <div className="flex items-center justify-between px-5 py-3.5 sm:px-8">
              <span className="font-display text-[17px] font-semibold tracking-[-0.03em]">
                Hire<span className="text-brand-3">Jo</span>
              </span>
              <span className="hidden text-[13px] text-slate-300 sm:block">Free Pivot Plan · about 3 minutes · no card needed</span>
              <button onClick={close} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] text-slate-300 hover:bg-white/10 hover:text-white">
                Save & exit <X className="h-4 w-4" />
              </button>
            </div>
            <div className="h-1 bg-white/10">
              <motion.div className="h-full bg-gold" animate={{ width: `${(Math.min(step + 1, total) / total) * 100}%` }} transition={{ duration: 0.5, ease }} />
            </div>
          </header>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.05 }}
            className="mx-auto grid max-w-[1180px] gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_300px]"
          >
            <div className="rounded-3xl border border-line bg-white p-6 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3, ease }}>
                  {step < total && (
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                      Step {step + 1} of {total} · {["Your situation", "Where you are", "Where you're going", "Your pace"][step]}
                    </p>
                  )}

                  {step === 0 && (
                    <>
                      <h2 className="mt-4 text-[28px] font-bold tracking-[-0.03em] text-ink sm:text-[32px]">What best describes you right now?</h2>
                      <p className="mt-1 text-[15px] text-muted">We'll shape your plan, timeline and discounts around this.</p>
                      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {situations.map(([t, s], i) => (
                          <Option key={t} on={sit === i} onClick={() => setSit(i)} title={t} sub={s} />
                        ))}
                      </div>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <h2 className="mt-4 text-[28px] font-bold tracking-[-0.03em] text-ink sm:text-[32px]">What's your current or most recent role?</h2>
                      <p className="mt-1 text-[15px] text-muted">Pick the closest match. You'll refine it when you upload your resume.</p>
                      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {roles.map((r) => (
                          <Option
                            key={r}
                            on={role === r}
                            onClick={() => {
                              setRole(r);
                              setTargets([]);
                            }}
                            title={r}
                          />
                        ))}
                      </div>
                      <p className="mt-7 text-[13px] font-semibold text-ink">Years of experience</p>
                      <div className="mt-2.5">
                        <Chips list={years} value={yrs} onPick={setYrs} />
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h2 className="mt-4 text-[28px] font-bold tracking-[-0.03em] text-ink sm:text-[32px]">Which roles do you want next?</h2>
                      <p className="mt-1 text-[15px] text-muted">Suggested for {role}. Choose up to two.</p>
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {(role ? targetsByRole[role] : []).map((t) => (
                          <Option
                            key={t}
                            on={targets.includes(t)}
                            onClick={() => setTargets((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : cur.length < 2 ? [...cur, t] : [cur[1], t]))}
                            title={t}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <h2 className="mt-4 text-[28px] font-bold tracking-[-0.03em] text-ink sm:text-[32px]">How much time can you give this?</h2>
                      <p className="mt-1 text-[15px] text-muted">Be honest. A plan you can keep beats a plan that looks fast.</p>
                      <p className="mt-7 text-[13px] font-semibold text-ink">When do you want to be in your next role?</p>
                      <div className="mt-2.5">
                        <Chips list={timelines} value={tl} onPick={setTl} />
                      </div>
                      <p className="mt-6 text-[13px] font-semibold text-ink">Hours per week</p>
                      <div className="mt-2.5">
                        <Chips list={hours} value={hrs} onPick={setHrs} />
                      </div>
                    </>
                  )}

                  {step === 4 && (
                    <>
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                        <Check className="h-6 w-6" strokeWidth={3} />
                      </span>
                      <h2 className="mt-5 text-[28px] font-bold tracking-[-0.03em] text-ink sm:text-[32px]">Your Pivot Plan outline is ready.</h2>
                      <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
                        Upload your resume to turn this outline into scores, a skill-gap map and a week-by-week roadmap. It takes about a minute, and you don't need an account to see
                        your results.
                      </p>
                      <ol className="mt-6 space-y-2.5">
                        {[
                          ["NOW", `Get hired as ${role ?? "your current role"}`, "bg-blue-100 text-blue-700"],
                          ["NEXT", `Close quick gaps toward ${targets[0] ?? "an adjacent role"}`, "bg-blue-100 text-brand"],
                          ["FUTURE", `Move into ${targets[1] ?? targets[0] ?? "your target role"} with a mentor`, "bg-blue-100 text-blue-700"],
                        ].map(([t, d, c]) => (
                          <li key={t} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
                            <span className={cn("rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold", c)}>{t}</span>
                            <span className="text-[14px] font-medium text-ink">{d}</span>
                          </li>
                        ))}
                      </ol>
                      {sit !== null && (
                        <p className="mt-4 inline-flex rounded-xl bg-blue-50 px-3.5 py-2 text-[13px] font-medium text-blue-800 ring-1 ring-blue-100">{situations[sit][2]}</p>
                      )}
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
                <button
                  onClick={() => (step === 0 ? close() : setStep((s) => s - 1))}
                  className="flex items-center gap-1.5 rounded-xl border border-line px-4 py-2.5 text-[14px] font-semibold text-ink hover:border-slate-400"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                {step < total ? (
                  <button
                    disabled={!canNext}
                    onClick={() => setStep((s) => s + 1)}
                    className="flex items-center gap-1.5 rounded-xl bg-gold px-5 py-2.5 text-[14px] font-semibold text-night transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {step === total - 1 ? "See my plan" : "Continue"} <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <a
                    href="#upload"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-1.5 rounded-xl bg-brand px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1d4fd8]"
                  >
                    Upload my resume <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-3xl bg-night p-6 text-white">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">Your plan so far</p>
                <dl className="mt-4 divide-y divide-white/10">
                  {summary.map(([k, v]) => (
                    <div key={k} className="py-3">
                      <dt className="text-[12px] text-slate-400">{k}</dt>
                      <dd className={cn("mt-0.5 text-[14px] font-semibold", v ? "text-white" : "text-slate-600")}>{v ?? "Not set yet"}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {step < total && (
                <div className="rounded-3xl border border-line bg-white p-6">
                  <p className="text-[15px] font-semibold text-ink">Why we ask</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{why[step]}</p>
                </div>
              )}
              <p className="px-1 text-[12px] leading-relaxed text-slate-500">US only. We never sell your data or share it with employers without your OK.</p>
            </aside>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
