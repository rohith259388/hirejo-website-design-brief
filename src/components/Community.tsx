import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Bot, Crown, MessageCircle, Search, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "../utils/cn";
import { ease, Reveal, SectionHeader } from "./ui";

const cats = ["All", "Technical", "Behavioral", "HR", "System Design", "Frontend", "Backend", "Gen AI", "Cybersecurity"];
const questions = [
  { q: "How would you optimize a React application with 10,000 components?", tags: ["Frontend", "React", "Performance"], cat: ["Technical", "Frontend"], diff: "Hard", votes: 482, asked: "Acme, Stripe, Vercel" },
  { q: "Design a rate limiter for a public API.", tags: ["Backend", "Distributed"], cat: ["System Design", "Backend", "Technical"], diff: "Hard", votes: 391, asked: "Globex, Initech" },
  { q: "Tell me about a time you disagreed with your manager.", tags: ["Behavioral", "Conflict"], cat: ["Behavioral", "HR"], diff: "Medium", votes: 357, asked: "Most companies" },
  { q: "How would you evaluate hallucinations in a RAG system?", tags: ["Gen AI", "LLM"], cat: ["Gen AI", "Technical"], diff: "Hard", votes: 298, asked: "Anthropic-style labs" },
  { q: "Explain how you'd respond to a suspected credential-stuffing attack.", tags: ["Security", "Incident"], cat: ["Cybersecurity", "Technical"], diff: "Medium", votes: 214, asked: "Fintech, SaaS" },
  { q: "Why do you want to leave your current role?", tags: ["HR", "Motivation"], cat: ["HR", "Behavioral"], diff: "Easy", votes: 189, asked: "Most companies" },
];
const answers = {
  ai: {
    icon: Bot,
    label: "AI Answer",
    body: "Start by measuring with the React Profiler. Virtualize long lists, memoize expensive subtrees with React.memo and useMemo, colocate state to avoid cascading re-renders, and split code by route. Then verify with Web Vitals.",
  },
  community: {
    icon: Users,
    label: "Community Answer",
    body: "In my interview at a fintech, they cared most about why the tree re-renders. I walked through a profiler flame graph, then explained moving state down and using selectors. They loved the measurable before/after.",
  },
  best: {
    icon: Crown,
    label: "Best Answer",
    body: "Frame it as Measure → Isolate → Fix → Verify. Mention virtualization (react-window), stable props, context splitting, and concurrent features like useTransition. Close with a real metric: '62% fewer renders, INP from 380ms to 140ms.'",
  },
};
type AK = keyof typeof answers;

const diffTone: Record<string, string> = {
  Easy: "bg-green-50 text-green-600",
  Medium: "bg-amber-50 text-amber-600",
  Hard: "bg-rose-50 text-rose-500",
};

export function Community() {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<AK>("best");
  const list = useMemo(
    () =>
      questions.filter(
        (q) => (cat === "All" || q.cat.includes(cat)) && (query === "" || (q.q + q.tags.join(" ")).toLowerCase().includes(query.toLowerCase()))
      ),
    [cat, query]
  );

  return (
    <section id="community" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white via-[#F5F8FF] to-white" />
      <div className="container-x">
        <SectionHeader
          eyebrow="Question Community"
          title="Questions candidates"
          accent="actually get asked."
          sub="A living library of real interview questions — with AI, community and top-voted answers side by side."
        />

        <Reveal className="mx-auto mt-12 max-w-[1080px]" y={40}>
          <div className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[var(--shadow-card)]">
            {/* search */}
            <div className="border-b border-slate-100 p-4 sm:p-5">
              <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition-all focus-within:border-blue-300 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 48,000+ real interview questions…"
                  className="w-full bg-transparent text-[14px] text-ink outline-none placeholder:text-slate-400"
                  aria-label="Search questions"
                />
                <kbd className="hidden rounded-md bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-400 ring-1 ring-slate-200 sm:block">/</kbd>
              </label>
              <div className="no-scrollbar -mx-1 mt-3 flex gap-1 overflow-x-auto px-1">
                {cats.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCat(c)}
                    className={cn(
                      "relative shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200",
                      cat === c ? "text-white" : "text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    {cat === c && (
                      <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-gradient-to-b from-brand-2 to-brand" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                    )}
                    <span className="relative">{c}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-[1fr_1.1fr]">
              {/* list */}
              <ul className="max-h-[460px] space-y-2 overflow-y-auto border-b border-slate-100 p-3 sm:p-4 md:border-b-0 md:border-r">
                <AnimatePresence mode="popLayout" initial={false}>
                  {list.map((q, i) => (
                    <motion.li
                      key={q.q}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.35, ease }}
                      className={cn(
                        "group cursor-pointer rounded-xl border p-3.5 transition-all duration-200",
                        i === 0 ? "border-blue-200 bg-blue-50/40 shadow-sm" : "border-transparent hover:border-slate-200 hover:bg-slate-50"
                      )}
                    >
                      <div className="flex gap-3">
                        <div className="flex flex-col items-center rounded-lg bg-white px-1.5 py-1 text-slate-500 ring-1 ring-slate-100">
                          <ArrowUp className="h-3 w-3" />
                          <span className="text-[10.5px] font-semibold tabular-nums">{q.votes}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium leading-snug text-ink">{q.q}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-1">
                            <span className={cn("rounded-md px-1.5 py-0.5 text-[10px] font-semibold", diffTone[q.diff])}>{q.diff}</span>
                            {q.tags.map((t) => (
                              <span key={t} className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
                {list.length === 0 && <li className="p-6 text-center text-[13px] text-muted">No questions match — try another search.</li>}
              </ul>

              {/* featured */}
              <div className="bg-gradient-to-b from-[#F8FAFF] to-white p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-1.5">
                  {["Frontend", "React", "Performance"].map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                  <span className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-500">Hard</span>
                </div>
                <h3 className="mt-4 font-serif text-[24px] leading-[1.2] text-ink sm:text-[28px]">
                  "How would you optimize a React application with 10,000 components?"
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-[12px] text-muted">
                  <MessageCircle className="h-3.5 w-3.5" /> Asked at Acme, Stripe, Vercel · 128 answers
                </p>
                <div className="mt-5 flex gap-1 rounded-xl bg-slate-100/80 p-1">
                  {(Object.keys(answers) as AK[]).map((k) => {
                    const A = answers[k];
                    return (
                      <button
                        key={k}
                        onClick={() => setTab(k)}
                        className={cn("relative flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[12px] font-semibold transition-colors", tab === k ? "text-ink" : "text-slate-500 hover:text-slate-700")}
                      >
                        {tab === k && <motion.span layoutId="ans-tab" className="absolute inset-0 rounded-lg bg-white shadow-sm" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                        <A.icon className={cn("relative h-3.5 w-3.5", k === "best" && "text-amber-500", k === "ai" && "text-brand")} />
                        <span className="relative hidden sm:inline">{A.label}</span>
                        <span className="relative sm:hidden">{A.label.split(" ")[0]}</span>
                      </button>
                    );
                  })}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={tab}
                    initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                    transition={{ duration: 0.35, ease }}
                    className="mt-4 min-h-[120px] text-[14px] leading-relaxed text-slate-600"
                  >
                    {answers[tab].body}
                  </motion.p>
                </AnimatePresence>
                <button className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12.5px] font-semibold text-white transition-transform hover:-translate-y-0.5">
                  Practice this question
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
