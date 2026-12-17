import { Answers, DriverKey, DriverRead, Reading, ScreenKey, Sex, StageRead } from "./types";
import { NONE, QUESTIONS, STAR_LINES, linesFor } from "./questions";
import { PROFILE_LINES } from "./copy";

// How the answers are read (batch 1 as ruled 2026-11-04; the accuracy pass ruled 2026-12-17,
// Work/Phase1/Self-Check-Accuracy-Review-v1.md):
// - The base. In pattern loss, growth signalling runs in everyone and hormonal runs in every man. Both are read from the
//   scale screen, never ticked, and never compete for the profile.
// - Every other driver counts the lines ticked, each line once at most. 2 or more, or 1 ★ line, means it is probably running.
// - The profile is the loudest 2 of the counted drivers, or 3 on a tie: ★ drivers first, then the tick count, then the
//   guide's order (the 4 up close first). Nothing is ever summed across drivers.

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

/** Pattern loss: a stage from Norwood II or Ludwig I up. "I'm not sure" on the scale with slow loss over years counts too. */
export function hasPatternLoss(answers: Answers, sex: Sex, stage: StageRead | null): boolean {
  if (stage) return stage.scale === "Norwood" ? stage.level !== "I" : stage.level !== "none";
  const start = one(answers, "Q04_START");
  return start === "slow" || start === "slow_then_shed";
}

/** The base: growth signalling in all pattern loss, hormonal in a man's. */
export function readBase(sex: Sex, pattern: boolean): DriverKey[] {
  if (!pattern) return [];
  return sex === "M" ? ["hormonal", "growth_signalling"] : ["growth_signalling"];
}

/** The set of paper lines ticked, each line once. Options for the other sex never count. */
export function tickedLines(answers: Answers, sex: Sex): Map<DriverKey, Set<string>> {
  const lines = new Map<DriverKey, Set<string>>(DRIVER_ORDER.map((d) => [d, new Set<string>()]));
  for (const q of QUESTIONS) {
    if (q.kind !== "multi" || (q.onlyFor && q.onlyFor !== sex)) continue;
    const picked = new Set(list(answers, q.id));
    for (const opt of q.options ?? []) {
      if (!picked.has(opt.id) || (opt.onlyFor && opt.onlyFor !== sex)) continue;
      for (const t of opt.ticks ?? []) lines.get(t.driver)!.add(t.line);
    }
  }
  // H2 comes from the scale screen: a woman at Ludwig I or above.
  const stage = readStage(answers, sex);
  if (sex === "F" && stage && stage.level !== "none") lines.get("hormonal")!.add("H2");
  return lines;
}

export function rankLoud(drivers: DriverRead[]): DriverRead[] {
  const running = drivers
    .filter((d) => !d.base && d.total > 0 && (d.ticked >= 2 || d.star))
    .sort(
      (a, b) =>
        Number(b.star) - Number(a.star) ||
        b.ticked - a.ticked ||
        GUIDE_ORDER.indexOf(a.key) - GUIDE_ORDER.indexOf(b.key)
    );
  const loud = running.slice(0, 2);
  const third = running[2];
  if (third && loud[1] && third.ticked === loud[1].ticked && third.star === loud[1].star) loud.push(third);
  return loud;
}

export function profileLine(loud: DriverRead[], base: DriverKey[]): string | null {
  if (loud.length === 0) return base.includes("hormonal") ? PROFILE_LINES.base : null;
  const top2 = loud.slice(0, 2).map((d) => d.key);
  if (top2.includes("oxidative") && top2.includes("vascular")) return PROFILE_LINES.stress;
  const first = loud[0].key;
  if (first === "hormonal") return PROFILE_LINES.hormonal;
  if (first === "inflammatory" || (first === "scalp_surface" && top2.includes("inflammatory"))) return PROFILE_LINES.inflammatory;
  if (first === "nutritional") return PROFILE_LINES.nutritional;
  if (loud.length >= 2 || base.length > 0) return PROFILE_LINES.combination;
  return null;
}

export function read(answers: Answers): Reading {
  const sex = (one(answers, "Q02_SEX") as Sex) ?? "M";
  const age = typeof answers["Q01_AGE"] === "number" ? (answers["Q01_AGE"] as number) : 0;
  const stage = readStage(answers, sex);

  const other = list(answers, "Q05_OTHER");
  const start = one(answers, "Q04_START");
  const screens: ScreenKey[] = [];
  for (const s of ["scar", "patch", "pull"] as ScreenKey[]) if (other.includes(s)) screens.push(s);
  if (start === "sudden") screens.push("shed");

  const base = readBase(sex, hasPatternLoss(answers, sex, stage));
  const lines = tickedLines(answers, sex);
  const drivers: DriverRead[] = DRIVER_ORDER.map((key) => {
    const ticked = lines.get(key)!;
    return {
      key,
      ticked: ticked.size,
      total: linesFor(key, sex),
      star: [...ticked].some((l) => STAR_LINES.has(l)),
      base: base.includes(key),
    };
  });
  const loud = rankLoud(drivers);

  const take = list(answers, "Q12_TAKE");
  const tried = list(answers, "T4_TRIED");

  return {
    sex,
    age,
    drivers,
    base,
    loud,
    screens,
    otherType: screens.length > 0,
    shedOnPattern: start === "slow_then_shed",
    under18: age > 0 && age < 18,
    testosterone: take.includes("testosterone"),
    booster: take.includes("booster"),
    anabolic: take.includes("anabolic"),
    brakeNoRegrowth: tried.includes("BRAKE"),
    shedAtFirst: tried.includes("SHED_FIRST"),
    hswDrugs: HSW_DRUGS.filter((d) => take.includes(d)),
    stage,
    route: one(answers, "Q13_ROUTE"),
    profileLine: profileLine(loud, base),
  };
}
