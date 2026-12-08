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

/** One word per headline in Bodoni Moda, upright (BRAND-BIBLE §8). */
export function Headline({ text, word, as = "h1" }: { text: string; word: string; as?: "h1" | "h2" }) {
  const i = text.indexOf(word);
  const Tag = as;
  if (i < 0) return <Tag className="headline">{text}</Tag>;
  return (
    <Tag className="headline">
      {text.slice(0, i)}
      <span className="kw">{word}</span>
      {text.slice(i + word.length)}
    </Tag>
  );
}
