import React from "react";
import { DriverRead } from "../../../lib/assessment/types";
import { COPY, DRIVER_DETAIL, DRIVER_NAMES, DRIVER_TOOLS, GATED_TOOLS, TOOLS } from "../../../lib/assessment/copy";

// 2026-12-17, his second notes: a light card, the count as a small ring, the tools by name with no number and no
// chapter. 2 or 3 sentences on what the driver does (his third note), then what to use; a gated tool carries its gate.

interface Props {
  driver: DriverRead;
  /** Finasteride, dutasteride or spironolactone, when the reader takes one: the He Shou Wu line. */
  hswDrugs: string[];
  /** On a base card for growth signalling: "the brake is working, the switch is next". */
  brake?: boolean;
}

function Ring({ driver }: { driver: DriverRead }) {
  const r = 17;
  const c = 2 * Math.PI * r;
  const share = driver.base ? 1 : driver.total ? driver.ticked / driver.total : 0;
  return (
    <div className="ring" aria-hidden="true">
      <svg viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={r} className="ring-track" />
        <circle
          cx="22"
          cy="22"
          r={r}
          className={driver.base ? "ring-fill ring-base" : "ring-fill"}
          strokeDasharray={`${(share * c).toFixed(1)} ${c.toFixed(1)}`}
          transform="rotate(-90 22 22)"
        />
      </svg>
      <span className="ring-text">{driver.base ? "base" : `${driver.ticked}/${driver.total}`}</span>
    </div>
  );
}

export function DriverCard({ driver, hswDrugs, brake }: Props) {
  const tools = DRIVER_TOOLS[driver.key];
  const showHsw = driver.key === "hormonal" && hswDrugs.length > 0;
  return (
    <article className={`card driver-card ${driver.base ? "driver-base" : "driver-loud"}`}>
      <header className="driver-head">
        <Ring driver={driver} />
        <div className="driver-title">
          <h3 className="driver-name">{DRIVER_NAMES[driver.key]}</h3>
          <div className="chips">
            <span className={driver.base ? "chip chip-base" : "chip chip-loud"}>{driver.base ? "Base" : "Loud"}</span>
            {!driver.base && driver.star && <span className="chip chip-quiet">1 line runs it</span>}
          </div>
        </div>
      </header>
      <p className="driver-line">{DRIVER_DETAIL[driver.key]}</p>
      {brake && driver.key === "growth_signalling" && <p className="note">{COPY.brake}</p>}
      <div className="label">{COPY.toolsFor}</div>
      <ul className="tool-chips">
        {tools.map((n) => (
          <li key={n} className={n === 2 && showHsw ? "tool-chip tool-out" : "tool-chip"}>
            {TOOLS[n]}
            {GATED_TOOLS[n] && !(n === 2 && showHsw) && <span className="chip-note">{GATED_TOOLS[n]}</span>}
          </li>
        ))}
      </ul>
      {showHsw && <p className="note">{COPY.hsw(hswDrugs.join(" and "))}</p>}
    </article>
  );
}
