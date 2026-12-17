import React from "react";
import { DriverKey, DriverRead } from "../../../lib/assessment/types";

// FIG 7.1 of the guide: the profile wheel shaded with the reader's answers. Each driver is its own sector, split into
// its own statements; nothing is added across drivers (BRAND-BIBLE §11). A base driver is 1 solid sector.
// 2026-12-17, his second notes: on a light card at the top of the result, the first thing the reader sees.

const R0 = 42;
const R1 = 106;
const C = 130;

function arc(r0: number, r1: number, a0: number, a1: number): string {
  const p = (r: number, a: number) => `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;
  return `M ${p(r0, a0)} L ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
}

export function Wheel({ drivers, loud, centre, centreLabel }: { drivers: DriverRead[]; loud: DriverKey[]; centre: string; centreLabel: string }) {
  const step = (Math.PI * 2) / drivers.length;
  const gap = 0.03;
  return (
    <figure className="wheel">
      <svg viewBox="0 0 260 260" role="img" aria-label="Your ticks for each of the 8 drivers">
        <circle cx={C} cy={C} r={R1 + 2} className="wheel-rim" />
        {drivers.map((d, i) => {
          const a0 = -Math.PI / 2 + i * step + gap;
          const a1 = a0 + step - gap * 2;
          const bands = d.base || d.total === 0 ? 1 : d.total;
          const band = (R1 - R0) / bands;
          const isLoud = loud.includes(d.key);
          return (
            <g key={d.key}>
              {Array.from({ length: bands }, (_, b) => {
                const filled = b < d.ticked;
                const cls = d.base ? "seg seg-base" : filled ? (isLoud ? "seg seg-loud" : "seg seg-on") : "seg seg-off";
                return <path key={b} d={arc(R0 + b * band + 1, R0 + (b + 1) * band - 1, a0, a1)} className={cls} />;
              })}
              <text
                x={C + (R1 + 14) * Math.cos(a0 + (a1 - a0) / 2)}
                y={C + (R1 + 14) * Math.sin(a0 + (a1 - a0) / 2)}
                className={isLoud || d.base ? "seg-num seg-num-on" : "seg-num"}
                textAnchor="middle"
                dominantBaseline="central"
              >
                {i + 1}
              </text>
            </g>
          );
        })}
        <circle cx={C} cy={C} r={R0 - 3} className="wheel-hub" />
        <text x={C} y={C - 5} className="wheel-centre" textAnchor="middle" dominantBaseline="central">
          {centre}
        </text>
        <text x={C} y={C + 14} className="wheel-centre-label" textAnchor="middle" dominantBaseline="central">
          {centreLabel}
        </text>
      </svg>
    </figure>
  );
}
