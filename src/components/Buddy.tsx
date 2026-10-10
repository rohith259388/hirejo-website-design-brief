import { motion } from "framer-motion";
import { Bot, Lightbulb, MessageCircle, MessagesSquare, Sparkles, Swords, Target, User, Users, FileText, Star } from "lucide-react";
import { cn } from "../utils/cn";
import { ease, Reveal, SectionHeader, useOnce } from "./ui";

const nodes = [
  {
    key: "you",
    title: "You",
    icon: User,
    grad: "from-slate-700 to-slate-500",
    items: [
      { i: FileText, t: "Your experience" },
      { i: MessageCircle, t: "Your answers" },
      { i: Target, t: "Your goals" },
    ],
    foot: <p className="text-[11.5px] italic text-slate-500">"I think my strongest story is the migration…"</p>,
    pos: { left: "16%", top: "64%" },
    delay: 0,
  },
  {
    key: "ai",
    title: "HireJo AI",
    icon: Bot,
    grad: "from-brand-2 to-violet",
    items: [
      { i: MessagesSquare, t: "Questions" },
      { i: Sparkles, t: "Analysis" },
      { i: Lightbulb, t: "Suggestions" },
    ],
    foot: <p className="text-[11.5px] text-brand">Lead with the 35% result, then explain how.</p>,
    pos: { left: "50%", top: "28%" },
    delay: 0.15,
  },
  {
    key: "buddy",
    title: "Buddy",
    icon: Users,
    grad: "from-brand-3 to-sky-400",
    items: [
      { i: Star, t: "Second opinion" },
      { i: MessageCircle, t: "Feedback" },
      { i: Swords, t: "Challenge" },
    ],
    foot: (
      <div className="flex items-center gap-2">
        <span className="h-5 w-5 rounded-full bg-gradient-to-br from-amber-300 to-rose-300" />
        <p className="text-[11.5px] text-slate-600">"Ask me a follow-up — I'll play the tough interviewer."</p>
      </div>
    ),
    pos: { left: "84%", top: "64%" },
    delay: 0.3,
  },
];

function NodeCard({ n, go, className }: { n: (typeof nodes)[number]; go: boolean; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
      animate={go ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.9, ease, delay: 0.3 + n.delay * 2 }}
      className={className}
    >
      <div
        className="w-[260px] animate-[float_9s_ease-in-out_infinite] rounded-2xl border border-white bg-white/95 p-4 shadow-[var(--shadow-float)] backdrop-blur"
        style={{ animationDelay: `${n.delay * 6}s` }}
      >
        <div className="flex items-center gap-2.5">
          <span className={cn("grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md", n.grad)}>
            <n.icon className="h-4 w-4" />
          </span>
          <p className="text-[15px] font-semibold tracking-tight">{n.title}</p>
          <span className="ml-auto h-2 w-2 rounded-full bg-ok shadow-[0_0_0_3px_rgba(34,197,94,0.15)]" />
        </div>
        <ul className="mt-3 space-y-1.5">
          {n.items.map((it) => (
            <li key={it.t} className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[12px] font-medium text-slate-700">
              <it.i className="h-3.5 w-3.5 text-brand" /> {it.t}
            </li>
          ))}
        </ul>
        <div className="mt-3 border-t border-slate-100 pt-3">{n.foot}</div>
      </div>
    </motion.div>
  );
}

const paths = ["M160 333 C 240 200, 360 150, 500 146", "M500 146 C 640 150, 760 200, 840 333", "M160 333 C 360 470, 640 470, 840 333"];

export function Buddy() {
  const [ref, go] = useOnce<HTMLDivElement>(0.3);
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(219,234,254,0.8),transparent_65%)]" />
      <div className="container-x">
        <SectionHeader
          eyebrow="HireJo Buddy"
          title="You don't have to"
          accent="prepare alone."
          sub={
            <>
              Prepare with AI. Get another perspective.
              <br className="hidden sm:block" /> Walk in more confident.
            </>
          }
        />

        {/* desktop network */}
        <div ref={ref} className="relative mx-auto mt-10 hidden h-[560px] max-w-[1000px] lg:block">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 520" preserveAspectRatio="none" fill="none" aria-hidden>
            <defs>
              <linearGradient id="buddy-line" x1="0" x2="1">
                <stop stopColor="#60A5FA" />
                <stop offset="0.5" stopColor="#2563EB" />
                <stop offset="1" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
            {paths.map((d, i) => (
              <g key={i}>
                <path d={d} stroke="#DBEAFE" strokeWidth="6" strokeLinecap="round" />
                <motion.path
                  d={d}
                  stroke="url(#buddy-line)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeDasharray="6 8"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={go ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 1.6, ease, delay: 0.8 + i * 0.25 }}
                />
                {go && (
                  <circle r="4" fill="#2563EB">
                    <animateMotion dur={`${4 + i}s`} repeatCount="indefinite" path={d} keyPoints={i === 2 ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear" />
                  </circle>
                )}
              </g>
            ))}
          </svg>
          {/* center label */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={go ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease, delay: 1.8 }}
            className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="rounded-full border border-blue-100 bg-white px-4 py-2 text-[12px] font-semibold text-brand shadow-[var(--shadow-glow)]">
              Shared prep session · 3 participants
            </div>
          </motion.div>
          {nodes.map((n) => (
            <div key={n.key} className="absolute -translate-x-1/2 -translate-y-1/2" style={n.pos}>
              <NodeCard n={n} go={go} />
            </div>
          ))}
        </div>

        {/* mobile stack */}
        <div className="mt-12 flex flex-col items-center lg:hidden">
          {nodes.map((n, i) => (
            <div key={n.key} className="flex flex-col items-center">
              <Reveal>
                <NodeCard n={n} go />
              </Reveal>
              {i < nodes.length - 1 && <div className="my-1 h-10 w-px bg-gradient-to-b from-brand-3 to-lilac" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
