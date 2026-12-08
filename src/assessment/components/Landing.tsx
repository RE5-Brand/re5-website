import React from "react";
import { Headline, Seal } from "./Marks";
import { GUIDE } from "../../../lib/assessment/copy";

// Batch 3 §1, as ruled 2026-11-04. The hero on Solar: the lockup, the title, the quiz pill (BRAND-BIBLE §9).

export function Landing({ onStart }: { onStart: () => void }) {
  return (
    <section className="landing">
      <Headline text="Find your drivers." word="drivers" />

      <p className="lede">
        8 things decide whether a follicle shrinks or grows. Almost nobody has one. Most people run 3 or 4 at once, and
        they feed each other, which is why a single product so rarely moves the mirror.
      </p>
      <p className="lede">
        I paid $1,500 for 2 rounds of PRP before I knew which of mine were running. This takes 4 minutes.
      </p>

      <div className="glass landing-card">
        <div className="label">What you get at the end</div>
        <ul className="get-list">
          <li>Your 2 loudest drivers, counted from what you tick</li>
          <li>The 2 pages in the guide for each one</li>
          <li>Your stage, marked and dated</li>
          <li>The Hair Loss Kickstart Guide by email, free: {GUIDE.chapters} chapters, 12 tools at 2 pages each</li>
        </ul>
      </div>

      <button className="pill pill-light" onClick={onStart}>
        Start the self-check
      </button>

      <div className="mono-line">13 screens · under 4 minutes · free</div>
      <p className="fine">For pattern loss, in men and women. A self-check, never a diagnosis.</p>

      <Seal />
    </section>
  );
}
