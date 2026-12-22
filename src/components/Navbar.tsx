import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import { ease, Logo } from "./ui";

const links = [
  { label: "How it works", href: "#how" },
  { label: "Bridge Programs", href: "#programs" },
  { label: "Mentors", href: "#mentors" },
  { label: "Interview Prep", href: "#interview" },
  { label: "Smart Apply", href: "#apply" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-4"
    >
      <nav
        className={cn(
          "mt-3 flex w-full items-center justify-between rounded-full border transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
          scrolled
            ? "max-w-[1040px] border-slate-200/70 bg-white/75 py-1.5 pl-4 pr-1.5 shadow-[0_8px_30px_-12px_rgba(37,99,235,0.25)] backdrop-blur-xl"
            : "max-w-[1160px] border-white/60 bg-white/45 py-2.5 pl-5 pr-2 backdrop-blur-md"
        )}
        aria-label="Main"
      >
        <Logo mark={scrolled ? 34 : 40} />
        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="relative whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] xl:px-3 font-medium text-slate-600 transition-colors duration-200 hover:bg-blue-50/80 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <a href="#" className="hidden whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] font-medium text-slate-600 hover:text-ink sm:block lg:hidden xl:block">
            Log in
          </a>
          <a
            href="#plan"
            className={cn(
              "group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-brand-2 to-brand font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,.35)_inset,0_8px_20px_-8px_rgba(37,99,235,.8)] transition-all duration-300",
              scrolled ? "px-4 py-2 text-[12.5px]" : "px-5 py-2.5 text-[13px]"
            )}
          >
            <span className="sm:hidden">Start free</span>
            <span className="hidden sm:inline">Get my free scores</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-9 w-9 place-items-center rounded-full text-slate-600 hover:bg-blue-50 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease }}
            className="absolute inset-x-3 top-[72px] rounded-3xl border border-slate-200/70 bg-white/95 p-3 shadow-xl backdrop-blur-xl lg:hidden"
          >
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-slate-700 hover:bg-blue-50">
                {l.label}
              </a>
            ))}
            <a href="#" className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-slate-500">
              Log in
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
