"use client";

import { useId, useState } from "react";
import { faqs } from "@/data/content";

/**
 * Accordion FAQ with answers always in the DOM (CSS-hidden when collapsed)
 * so FAQPage JSON-LD matches visible crawlable content.
 */
export default function FAQ({ items = faqs }: { items?: { q: string; a: string }[] }) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <div key={item.q}>
            <button
              type="button"
              id={buttonId}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span className="text-[16px] font-medium tracking-[-0.16px] text-white md:text-[20px]">
                {item.q}
              </span>
              <span className="text-[20px] text-slate" aria-hidden>
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={isOpen ? "block" : "hidden"}
            >
              <p className="max-w-3xl pb-5 text-[14px] leading-[1.45] text-slate md:text-[16px]">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
