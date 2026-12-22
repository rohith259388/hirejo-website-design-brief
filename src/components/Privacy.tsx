import { motion } from "framer-motion";
import { Check, CloudUpload, FileText, Lock, ShieldCheck } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "../utils/cn";
import { ease, Reveal, SectionHeader, useOnce } from "./ui";

const pipeline = [
  ["Encrypted in transit", "TLS 1.2+"],
  ["Encrypted at rest", "AES-256, US data centers"],
  ["Masked for AI", "Name, email and phone removed"],
  ["Scores in about a minute", "Visible only to you"],
  ["Delete anytime", "One click, backups purged in 30 days"],
];

const promises = [
  ["Never sold"],
  ["Employers see you only with your OK"],
  ["Hidden from your current employer"],
  ["Never used to train outside AI"],
];


function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3 text-[13.5px] text-slate-700">
      {label}
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => onChange(!on)}
        className={cn("relative h-[22px] w-10 shrink-0 rounded-full transition-colors duration-300", on ? "bg-brand" : "bg-slate-200")}
      >
        <motion.span layout transition={{ duration: 0.25, ease }} className={cn("absolute top-[3px] h-4 w-4 rounded-full bg-white shadow", on ? "right-[3px]" : "left-[3px]")} />
      </button>
    </label>
  );
}

function UploadCard() {
  const [file, setFile] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const [discover, setDiscover] = useState(false);
  const [hide, setHide] = useState(true);
  const input = useRef<HTMLInputElement>(null);

  return (
    <div className="bento-white p-6 sm:p-7">
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold tracking-[-0.02em] text-ink">Score my resume</p>
        <span className="flex items-center gap-1.5 text-[11.5px] text-slate-500">
          <Lock className="h-3 w-3" /> Private by default
        </span>
      </div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          const f = e.dataTransfer.files[0];
          if (f) setFile(f.name);
        }}
        onClick={() => input.current?.click()}
        className={cn(
          "mt-4 grid cursor-pointer place-items-center rounded-2xl border border-dashed px-4 py-8 text-center transition-colors duration-300",
          drag ? "border-brand bg-blue-50/60" : file ? "border-champagne bg-champagne-soft/50" : "border-slate-300 bg-[#f7f8fa] hover:border-slate-400"
        )}
      >
        <input ref={input} type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)} />
        {file ? (
          <>
            <FileText className="h-7 w-7 text-champagne-deep" strokeWidth={1.4} />
            <p className="mt-3 text-[14px] font-semibold text-ink">{file}</p>
            <p className="text-[12px] text-slate-500">Ready to score · click to replace</p>
          </>
        ) : (
          <>
            <CloudUpload className="h-7 w-7 text-ink" strokeWidth={1.4} />
            <p className="mt-3 text-[14px] font-medium text-ink">
              Drop your resume or <span className="underline decoration-champagne decoration-2 underline-offset-4">browse</span>
            </p>
            <p className="mt-1 text-[12px] text-slate-500">PDF or DOCX · up to 5 MB</p>
          </>
        )}
      </div>
      <div className="mt-3 divide-y divide-slate-900/[0.06]">
        <Toggle on={discover} onChange={setDiscover} label="Let matched employers find me" />
        <Toggle on={hide} onChange={setHide} label="Hide me from my current employer" />
      </div>
      <a
        href="#plan"
        className="btn-gloss mt-4 w-full py-3.5"
      >
        Score securely, free
      </a>
      <p className="mt-3 text-center text-[11.5px] text-slate-400">No account needed to see your scores</p>
    </div>
  );
}

export function Privacy() {
  const [ref, go] = useOnce<HTMLOListElement>(0.4);
  return (
    <section id="upload" className="relative bg-white section-y">
      <div className="container-x relative">
      <div className="grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <SectionHeader align="left" title="Share your resume." accent="Keep full control." sub="Used for one thing: your scores and your plan." />
          <ol ref={ref} className="mt-10 divide-y divide-slate-900/[0.06]">
            {pipeline.map(([t, d], i) => (
              <motion.li
                key={t}
                initial={{ opacity: 0, x: -12 }}
                animate={go ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, ease, delay: i * 0.2 }}
                className="flex items-center gap-4 py-3"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={go ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, ease, delay: 0.2 + i * 0.2 }}
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-50 text-brand"
                >
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </motion.span>
                <span className="text-[14.5px] font-medium text-ink">{t}</span>
                <span className="ml-auto text-right text-[12.5px] text-slate-400">{d}</span>
              </motion.li>
            ))}
          </ol>
        </div>
        <Reveal y={30} className="lux-card p-4 sm:p-8">
          <UploadCard />
        </Reveal>
      </div>
      <Reveal y={12} blur={false} className="mt-14 flex flex-col gap-4 border-t border-slate-900/[0.06] pt-7 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-[15px] font-semibold tracking-[-0.02em] text-ink">Your career data is yours.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-slate-500">
          {promises.map(([t]) => (
            <li key={t} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-brand" /> {t}
            </li>
          ))}
        </ul>
        <a href="#" className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-brand hover:text-ink">
          <ShieldCheck className="h-4 w-4" strokeWidth={1.6} /> Privacy center
        </a>
      </Reveal>
      </div>
    </section>
  );
}
