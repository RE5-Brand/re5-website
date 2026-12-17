import React from "react";
import wordmarkInk from "../marks/wordmark-ink.svg";
import wordmarkWhite from "../marks/wordmark-white.svg";
import sheng from "../marks/sheng.svg";

// Marks come from the brand builder (Design/Brand Guide Glass/build_guide.py: logo(), brush()), never redrawn.
// Ink with the flat vermilion sun on Paper; white with the lit sun on fields (BRAND-BIBLE §3, §4).

export function Wordmark({ white = false }: { white?: boolean }) {
  return <img className="wordmark" src={white ? wordmarkWhite : wordmarkInk} alt="sůnh" />;
}

/** The 生 seal, glass cut, once per field surface, bottom right (BRAND-BIBLE §4). */
export function Seal() {
  return (
    <div className="seal seal-glass" aria-hidden="true">
      <img src={sheng} alt="" />
    </div>
  );
}

/** The sun point: the lit disc loose in a glass ring, one per surface (BRAND-BIBLE §3). */
export function SunPoint() {
  return <span className="sunpt" aria-hidden="true" />;
}

/** A headline: plain text in 1 font. */
export function Headline({ text, as = "h1" }: { text: string; as?: "h1" | "h2" }) {
  // 1 font in a title, no serif or italic keyword (BRAND-BIBLE v3.4, and his note of 2026-12-17).
  const Tag = as;
  return <Tag className="headline">{text}</Tag>;
}
