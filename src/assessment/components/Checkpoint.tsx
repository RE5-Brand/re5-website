import React from "react";
import { GUIDE } from "../../../lib/assessment/copy";

// Batch 3 §3–4, as ruled 2026-11-04.
const CHECKPOINTS = {
  1: {
    done: "Part 1 done.",
    summary: "You’ve marked your stage and ruled the other types in or out.",
    next: "Next · Tick what’s true.",
    body:
      `6 screens, about 2 minutes. These are the statements from chapter ${GUIDE.ch.find} of the guide. Tick every one that’s true for you. “None of these” is a fine answer.`,
  },
  2: {
    done: "Part 2 done.",
    summary: "Your drivers are counted.",
    next: "Last · What you take.",
    body:
      "2 screens, under a minute. What you take now changes what your result can safely tell you. It stays on this page and is never stored.",
  },
};

export function Checkpoint({ afterPart, onContinue }: { afterPart: 1 | 2; onContinue: () => void }) {
  const c = CHECKPOINTS[afterPart];
  return (
    <section className="checkpoint">
      <p className="checkpoint-done">
        <span className="check" aria-hidden="true">✓</span> <strong>{c.done}</strong> {c.summary}
      </p>
      <div className="frost">
        <h2 className="question-title">{c.next}</h2>
        <p className="body">{c.body}</p>
      </div>
      <button className="pill pill-ink" onClick={onContinue}>
        Continue
      </button>
    </section>
  );
}
