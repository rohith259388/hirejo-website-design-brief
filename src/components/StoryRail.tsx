import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

const order = ["Job", "Analyze", "Resume", "Prepare", "Practice", "Copilot", "Report", "Hired"];

export function StoryRail() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const [active, setActive] = useState("Job");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-story]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.getAttribute("data-story") || "Job");
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setShow(window.scrollY > window.innerHeight * 0.8 && window.scrollY < max - window.innerHeight * 1.2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const idx = order.indexOf(active);

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-brand-3 via-brand to-violet" />
      <AnimatePresence>
        {show && (
          <motion.nav
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
            aria-label="Story progress"
          >
            <ol className="relative space-y-3 rounded-2xl border border-white/80 bg-white/70 px-3 py-4 shadow-[var(--shadow-soft)] backdrop-blur-xl">
              <div className="absolute bottom-6 left-[19px] top-6 w-px bg-slate-200" />
              <motion.div
                className="absolute bottom-6 left-[19px] top-6 w-px origin-top bg-brand"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: Math.max(0, idx) / (order.length - 1) }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              {order.map((o, i) => (
                <li key={o} className="relative flex items-center gap-2.5">
                  <span
                    className={cn(
                      "relative z-10 h-2.5 w-2.5 rounded-full border-2 transition-all duration-500",
                      i < idx ? "border-brand bg-brand" : i === idx ? "border-brand bg-white shadow-[0_0_0_4px_rgba(59,130,246,0.18)]" : "border-slate-300 bg-white"
                    )}
                  />
                  <span className={cn("text-[11px] font-medium transition-colors duration-300", i === idx ? "text-brand" : i < idx ? "text-slate-600" : "text-slate-400")}>
                    {o}
                  </span>
                </li>
              ))}
            </ol>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
