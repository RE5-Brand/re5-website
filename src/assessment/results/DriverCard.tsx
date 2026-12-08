import React from "react";
import { DriverRead } from "../../../lib/assessment/types";
import { COPY, DRIVER_LINES, DRIVER_NAMES, DRIVER_TOOLS, TOOLS, UP_CLOSE } from "../../../lib/assessment/copy";
import { SunPoint } from "../components/Marks";

interface Props {
  driver: DriverRead;
  first: boolean;
  /** Finasteride, dutasteride or spironolactone, when the reader takes one: the He Shou Wu line under Tool 2. */
  hswDrugs: string[];
}

export function DriverCard({ driver, first, hswDrugs }: Props) {
  const tools = DRIVER_TOOLS[driver.key];
  const showHsw = driver.key === "hormonal" && hswDrugs.length > 0;
  return (
    <article className="glass driver-card">
      <header className="driver-head">
        <h3 className="driver-name">{DRIVER_NAMES[driver.key]}</h3>
        <span className="driver-count">{COPY.ticked(driver.ticked, driver.total)}</span>
        {first && <SunPoint />}
      </header>
      <p className="driver-line">{DRIVER_LINES[driver.key]}</p>
      <div className="driver-tools">
        <span className="label">{COPY.inYourGuide}</span>
        <ul>
          {tools.map((n) => (
            <li key={n}>
              Tool {n} · {TOOLS[n]}
              {n === 2 && showHsw && <p className="hsw">{COPY.hsw(hswDrugs.join(" and "))}</p>}
            </li>
          ))}
        </ul>
      </div>
      {UP_CLOSE.includes(driver.key) && <p className="driver-ch8">{COPY.chapter8}</p>}
    </article>
  );
}
