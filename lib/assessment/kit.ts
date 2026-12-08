import { Reading } from "./types";

// Kit form capture. Fields as ruled (Self-Check-Rewrite-Plan-v1.md §2): the loudest drivers, sex, stage, route and the
// screen. No medicines and no individual answers ever leave the page.
// In local development nothing is posted: the payload goes to the console, so a test run never adds a subscriber.

const KIT_FORM_UID = "5fb651eb30";
const KIT_FORM_URL = `https://app.kit.com/forms/${KIT_FORM_UID}/subscriptions`;

export function kitFields(r: Reading): Record<string, string> {
  return {
    source: "selfcheck",
    driver_1: r.otherType ? "" : r.loud[0]?.key ?? "",
    driver_2: r.otherType ? "" : r.loud[1]?.key ?? "",
    driver_3: r.otherType ? "" : r.loud[2]?.key ?? "",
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

export function joinWaitlist(email: string): void {
  post(email, { waitlist: "yes" });
}
