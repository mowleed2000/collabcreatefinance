"use client";

import { useState } from "react";
import type { Faq } from "@/content/products";

export function FaqList({ items, idPrefix = "faq" }: { items: Faq[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const panelId = `${idPrefix}-${index}`;
        const expanded = open === index;
        return (
          <div className="faq-item" key={panelId}>
            <h3>
              <button
                type="button"
                id={`${panelId}-button`}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
              >
                <span>{item.q}</span>
                <span aria-hidden="true">{expanded ? "–" : "+"}</span>
              </button>
            </h3>
            <div
              className="faq-panel"
              id={panelId}
              role="region"
              aria-labelledby={`${panelId}-button`}
              hidden={!expanded}
            >
              {item.a.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
