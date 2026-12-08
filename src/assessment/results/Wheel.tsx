import React from "react";
import { DriverKey, DriverRead } from "../../../lib/assessment/types";
import { DRIVER_NAMES } from "../../../lib/assessment/copy";

// FIG 7.1 of the guide (v1.9; FIG 9.1 in v1.8): the 8 boxes with tick counts, and a small profile wheel shaded with the reader's answers.
// Each driver is its own sector, split into its own statements; nothing is added across drivers (BRAND-BIBLE §11).

const R0 = 26;
const R1 = 108;
const C = 130;

function arc(r0: number, r1: number, a0: number, a1: number): string {
  const p = (r: number, a: number) => `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;
  return `M ${p(r0, a0)} L ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
}

export function Wheel({ drivers, loud }: { drivers: DriverRead[]; loud: DriverKey[] }) {
  const step = (Math.PI * 2) / drivers.length;
  const gap = 0.035;
  return (
    <figure className="wheel">
      <svg viewBox="0 0 260 260" role="img" aria-label="Your ticks for each of the 8 drivers">
        {drivers.map((d, i) => {
          const a0 = -Math.PI / 2 + i * step + gap;
          const a1 = a0 + step - gap * 2;
          const band = (R1 - R0) / d.total;
          const isLoud = loud.includes(d.key);
          return (
            <g key={d.key}>
              {Array.from({ length: d.total }, (_, b) => {
                const filled = b < d.ticked;
                return (
                  <path
                    key={b}
                    d={arc(R0 + b * band + 1, R0 + (b + 1) * band - 1, a0, a1)}
                    className={filled ? (isLoud ? "seg seg-loud" : "seg seg-on") : "seg seg-off"}
                  />
                );
              })}
              <text
                x={C + (R1 + 13) * Math.cos(a0 + (a1 - a0) / 2)}
                y={C + (R1 + 13) * Math.sin(a0 + (a1 - a0) / 2)}
                className="seg-num"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="boxes">
        {drivers.map((d, i) => (
          <li key={d.key} className={loud.includes(d.key) ? "box-loud" : ""}>
            <span className="box-num">{i + 1}</span>
            <span className="box-name">{DRIVER_NAMES[d.key]}</span>
            <span className="box-count">
              {d.ticked}/{d.total}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
