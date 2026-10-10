import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Clock, Languages, Mic, MicOff, PhoneOff, RefreshCw, Scissors, Sparkles, Shuffle, Video, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { ease, Eyebrow, Reveal, SectionHeader, SplitText, useOnce, Waveform } from "./ui";

type Mode = "use" | "shorten" | "rewrite" | "angle";
const variants: Record<Mode, { connect: string; emphasize: string; line: string }> = {
  use: {
    connect: "Your React migration project",
    emphasize: "35% performance improvement",
    line: "I led a React migration that cut interaction latency by 35% — and I'd bring that same ownership to Acme's platform.",
  },
  shorten: {
    connect: "React migration",
    emphasize: "−35% latency",
    line: "I've already shipped what you need: a React migration that made our app 35% faster.",
  },
  rewrite: {
    connect: "Leading 4 engineers through the migration",
    emphasize: "Delivered 2 weeks early",
    line: "Beyond the 35% speed-up, I guided four engineers through the migration and we delivered two weeks early.",
  },
  angle: {
    connect: "Acme's move to Next.js",
    emphasize: "Hands-on Next.js performance work",
    line: "You're moving to Next.js — I've done exactly that, and I know where the performance traps are.",
  },
};
const actions: { k: Mode; label: string; icon: typeof Check }[] = [
  { k: "use", label: "Use", icon: Check },
  { k: "shorten", label: "Shorten", icon: Scissors },
  { k: "rewrite", label: "Rewrite", icon: RefreshCw },
  { k: "angle", label: "Another angle", icon: Shuffle },
];

function Person({ tone }: { tone: "a" | "b" }) {
  return (
    <svg viewBox="0 0 200 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id={`p-${tone}`} x1="0" y1="0" x2="1" y2="1">
          {tone === "a" ? (
            <>
              <stop stopColor="#BFDBFE" />
              <stop offset="1" stopColor="#C7D2FE" />
            </>
          ) : (
            <>
              <stop stopColor="#E0E7FF" />
              <stop offset="1" stopColor="#DBEAFE" />
            </>
          )}
        </linearGradient>
      </defs>
      <rect width="200" height="160" fill={`url(#p-${tone})`} />
      <circle cx="100" cy="66" r="24" fill="#fff" opacity="0.75" />
      <path d="M48 160 C 52 118, 76 100, 100 100 S 148 118, 152 160Z" fill="#fff" opacity="0.6" />
    </svg>
  );
}

export function Copilot() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0); // 0 listening, 1 thinking, 2 suggest
  const [mode, setMode] = useState<Mode>("use");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || phase > 0) return;
    const a = setTimeout(() => setPhase(1), reduce ? 0 : 1800);
    const b = setTimeout(() => setPhase(2), reduce ? 0 : 3200);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [inView, phase, reduce]);

  // auto-cycle actions until user interacts
  useEffect(() => {
    if (phase < 2 || touched || reduce) return;
    const order: Mode[] = ["use", "shorten", "rewrite", "angle"];
    const id = setInterval(() => setMode((m) => order[(order.indexOf(m) + 1) % order.length]), 4200);
    return () => clearInterval(id);
  }, [phase, touched, reduce]);

  const v = variants[mode];

  return (
    <section id="copilot" className="relative py-24 sm:py-32" data-story="Copilot">
      <div className="container-x">
        <SectionHeader
          eyebrow="Live Interview Copilot"
          title="When the interview starts,"
          accent="HireJo stays with you."
          sub="Real-time, context-aware guidance grounded in your own experience — never generic scripts."
        />
      </div>
      <Reveal className="mx-auto mt-14 max-w-[1240px] px-3 sm:px-6" y={60}>
        <div ref={ref} className="relative overflow-hidden rounded-[28px] border border-white shadow-[0_50px_120px_-40px_rgba(37,99,235,0.6)] sm:rounded-[36px]">
          {/* atmosphere */}
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#5B9BF8_0%,#7FB0FB_30%,#B9C8FD_62%,#D9CFFD_100%)]" />
          <div className="absolute left-1/4 top-[-20%] h-[520px] w-[520px] animate-[drift_18s_ease-in-out_infinite] rounded-full bg-white/30 blur-3xl" />
          <div className="absolute bottom-[-30%] right-[5%] h-[480px] w-[600px] animate-[drift_22s_ease-in-out_infinite_reverse] rounded-full bg-violet-300/40 blur-3xl" />
          <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse,black,transparent_70%)]" />

          <div className="relative px-3 py-10 sm:px-10 sm:py-16 md:px-16">
            {/* call window */}
            <div className="relative mx-auto max-w-[980px] overflow-hidden rounded-2xl border border-white/60 bg-white/90 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2.5">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FCA5A5]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FCD34D]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#86EFAC]" />
                </div>
                <span className="mx-auto text-[11px] font-medium text-slate-500">Acme · Final round — Video call</span>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-red-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" /> 24:18
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 p-2 sm:gap-3 sm:p-3">
                {(["a", "b"] as const).map((t, i) => (
                  <div key={t} className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[16/11]">
                    <Person tone={t} />
                    <span className="absolute bottom-2 left-2 rounded-md bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-slate-700 backdrop-blur">
                      {i === 0 ? "Daniel · Acme VP Eng" : "You"}
                    </span>
                    {i === 0 && phase === 0 && (
                      <span className="absolute inset-0 rounded-xl ring-2 ring-brand-3 ring-offset-0" />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-2 border-t border-slate-100 py-2.5">
                {[Mic, Video, MicOff].map((I, i) => (
                  <span key={i} className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-500">
                    <I className="h-3.5 w-3.5" />
                  </span>
                ))}
                <span className="grid h-8 w-10 place-items-center rounded-full bg-red-400 text-white">
                  <PhoneOff className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* HireJo overlay */}
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.97 }}
                animate={inView || phase > 0 ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.9, ease, delay: 0.3 }}
                className="relative mx-auto mb-3 w-[94%] max-w-[560px] lg:absolute lg:left-1/2 lg:top-16 lg:mb-0 lg:-translate-x-1/2"
              >
                <div className="overflow-hidden rounded-2xl border border-white bg-white/90 shadow-[0_30px_80px_-20px_rgba(30,64,175,0.45)] ring-1 ring-blue-100 backdrop-blur-xl">
                  <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-2.5">
                    <span className="grid h-5 w-5 place-items-center rounded-md bg-gradient-to-br from-brand-2 to-violet text-white">
                      <Sparkles className="h-3 w-3" />
                    </span>
                    <span className="text-[12px] font-semibold">HireJo Copilot</span>
                    <span
                      className={cn(
                        "ml-auto flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        phase === 0 ? "bg-blue-50 text-brand" : phase === 1 ? "bg-violet-50 text-violet" : "bg-green-50 text-green-600"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", phase === 2 ? "bg-ok" : "animate-pulse bg-current")} />
                      {phase === 0 ? "Listening" : phase === 1 ? "Thinking" : "Ready"}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 rounded-md bg-slate-100 px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-slate-500">
                        Interviewer
                      </span>
                      <p className="text-[14px] font-medium text-ink">"Why should we hire you?"</p>
                    </div>
                    {phase === 0 && <Waveform bars={46} className="mt-3 h-7" />}
                    {phase === 1 && (
                      <div className="mt-4 space-y-2">
                        {[90, 70, 80].map((w, i) => (
                          <div
                            key={i}
                            className="h-2.5 animate-[shimmer_1.6s_linear_infinite] rounded-full bg-[linear-gradient(90deg,#EFF6FF,#DBEAFE,#EFF6FF)] bg-[length:200%_100%]"
                            style={{ width: `${w}%` }}
                          />
                        ))}
                      </div>
                    )}
                    {phase === 2 && (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={mode}
                          initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          exit={{ opacity: 0, y: -6, filter: "blur(6px)" }}
                          transition={{ duration: 0.45, ease }}
                          className="mt-4 space-y-2.5"
                        >
                          <div className="grid gap-2 sm:grid-cols-2">
                            <div className="rounded-xl bg-blue-50/70 p-3 ring-1 ring-blue-100">
                              <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-brand">Connect your answer to</p>
                              <p className="mt-1 text-[12.5px] font-semibold text-ink">{v.connect}</p>
                            </div>
                            <div className="rounded-xl bg-violet-50/70 p-3 ring-1 ring-violet-100">
                              <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-violet">And emphasize</p>
                              <p className="mt-1 text-[12.5px] font-semibold text-ink">{v.emphasize}</p>
                            </div>
                          </div>
                          <p className="rounded-xl bg-slate-50 px-3 py-2.5 text-[12.5px] leading-relaxed text-slate-600 ring-1 ring-slate-100">
                            {v.line}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 border-t border-slate-100 bg-slate-50/60 px-3 py-2.5">
                    {actions.map((a) => (
                      <button
                        key={a.k}
                        disabled={phase < 2}
                        onClick={() => {
                          setTouched(true);
                          setMode(a.k);
                        }}
                        className={cn(
                          "relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-all duration-200 disabled:opacity-40",
                          mode === a.k && phase === 2 ? "text-white" : "text-slate-600 hover:bg-white hover:shadow-sm"
                        )}
                      >
                        {mode === a.k && phase === 2 && (
                          <motion.span layoutId="copilot-pill" className="absolute inset-0 rounded-full bg-gradient-to-b from-brand-2 to-brand shadow-md" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                        )}
                        <a.icon className="relative h-3 w-3" />
                        <span className="relative">{a.label}</span>
                      </button>
                    ))}
                    <span className="ml-auto hidden items-center gap-1 self-center text-[10px] text-slate-400 sm:flex">
                      <kbd className="rounded bg-white px-1 font-mono ring-1 ring-slate-200">⌘</kbd>
                      <kbd className="rounded bg-white px-1 font-mono ring-1 ring-slate-200">↵</kbd>
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="mt-6 text-center text-[12px] font-medium text-white/90">Try it — click an action to reshape the suggestion.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------ Real-time transcription ------------------ */
const TRANSCRIPT =
  "So the most difficult technical decision was choosing between a full rewrite and an incremental migration. The tradeoff was speed versus risk, and it became a real test of leadership for the team.";
const KEY = ["technical", "decision", "tradeoff", "leadership"];

export function Transcription() {
  const [ref, go] = useOnce<HTMLDivElement>(0.4);
  const words = TRANSCRIPT.split(" ");
  const [n, setN] = useState(0);
  const [sec, setSec] = useState(14);
  useEffect(() => {
    if (!go) return;
    const id = setInterval(() => setN((x) => (x < words.length ? x + 1 : x)), 170);
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => {
      clearInterval(id);
      clearInterval(t);
    };
  }, [go, words.length]);
  const done = n >= words.length;

  return (
    <section className="relative py-24 sm:py-32">
      <div ref={ref} className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <Reveal y={40}>
          <div className="relative">
            <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-br from-blue-100 via-[#EEF2FF] to-violet-100 sm:-inset-8" />
            <div className="relative rounded-2xl border border-white bg-white p-5 shadow-[var(--shadow-float)] sm:p-7">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-red-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" /> Live interview
                </span>
                <span className="font-mono text-[13px] font-medium text-ink tabular-nums">
                  00:{String(sec % 60).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-5 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-brand">Interviewer</p>
                <p className="mt-1 text-[14px] font-medium">"Tell me about a difficult technical decision."</p>
              </div>
              <Waveform bars={56} active={go && !done} className="my-5 h-12 justify-center" color="bg-gradient-to-t from-brand to-brand-3" />
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Transcript · You</p>
              <p className="mt-2 min-h-[96px] text-[15px] leading-relaxed text-slate-700">
                {words.slice(0, n).map((w, i) => {
                  const clean = w.toLowerCase().replace(/[^a-z]/g, "");
                  const hl = KEY.includes(clean);
                  return (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, filter: "blur(4px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      transition={{ duration: 0.3 }}
                      className={cn(hl && "rounded bg-blue-100/80 px-0.5 font-medium text-brand")}
                    >
                      {w}{" "}
                    </motion.span>
                  );
                })}
                {!done && go && <span className="inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-brand" />}
              </p>
              <AnimatePresence>
                {done && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, ease }}
                    className="mt-4 flex items-start gap-2.5 rounded-xl bg-gradient-to-r from-blue-50 to-violet-50 p-3.5 ring-1 ring-blue-100"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <p className="text-[12.5px] text-slate-700">
                      <span className="font-semibold text-ink">Insight:</span> Name the option you rejected and why — interviewers listen for how you weigh tradeoffs.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal y={12}>
            <Eyebrow>Real-time transcription</Eyebrow>
          </Reveal>
          <h2 className="mt-5 text-[36px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            <SplitText text="Every word," /> <SplitText text="understood in context." delay={0.12} className="font-extrabold text-gradient" />
          </h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {[
              { icon: Zap, big: "<300", unit: "ms", t: "Response time", d: "Suggestions arrive while the question is still being asked." },
              { icon: Languages, big: "20+", unit: "", t: "Languages", d: "Interview in English, Spanish, Hindi, German, French and more." },
              { icon: Clock, big: "98", unit: "%", t: "Key-term accuracy", d: "Technical vocabulary recognized and linked to your experience." },
            ].map((r, i) => (
              <Reveal key={r.t} delay={i * 0.1} y={16} className="grid grid-cols-[110px_1fr] items-center gap-5 py-6 sm:grid-cols-[140px_1fr]">
                <p className="text-[40px] font-light tracking-[-0.05em] text-ink sm:text-[46px]">
                  {r.big}
                  <span className="text-[18px] text-muted">{r.unit}</span>
                </p>
                <div>
                  <p className="flex items-center gap-1.5 text-[17px] font-semibold tracking-tight">
                    <r.icon className="h-4 w-4 text-brand" /> {r.t}
                  </p>
                  <p className="mt-1 text-[14px] text-muted">{r.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
