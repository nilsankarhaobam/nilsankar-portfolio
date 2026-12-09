"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function ExpandableExperimentSection({ icon, title, description, children }) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby={`${id}-title`} className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
      <div className="rounded-2xl border border-[#1683AE]/40 bg-base-200">
        <h2 aria-labelledby={`${id}-title`}>
          <button type="button" aria-expanded={expanded} aria-controls={`${id}-panel`} aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} onClick={() => setExpanded((open) => !open)} className="flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-2xl px-4 py-4 text-center hover:bg-[#1683AE]/10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sky-400 motion-safe:transition-colors sm:px-6">
            <span aria-hidden="true" className="mb-0.5 text-sky-400">{icon}</span>
            <span id={`${id}-title`} className="text-xl font-semibold text-base-content">{title}</span>
            <span id={`${id}-description`} className="text-sm font-normal text-base-content/75">{description}</span>
            <span aria-hidden="true" className="mt-1 text-xs font-medium text-sky-300">{expanded ? "Click to collapse" : "Click to experiment"}</span>
            <motion.span aria-hidden="true" initial={false} animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.25 }} className="text-sky-400">
              <ChevronDown size={18} />
            </motion.span>
          </button>
        </h2>

        <motion.div id={`${id}-panel`} inert={!expanded} initial={false} animate={{ gridTemplateRows: expanded ? "1fr" : "0fr", opacity: expanded ? 1 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeInOut" }} className="grid">
          <div className="min-h-0 overflow-hidden">
            <div className="border-t border-[#1683AE]/25 px-3 py-4 sm:px-6 sm:py-5">
              {children}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
