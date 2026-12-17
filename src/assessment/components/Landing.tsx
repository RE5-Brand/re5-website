import React from "react";
import heroMan from "../brand/hero-man.jpg";
import guideCover from "../brand/guide-cover.jpg";

// 2026-12-17, his second notes: the old opening was hard to read. Now a hair photo on a clean light ground, 3 drivers
// pinned on it (the words on a person teach: these act at the follicle), then 1 card with the title, 1 line and 1
// button, and a row of 3 facts. Pattern from the health-tech research (Funnel/Website/selfcheck-design-research-v1.md):
// Nutrafol's photo with thin data lines, Function's stat row.
// Photo: man-back-studio-white.jpg, Unsplash Licence, Design/Brand Guide Glass/photos/stock/LEDGER.json.

const PINS = [
  { name: "Hormonal", line: "DHT at the follicle", x: 50, y: 17, side: "right" },
  { name: "Scalp surface", line: "Oil, pH and yeast", x: 46, y: 33, side: "left" },
  { name: "Growth signalling", line: "The go switch", x: 54, y: 47, side: "right" },
] as const;

export function Landing({ onStart }: { onStart: () => void }) {
  return (
    <section className="landing">
      <figure className="hero">
        <img className="hero-photo" src={heroMan} alt="" />
        <div className="hero-scan" aria-hidden="true" />
        {PINS.map((p) => (
          <div key={p.name} className={`pin pin-${p.side}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden="true">
            <span className="pin-dot" />
            <span className="pin-rule" />
            <span className="pin-tag">
              <span className="pin-name">{p.name}</span>
              <span className="pin-line">{p.line}</span>
            </span>
          </div>
        ))}
        <div className="hero-chip" aria-hidden="true">
          <span className="chip-num">8</span> drivers decide whether a follicle shrinks or grows
        </div>
      </figure>

      <div className="landing-card">
        <div className="eyebrow">Free hair self-check</div>
        <h1 className="landing-title">Find out what is driving your hair loss.</h1>
        <p className="landing-line">Most people run 3 or 4 drivers at once. Find yours in 4 minutes.</p>
        <button className="pill pill-sun" onClick={onStart}>
          Start the self-check
        </button>

        <dl className="stats">
          <div>
            <dt>4 min</dt>
            <dd>13 short screens</dd>
          </div>
          <div>
            <dt>8</dt>
            <dd>drivers mapped</dd>
          </div>
          <div>
            <dt>Free</dt>
            <dd>report and guide</dd>
          </div>
        </dl>

        <div className="you-get">
          <div className="you-get-text">
            <div className="label">At the end</div>
            <ul className="get-list">
              <li>Your driver map</li>
              <li>Your stage, marked and dated</li>
              <li>The Hair Loss Kickstart Guide, free</li>
            </ul>
          </div>
          <img className="you-get-cover" src={guideCover} alt="The Hair Loss Kickstart Guide, cover" />
        </div>

        <p className="fine">For pattern loss, in men and women. A self-check, never a diagnosis.</p>
      </div>
    </section>
  );
}
