import React from "react";
import { Question } from "../../../lib/assessment/types";
import { PART_NAMES } from "../../../lib/assessment/questions";

export function ProgressBar({ questions, current }: { questions: Question[]; current: Question }) {
  const inPart = questions.filter((q) => q.part === current.part);
  const pos = inPart.findIndex((q) => q.id === current.id) + 1;
  const pct = (pos / inPart.length) * 100;
  return (
    <div className="progress">
      <div className="progress-meta">
        <span>
          Part {current.part} of 3 · {PART_NAMES[current.part]}
        </span>
        <span>
          {pos} / {inPart.length}
        </span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
