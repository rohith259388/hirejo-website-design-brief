import { ArrowRight } from "lucide-react";
import { Bar, Counter, LinkedinIcon, MagneticButton, Reveal, Ring, SectionHeader, useOnce } from "./ui";

const resume = [
  { k: "ATS readability", v: 90 },
  { k: "Keyword match to target role", v: 54 },
  { k: "Impact & metrics", v: 61 },
  { k: "Format & length", v: 85 },
];
const linkedin = [
  { k: "Headline & keywords", v: 40 },
  { k: "About section", v: 58 },
  { k: "Skills for recruiter search", v: 62 },
  { k: "Experience & proof", v: 70 },
];
const champagne: [string, string, string] = ["#1d4ed8", "#3b82f6", "#60a5fa"];
const sapphire: [string, string, string] = ["#1e40af", "#3b82f6", "#93c5fd"];

export function Scores() {
  const [ref, go] = useOnce<HTMLDivElement>(0.3);
  return (
    <section id="scores" className="relative bg-white section-y">
      <div className="container-x">
        <SectionHeader title="Know your scores" accent="before a recruiter does." sub="Scored against your target role. Every point comes with a fix." />

        <Reveal y={30} className="mt-12">
        <div ref={ref} className="lux-card grid divide-y divide-slate-900/[0.06] overflow-hidden lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {/* Resume */}
            <div className="flex h-full flex-col p-7 sm:p-9">
              <div className="flex items-center gap-5">
                <Ring value={72} go={go} size={88} stroke={5} id="resume" colors={sapphire} track="#eef1f6">
                  <div className="text-center">
                    <Counter to={72} start={go} className="lux-num text-[26px] leading-none text-ink" />
                    <p className="mt-0.5 text-[9.5px] tracking-[0.1em] text-slate-400">/ 100</p>
                  </div>
                </Ring>
                <div>
                  <p className="text-[20px] font-semibold tracking-[-0.03em] text-ink">Resume Score</p>
                  <p className="text-[13px] text-muted">Target: Cloud Support Associate</p>
                  <p className="mt-1 text-[13px] font-medium text-champagne-deep">3 fixes could add +18 points</p>
                </div>
              </div>
              <div className="mt-6 space-y-3.5">
                {resume.map((r, i) => (
                  <div key={r.k}>
                    <div className="mb-1 flex justify-between text-[12.5px]">
                      <span className="text-slate-600">{r.k}</span>
                      <span className="font-semibold tabular-nums text-ink">{r.v}/100</span>
                    </div>
                    <Bar value={r.v} go={go} delay={0.2 + i * 0.1} />
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[13px] text-slate-500">
                <span className="font-semibold text-ink">Top fix:</span> add AWS, IAM and Linux. 6 of 9 matching postings ask for them.
              </p>
            </div>

          {/* LinkedIn */}
            <div className="flex h-full flex-col p-7 sm:p-9">
              <div className="flex items-center gap-5">
                <Ring value={58} go={go} size={88} stroke={5} id="linkedin" colors={champagne} track="#eff6ff">
                  <div className="text-center">
                    <Counter to={58} start={go} className="lux-num text-[26px] leading-none text-ink" />
                    <p className="mt-0.5 text-[9.5px] tracking-[0.1em] text-slate-400">/ 100</p>
                  </div>
                </Ring>
                <div>
                  <p className="flex items-center gap-2 text-[20px] font-semibold tracking-[-0.03em] text-ink">
                    LinkedIn Score <LinkedinIcon className="h-4 w-4 text-slate-400" />
                  </p>
                  <p className="text-[13px] text-muted">How findable you are in recruiter search</p>
                  <p className="mt-1 text-[13px] font-medium text-champagne-deep">Headline rewrite could add +12 points</p>
                </div>
              </div>
              <div className="mt-6 space-y-3.5">
                {linkedin.map((r, i) => (
                  <div key={r.k}>
                    <div className="mb-1 flex justify-between text-[12.5px]">
                      <span className="text-slate-600">{r.k}</span>
                      <span className="font-semibold tabular-nums text-ink">{r.v}/100</span>
                    </div>
                    <Bar value={r.v} go={go} delay={0.2 + i * 0.1} color="from-[#1d4ed8] to-[#93c5fd]" />
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[13px] text-slate-500">
                <span className="font-semibold text-ink">Top fix:</span> lead your headline with the role and 3 skills recruiters search.
              </p>
            </div>
        </div>
        </Reveal>

        <div className="mt-8 flex flex-col items-center gap-2">
          <MagneticButton href="#upload" variant="ink">
            Score my resume free <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <p className="text-[11.5px] text-slate-400">Sample reports · scores don't predict hiring</p>
        </div>
      </div>
    </section>
  );
}
