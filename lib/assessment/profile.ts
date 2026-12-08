import { Answers, DriverKey, DriverRead, Reading, ScreenKey, Sex, StageRead } from "./types";
import { NONE, QUESTIONS, STATEMENTS_PER_DRIVER } from "./questions";
import { PROFILE_LINES } from "./copy";

// How the answers are read (batch 1, "How it adds up", as ruled 2026-11-04):
// each driver counts the chapter 9 lines ticked, each line once at most. 2 or more means it is probably running.
// The profile is the top 2, or 3 on a tie: tick count first, then the share of that driver's lines ticked,
// then the guide's order (the 4 up close first). Nothing is ever summed across drivers.

/** The ch 7 table order, used for display. */
export const DRIVER_ORDER: DriverKey[] = [
  "hormonal",
  "inflammatory",
  "oxidative",
  "vascular",
  "nutritional",
  "structural",
  "growth_signalling",
  "scalp_surface",
];

/** The tie-break order: the 4 drivers up close in ch 8, then the 4 amplifiers. */
const GUIDE_ORDER: DriverKey[] = [
  "hormonal",
  "growth_signalling",
  "nutritional",
  "scalp_surface",
  "inflammatory",
  "oxidative",
  "vascular",
  "structural",
];

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII"];
const HSW_DRUGS = ["finasteride", "dutasteride", "spironolactone"];

function list(answers: Answers, id: string): string[] {
  const v = answers[id];
  return Array.isArray(v) ? v.filter((x) => x !== NONE) : [];
}

function one(answers: Answers, id: string): string | null {
  const v = answers[id];
  return typeof v === "string" ? v : null;
}

export function readStage(answers: Answers, sex: Sex): StageRead | null {
  if (sex === "M") {
    const a = one(answers, "Q03_SCALE_M");
    const m = a?.match(/^NW([1-7])$/);
    if (!m) return null;
    const n = Number(m[1]);
    return { scale: "Norwood", level: ROMAN[n], band: n <= 2 ? "early" : n <= 4 ? "mid" : "late", pastIII: n >= 4 };
  }
  const a = one(answers, "Q03_SCALE_F");
  const m = a?.match(/^LW([0-3])$/);
  if (!m) return null;
  const n = Number(m[1]);
  return { scale: "Ludwig", level: n === 0 ? "none" : ROMAN[n], band: n <= 1 ? "early" : n === 2 ? "mid" : "late", pastIII: false };
}

/** The set of chapter 9 lines ticked, each line once. */
export function tickedLines(answers: Answers, sex: Sex): Map<DriverKey, Set<string>> {
  const lines = new Map<DriverKey, Set<string>>(DRIVER_ORDER.map((d) => [d, new Set<string>()]));
  for (const q of QUESTIONS) {
    if (q.part !== 2) continue;
    const picked = new Set(list(answers, q.id));
    for (const opt of q.options ?? []) {
      if (!picked.has(opt.id)) continue;
      for (const t of opt.ticks ?? []) lines.get(t.driver)!.add(t.line);
    }
  }
  // H4 comes from the scale screen: any stage from Norwood II or Ludwig I up.
  const stage = readStage(answers, sex);
  if (stage && stage.level !== "none" && !(stage.scale === "Norwood" && stage.level === "I")) {
    lines.get("hormonal")!.add("H4");
  }
  return lines;
}

export function rankLoud(drivers: DriverRead[]): DriverRead[] {
  const share = (d: DriverRead) => d.ticked / d.total;
  const running = drivers
    .filter((d) => d.ticked >= 2)
    .sort(
      (a, b) =>
        b.ticked - a.ticked ||
        share(b) - share(a) ||
        GUIDE_ORDER.indexOf(a.key) - GUIDE_ORDER.indexOf(b.key)
    );
  const loud = running.slice(0, 2);
  const third = running[2];
  if (third && loud[1] && third.ticked === loud[1].ticked && share(third) === share(loud[1])) loud.push(third);
  return loud;
}

export function profileLine(loud: DriverRead[]): string | null {
  const top2 = loud.slice(0, 2).map((d) => d.key);
  if (top2.includes("oxidative") && top2.includes("vascular")) return PROFILE_LINES.stress;
  const first = loud[0]?.key;
  if (first === "hormonal") return PROFILE_LINES.hormonal;
  if (first === "inflammatory") return PROFILE_LINES.inflammatory;
  if (first === "nutritional") return PROFILE_LINES.nutritional;
  if (loud.length >= 2) return PROFILE_LINES.combination;
  return null;
}

export function read(answers: Answers): Reading {
  const sex = (one(answers, "Q02_SEX") as Sex) ?? "M";
  const age = typeof answers["Q01_AGE"] === "number" ? (answers["Q01_AGE"] as number) : 0;

  const lines = tickedLines(answers, sex);
  const drivers: DriverRead[] = DRIVER_ORDER.map((key) => ({
    key,
    ticked: lines.get(key)!.size,
    total: STATEMENTS_PER_DRIVER[key],
  }));
  const loud = rankLoud(drivers);

  const other = list(answers, "Q05_OTHER");
  const start = one(answers, "Q04_START");
  const screens: ScreenKey[] = [];
  for (const s of ["scar", "patch", "pull"] as ScreenKey[]) if (other.includes(s)) screens.push(s);
  if (start === "sudden") screens.push("shed");

  const take = list(answers, "Q12_TAKE");

  return {
    sex,
    age,
    drivers,
    loud,
    screens,
    otherType: screens.length > 0,
    shedOnPattern: start === "slow_then_shed",
    under18: age > 0 && age < 18,
    testosterone: take.includes("testosterone"),
    booster: take.includes("booster"),
    hswDrugs: HSW_DRUGS.filter((d) => take.includes(d)),
    stage: readStage(answers, sex),
    route: one(answers, "Q13_ROUTE"),
    profileLine: profileLine(loud),
  };
}
