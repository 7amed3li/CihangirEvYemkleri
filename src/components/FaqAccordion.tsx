"use client";

import { useId, useState } from "react";

export default function FaqAccordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState(0);
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div className="space-y-4">
      {items.map((faq, i) => {
        const isOpen = open === i;
        const buttonId = `faq-btn-${baseId}-${i}`;
        const panelId = `faq-panel-${baseId}-${i}`;
        return (
          <div
            key={faq.q}
            className={`rounded-2xl border bg-white text-start shadow-xs transition-colors duration-300 ${
              isOpen ? "border-[#C64C32]/50" : "border-[#C64C32]/15"
            }`}
          >
            <h2>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center justify-between gap-3 p-5 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C64C32]"
              >
                <span
                  className="text-sm font-bold text-[#253D2C] sm:text-base"
                  style={{ fontFamily: "var(--font-cairo)" }}
                >
                  {faq.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isOpen
                      ? "rotate-180 bg-[#C64C32] text-white"
                      : "bg-[#FFFAF0] text-[#C64C32]"
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                    <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
                  </svg>
                </span>
              </button>
            </h2>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="mx-5 border-t border-[#C64C32]/10 pb-5 pt-3 text-xs leading-relaxed text-[#596752] sm:text-sm">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
