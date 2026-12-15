"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Stage } from "@/content";

export default function Pipeline({
  id,
  stages,
  start,
  hint = false,
}: {
  id: string;
  stages: Stage[];
  start: number;
  hint?: boolean;
}) {
  const [open, setOpen] = useState(start);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = stages[open];

  function onKey(e: KeyboardEvent) {
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (open + 1) % stages.length
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (open - 1 + stages.length) % stages.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? stages.length - 1
              : null;
    if (next === null) return;
    e.preventDefault();
    setOpen(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="pipe">
      <div className="stages" role="tablist" aria-label="How it works, step by step" onKeyDown={onKey}>
        {stages.map((s, i) => (
          <button
            key={s.name}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === open}
            aria-controls={`${id}-panel`}
            tabIndex={i === open ? 0 : -1}
            className="stage"
            onClick={() => setOpen(i)}
          >
            <span className="i">{i + 1}</span>
            <span className="s">{s.name}</span>
          </button>
        ))}
      </div>

      <div className="panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${open}`} aria-live="polite">
        <div>
          <h3>{stage.name}</h3>
          <p>{stage.what}</p>
        </div>
        {stage.detail && <div className="d">{stage.detail}</div>}
      </div>
      {hint && <p className="hint">Select a step to see what happens there.</p>}
    </div>
  );
}
