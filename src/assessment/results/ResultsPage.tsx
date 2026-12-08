import React, { useState } from "react";
import { Reading } from "../../../lib/assessment/types";
import { COPY, DRIVER_TOOLS, SCREEN_CARDS, SCREEN_ORDER, toolsPhrase } from "../../../lib/assessment/copy";
import { joinWaitlist } from "../../../lib/assessment/kit";
import { trackEvent } from "../../../lib/assessment/analytics";
import { Headline, Seal } from "../components/Marks";
import { DriverCard } from "./DriverCard";
import { Wheel } from "./Wheel";

// Batch 2, as ruled 2026-11-04. Blocks top to bottom; a block that does not apply does not show.
// When the answers point to another type (scarring, patches, pulling, a sudden shed with no slow loss before it),
// no drivers, no stage and no offer show: the advice instead.

/** The founder video (GTM §4.2), hidden until the shoot. Set the URL to show it. */
const FOUNDER_VIDEO_URL: string | null = null;

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export function ResultsPage({ reading: r, email }: { reading: Reading; email: string }) {
  const [joined, setJoined] = useState(false);
  const screens = SCREEN_ORDER.filter((s) => r.screens.includes(s));
  const quiet = !r.otherType && r.loud.length === 0;
  const loudTools = r.loud[0] ? toolsPhrase(DRIVER_TOOLS[r.loud[0].key]) : "";

  const step2 = r.otherType ? COPY.step2Other : quiet ? COPY.step2Quiet : COPY.step2(loudTools);

  return (
    <div className="result">
      {/* 1 · Title, and 2 · the screens, on Paper */}
      <section className="result-paper">
        <Headline text={r.otherType ? COPY.otherTitle : COPY.title} word={r.otherType ? "different" : COPY.titleWord} />
        {!r.otherType && <p className="lede-ink">{COPY.subtitle}</p>}

        {r.otherType &&
          screens.map((s) => (
            <article key={s} className="frost screen-card">
              <div className="label">Check this first</div>
              <h3>{SCREEN_CARDS[s].title}</h3>
              <p>{SCREEN_CARDS[s].body}</p>
            </article>
          ))}
        {r.otherType && <p className="body">{COPY.otherBody}</p>}

        {r.under18 && (
          <article className="frost screen-card">
            <div className="label">Under 18</div>
            <p>{r.otherType || quiet ? COPY.under18Other : COPY.under18}</p>
          </article>
        )}
        {r.testosterone && (
          <article className="frost screen-card">
            <div className="label">Prescribed testosterone or hormone therapy</div>
            <p>{COPY.testosterone}</p>
          </article>
        )}
        {r.booster && (
          <article className="frost screen-card">
            <div className="label">A testosterone booster</div>
            <p>{COPY.booster}</p>
          </article>
        )}
        {!r.otherType && r.shedOnPattern && (
          <article className="frost screen-card">
            <div className="label">A shed on top</div>
            <h3>{SCREEN_CARDS.shed.title}</h3>
            <p>{SCREEN_CARDS.shed.body}</p>
            <p>{COPY.shedOnPattern}</p>
          </article>
        )}
      </section>

      {/* 3 · The loudest drivers, on Teal; or 4 · the quiet result */}
      {!r.otherType && !quiet && (
        <section className="result-teal">
          <div className="label label-light">{COPY.loudLabel}</div>
          <div className="driver-cards">
            {r.loud.map((d, i) => (
              <DriverCard key={d.key} driver={d} first={i === 0} hswDrugs={r.hswDrugs} />
            ))}
          </div>
          {r.profileLine && <p className="profile-line">{r.profileLine}</p>}
          <p className="everyone">{COPY.everyone}</p>
          <Wheel drivers={r.drivers} loud={r.loud.map((d) => d.key)} />
          <Seal />
        </section>
      )}

      <section className="result-paper">
        {quiet && (
          <article className="frost">
            <p className="body">{COPY.quiet}</p>
          </article>
        )}

        {/* 5 · Your stage */}
        {!r.otherType && r.stage && (
          <div className="stage">
            <div className="mine">
              <span>MINE</span> · <span>STAGE {r.stage.scale.toUpperCase()} {r.stage.level === "none" ? "· NO LOSS YET" : r.stage.level}</span> ·{" "}
              <span>DATE {today()}</span>
            </div>
            <p className="body">{COPY.stageNote}</p>
            {r.stage.pastIII && <p className="body">{COPY.ceiling}</p>}
          </div>
        )}

        {/* 6 · Your guide */}
        <div className="guide-block">
          <h2 className="subhead">{COPY.guideOnWay(email)}</h2>
          <div className="frost">
            <div className="label">{COPY.shortcutTitle}</div>
            <ol className="steps">
              <li>
                <s>{COPY.step1}</s> {COPY.step1Done}
              </li>
              <li>{step2}</li>
              <li>{COPY.step3}</li>
            </ol>
          </div>
        </div>

        {/* 7 · The offer (ruling 2A): the waitlist, no price. Not shown with no profile (the quiet result) or under 18. */}
        {!r.otherType && !quiet && !r.under18 && (
          <div className="offer">
            <h2 className="subhead">{COPY.offerTitle}</h2>
            <p className="body">{COPY.offerBody}</p>
            <div className="frost">
              <h3>{COPY.foundingTitle}</h3>
              <p className="body">{COPY.foundingBody}</p>
              {joined ? (
                <div className="joined">
                  <strong>{COPY.waitlistDoneTitle}</strong> {COPY.waitlistDoneBody}
                </div>
              ) : (
                <>
                  <button
                    className="pill pill-ink"
                    onClick={() => {
                      joinWaitlist(email);
                      trackEvent("waitlist_joined");
                      setJoined(true);
                    }}
                  >
                    {COPY.waitlistButton}
                  </button>
                  <p className="fine">{COPY.waitlistNote}</p>
                </>
              )}
            </div>
          </div>
        )}

        {/* 8 · From Solomon, hidden until the founder video exists */}
        {FOUNDER_VIDEO_URL && (
          <div className="video">
            <div className="label">From Solomon · 4 minutes</div>
            <video controls src={FOUNDER_VIDEO_URL} />
          </div>
        )}

        <p className="footer-line">{COPY.footer}</p>
      </section>
    </div>
  );
}
