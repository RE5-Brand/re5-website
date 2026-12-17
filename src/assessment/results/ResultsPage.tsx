import React, { useState } from "react";
import { DriverRead, Reading } from "../../../lib/assessment/types";
import { COPY, DRIVER_NAMES, DRIVER_TOOLS, GATED_TOOLS, SCREEN_CARDS, SCREEN_ORDER, TOOLS } from "../../../lib/assessment/copy";
import { joinWaitlist, Product } from "../../../lib/assessment/kit";
import { trackEvent } from "../../../lib/assessment/analytics";
import { stagePhoto } from "../stagePhotos";
import { DriverCard } from "./DriverCard";
import { Wheel } from "./Wheel";
import guideCover from "../brand/guide-cover.jpg";
import book3Cover from "../brand/book3-cover.jpg";
import masterclassShot from "../brand/masterclass.jpg";

// Batch 2, as ruled 2026-11-04, rebuilt from his second notes of 2026-12-17: a dashboard on a light ground. The chart
// first, then the levels of all 8, then the loudest drivers with their tools by name, the stage, the guide (what it
// holds, never a chapter), and an end that sells the RE5 Masterclass and Book 3. The founding 20 is gone from here.
// A possible other type (scarring, patches, pulling, a sudden shed) shows beside the drivers, never in their place.

/** The founder video (GTM §4.2), hidden until the shoot. Set the URL to show it. */
const FOUNDER_VIDEO_URL: string | null = null;

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function status(d: DriverRead, loud: string[]): { text: string; cls: string } {
  if (d.base) return { text: "Base", cls: "chip-base" };
  if (loud.includes(d.key)) return { text: "Loud", cls: "chip-loud" };
  if (d.ticked >= 2 || d.star) return { text: "Running", cls: "chip-run" };
  if (d.ticked === 1) return { text: "Low", cls: "chip-low" };
  return { text: "Quiet", cls: "chip-quiet" };
}

export function ResultsPage({ reading: r, email }: { reading: Reading; email: string }) {
  const [joined, setJoined] = useState<Product[]>([]);
  const screens = SCREEN_ORDER.filter((s) => r.screens.includes(s));
  const baseDrivers = r.drivers.filter((d) => d.base);
  const loudKeys = r.loud.map((d) => d.key as string);
  const hasProfile = r.loud.length > 0 || baseDrivers.length > 0;
  const quiet = !hasProfile;
  const lead = r.loud[0]?.key ?? r.base[0];
  const leadName = r.loud[0] ? DRIVER_NAMES[r.loud[0].key] : baseDrivers[0] ? DRIVER_NAMES[baseDrivers[0].key] : "None";
  const running = r.drivers.filter((d) => d.base || loudKeys.includes(d.key) || d.ticked >= 2 || d.star).length;

  // His third note: the first step names 1 ungated tool for each of the loudest drivers, never He Shou Wu. With fewer
  // than 2 loud drivers, the base fills the second place.
  const firstTools: { driver: string; tool: number }[] = [];
  for (const k of [...r.loud.map((d) => d.key), ...r.base]) {
    const tool = DRIVER_TOOLS[k].find((n) => !GATED_TOOLS[n]);
    if (tool && firstTools.length < 2 && !firstTools.some((t) => t.tool === tool)) firstTools.push({ driver: DRIVER_NAMES[k], tool });
  }
  const start2 = quiet ? (r.otherType ? COPY.start2Other : COPY.start2Quiet) : COPY.start2;

  const join = (p: Product) => {
    const next = Array.from(new Set([...joined, p]));
    joinWaitlist(email, next);
    trackEvent("waitlist_joined", { product: p });
    setJoined(next);
  };

  const stageIndex = r.stage
    ? r.stage.scale === "Norwood"
      ? ROMAN.indexOf(r.stage.level)
      : r.stage.level === "none"
        ? 0
        : ROMAN.indexOf(r.stage.level) + 1
    : -1;
  const stageSteps = r.stage?.scale === "Norwood" ? ROMAN : ["0", "I", "II", "III"];
  const stageImg = r.stage
    ? r.stage.scale === "Norwood"
      ? stagePhoto("Q03_SCALE_M", `NW${stageIndex + 1}`)
      : stagePhoto("Q03_SCALE_F", `LW${stageIndex}`)
    : null;

  const notes: { label: string; body: React.ReactNode; tone?: "warn" }[] = [];
  if (r.under18) notes.push({ label: "Under 18", body: quiet ? COPY.under18Other : COPY.under18, tone: "warn" });
  if (r.testosterone) notes.push({ label: COPY.testosteroneLabel, body: COPY.testosterone, tone: "warn" });
  if (r.anabolic) notes.push({ label: COPY.anabolicLabel, body: COPY.anabolic, tone: "warn" });
  if (r.booster) notes.push({ label: "A testosterone booster", body: COPY.booster });
  if (r.shedOnPattern)
    notes.push({
      label: "A shed on top",
      body: (
        <>
          <strong>{SCREEN_CARDS.shed.title}</strong> {SCREEN_CARDS.shed.body} {COPY.shedOnPattern}
        </>
      ),
    });
  if (r.shedAtFirst) notes.push({ label: COPY.shedAtFirstLabel, body: COPY.shedAtFirst });

  return (
    <div className="result dash">
      <header className="dash-head">
        <div className="eyebrow">Self-check report · {today()}</div>
        <h1 className="dash-title">{COPY.title}</h1>
        <p className="dash-sub">{COPY.subtitle}</p>
      </header>

      {/* 1 · The chart first (his note) */}
      <section className="card map-card">
        <div className="card-head">
          <span className="label">Your driver map</span>
          <span className="legend" aria-hidden="true">
            <i className="lg lg-loud" />
            Loud <i className="lg lg-base" />
            Base <i className="lg lg-on" />
            Ticked
          </span>
        </div>
        <div className="map-grid">
          <Wheel
            drivers={r.drivers}
            loud={r.loud.map((d) => d.key)}
            centre={String(running)}
            centreLabel={running === 1 ? "driver running" : "drivers running"}
          />
          <div className="kpis">
            <div className="kpi">
              <span className="kpi-label">Loudest</span>
              <span className="kpi-value">{leadName}</span>
            </div>
            <div className="kpi">
              <span className="kpi-label">Base</span>
              <span className="kpi-value small">{baseDrivers.length ? baseDrivers.map((d) => DRIVER_NAMES[d.key]).join(" + ") : "None"}</span>
            </div>
            <div className="kpi">
              <span className="kpi-label">Stage</span>
              <span className="kpi-value">
                {r.stage ? `${r.stage.scale} ${r.stage.level === "none" ? "0" : r.stage.level}` : "Not sure"}
              </span>
            </div>
          </div>
        </div>

        {/* 2 · All 8, like a lab panel: a bar per driver and a status */}
        <ol className="levels">
          {r.drivers.map((d, i) => {
            const st = status(d, loudKeys);
            const bands = d.base || d.total === 0 ? 1 : d.total;
            return (
              <li key={d.key} className={st.cls === "chip-quiet" ? "level dim" : "level"}>
                <span className="level-num">{i + 1}</span>
                <span className="level-name">{DRIVER_NAMES[d.key]}</span>
                <span className="level-bar" aria-hidden="true">
                  {Array.from({ length: bands }, (_, b) => (
                    <i key={b} className={d.base ? "on base" : b < d.ticked ? (st.cls === "chip-loud" ? "on loud" : "on") : ""} />
                  ))}
                </span>
                <span className={`chip ${st.cls}`}>{st.text}</span>
              </li>
            );
          })}
        </ol>
        {r.profileLine && <p className="profile-line">{r.profileLine}</p>}
      </section>

      {/* A possible other type, beside the drivers, near the top */}
      {r.otherType && (
        <section className="card alert">
          <div className="label">{COPY.otherLabel}</div>
          {screens.map((s) => (
            <div key={s} className="alert-item">
              <h3>{SCREEN_CARDS[s].title}</h3>
              <p>{SCREEN_CARDS[s].body}</p>
            </div>
          ))}
          <p className="alert-foot">{COPY.otherBody}</p>
        </section>
      )}

      {notes.map((n) => (
        <section key={n.label} className={n.tone === "warn" ? "card alert" : "card alert alert-soft"}>
          <div className="label">{n.label}</div>
          <p>{n.body}</p>
        </section>
      ))}

      {/* 3 · The loudest, then the base */}
      {quiet ? (
        <section className="card">
          <p className="body">{COPY.quiet}</p>
        </section>
      ) : (
        <>
          {r.loud.length > 0 && (
            <>
              <h2 className="section-title">{baseDrivers.length > 0 ? COPY.loudOnBase : COPY.loudLabel}</h2>
              <div className="driver-grid">
                {r.loud.map((d) => (
                  <DriverCard key={d.key} driver={d} hswDrugs={r.hswDrugs} />
                ))}
              </div>
            </>
          )}
          {baseDrivers.length > 0 && (
            <>
              <h2 className="section-title">{COPY.baseLabel}</h2>
              <p className="section-sub">{COPY.baseBody(baseDrivers.length)}</p>
              <div className="driver-grid">
                {baseDrivers.map((d) => (
                  <DriverCard key={d.key} driver={d} hswDrugs={r.hswDrugs} brake={r.brakeNoRegrowth} />
                ))}
              </div>
            </>
          )}
          {r.loud.length === 0 && !r.profileLine && <p className="section-sub">{COPY.quietBase}</p>}
          <div className="everyone">
            <span className="label">{COPY.everyoneLabel}</span>
            <span className="tool-chip">{TOOLS[COPY.everyoneTool]}</span>
          </div>
        </>
      )}

      {/* 4 · The stage, as a gauge */}
      {r.stage && (
        <section className="card stage-card">
          <div className="card-head">
            <span className="label">Your stage · {r.stage.scale}</span>
            <span className="label">Marked {today()}</span>
          </div>
          <div className="stage-row">
            {stageImg && <img className="stage-img" src={stageImg} alt={`${r.stage.scale} stage ${r.stage.level}, seen from above`} />}
            <div className="stage-body">
              <div className="gauge" aria-hidden="true">
                {stageSteps.map((s, i) => (
                  <span key={s} className={i === stageIndex ? "g now" : i < stageIndex ? "g past" : "g"}>
                    {s}
                  </span>
                ))}
              </div>
              <p className="stage-note">{COPY.stageNote}</p>
            </div>
          </div>
          {r.stage.pastIII && <p className="note">{COPY.ceiling}</p>}
        </section>
      )}

      {/* 5 · The guide: what it holds, never where to look */}
      <section className="card guide-card">
        <div className="guide-row">
          <img className="guide-cover" src={guideCover} alt="The Hair Loss Kickstart Guide, cover" />
          <div>
            <div className="label">Free · by email</div>
            <h2 className="guide-title">{COPY.guideOnWay(email)}</h2>
          </div>
        </div>
        <ul className="checks">
          {COPY.guideInside.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="label steps-label">{COPY.startTitle}</div>
        <ol className="stepper">
          <li className="done">
            <span className="step-dot">✓</span>
            <span>
              {COPY.start1} <em className="done-tag">{COPY.start1Done}</em>
            </span>
          </li>
          <li>
            <span className="step-dot">2</span>
            <span>
              {start2}
              {!quiet && (
                <ul className="tool-chips start-tools">
                  {firstTools.map((t) => (
                    <li key={t.tool} className="tool-chip">
                      {TOOLS[t.tool]}
                      <small>{t.driver}</small>
                    </li>
                  ))}
                </ul>
              )}
            </span>
          </li>
          <li>
            <span className="step-dot">3</span>
            <span>{COPY.start3}</span>
          </li>
        </ol>
      </section>

      {/* 6 · The offer: the Masterclass and Book 3 (his note). Not shown under 18 or with no profile. */}
      {!quiet && !r.under18 && (
        <section className="offer">
          <div className="eyebrow">{COPY.offerEyebrow}</div>
          <h2 className="section-title">{COPY.offerTitle}</h2>
          <p className="section-sub">{COPY.offerBody}</p>
          <div className="offer-grid">
            {(
              [
                ["masterclass", COPY.masterclass, masterclassShot],
                ["book3", COPY.book3, book3Cover],
              ] as const
            ).map(([key, o, img]) => (
              <article key={key} className={`card product ${key === "masterclass" ? "product-lead" : ""}`}>
                <div className={`product-img product-img-${key}`}>
                  <img src={img} alt="" />
                </div>
                <div className="product-body">
                  <span className="chip chip-loud">{o.tag}</span>
                  <h3 className="product-name">{o.name}</h3>
                  <ul className="checks">
                    {o.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <div className="price">
                    <span className="price-num">{o.price}</span> <span className="price-per">{o.per}</span>
                    <div className="price-note">{o.priceNote}</div>
                  </div>
                  {joined.includes(key) ? (
                    <div className="joined">
                      <strong>{COPY.waitlistDoneTitle}</strong> {COPY.waitlistDoneBody(o.name)}
                    </div>
                  ) : (
                    <button className={key === "masterclass" ? "pill pill-sun" : "pill pill-ink"} onClick={() => join(key)}>
                      {o.button}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="fine">{COPY.offerNote}</p>
        </section>
      )}

      {/* 7 · From Solomon, hidden until the founder video exists */}
      {FOUNDER_VIDEO_URL && (
        <div className="video">
          <div className="label">From Solomon · 4 minutes</div>
          <video controls src={FOUNDER_VIDEO_URL} />
        </div>
      )}

      <p className="footer-line">{COPY.footer}</p>
    </div>
  );
}
