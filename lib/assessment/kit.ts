import { Reading } from "./types";

// Kit form capture. Fields as ruled (Self-Check-Rewrite-Plan-v1.md §2): the loudest drivers, sex, stage, route and the
// screen. No medicines and no individual answers ever leave the page.
// From the accuracy pass (2026-12-17): `base` carries the base drivers. driver_1 to driver_3 are the profile on top of it;
// when nothing else is loud and the base holds hormonal, driver_1 is hormonal, as the result page reads it
// (hormonal-dominant), so E0 names Tools 1 and 2 and never sends the quiet version to a man with pattern loss.
// From his notes of 2026-12-17 the drivers are sent for every reader, and `screen` names a possible other type beside them.
// In local development nothing is posted: the payload goes to the console, so a test run never adds a subscriber.

const KIT_FORM_UID = "5fb651eb30";
const KIT_FORM_URL = `https://app.kit.com/forms/${KIT_FORM_UID}/subscriptions`;

export function kitFields(r: Reading): Record<string, string> {
  const profile = r.loud.map((d) => d.key as string);
  if (profile.length === 0 && r.base.includes("hormonal")) profile.push("hormonal");
  return {
    source: "selfcheck",
    driver_1: profile[0] ?? "",
    driver_2: profile[1] ?? "",
    driver_3: profile[2] ?? "",
    base: r.base.join(","),
    sex: r.sex,
    stage: r.stage ? r.stage.band : "unsure",
    route: r.route ?? "",
    screen: r.screens.length ? r.screens.join(",") : "none",
  };
}

function post(email: string, fields: Record<string, string>): void {
  const payload = { email_address: email, fields };
  if (import.meta.env?.DEV) {
    console.info("[kit] not sent in development", payload);
    return;
  }
  fetch(KIT_FORM_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  }).catch(() => {
    // silent: never block the reader
  });
}

export function subscribeToKit(email: string, r: Reading): void {
  post(email, kitFields(r));
}

/** 2026-12-17: the result page offers 2 waitlists. `waitlist` stays "yes" as before; the new field `interest` says which:
 *  "masterclass", "book3", or both, comma-separated. Kit needs the `interest` field created before this goes live. */
export type Product = "masterclass" | "book3";
export function joinWaitlist(email: string, products: Product[]): void {
  post(email, { waitlist: "yes", interest: products.join(",") });
}
