// The driver self-check (rewrite 2026-11-04, rulings in Work/Phase1/Self-Check-Rewrite-Plan-v1.md).
// The questions are chapter 9 of The Hair Loss Kickstart Guide v1.8, counted the way the paper list is counted.

export type Sex = "M" | "F";

/** The 8 drivers, in the guide's ch 7 order, with the guide's names. */
export type DriverKey =
  | "hormonal"
  | "inflammatory"
  | "oxidative"
  | "vascular"
  | "nutritional"
  | "structural"
  | "growth_signalling"
  | "scalp_surface";

/** A chapter 9 statement an option ticks, e.g. { driver: "oxidative", line: "O2" }. */
export interface Tick {
  driver: DriverKey;
  line: string;
}

export interface Option {
  id: string;
  text: string;
  /** Stage caption under a scale option (the photo slot sits above it). */
  caption?: string;
  ticks?: Tick[];
  /** A "None of these" option clears the others on a tick screen. */
  none?: boolean;
}

export type QuestionKind = "number" | "single" | "multi";

export interface Question {
  id: string;
  part: 1 | 2 | 3;
  kind: QuestionKind;
  prompt: string;
  helper?: string;
  options?: Option[];
  /** Shown only to one sex (the scale screen). */
  onlyFor?: Sex;
  /** Scale screens show a photo slot per option. */
  photos?: boolean;
  validation?: { min: number; max: number };
}

/** number for age, string for a single choice, string[] for a tick screen. */
export type Answer = number | string | string[];

export interface Answers {
  [questionId: string]: Answer;
}

export type ScreenKey = "scar" | "patch" | "pull" | "shed";

export type StageBand = "early" | "mid" | "late";

export interface StageRead {
  scale: "Norwood" | "Ludwig";
  /** "I" … "VII", or "none" for Ludwig no loss yet. */
  level: string;
  band: StageBand;
  /** Norwood IV and up: the ch 6 ceiling line prints. */
  pastIII: boolean;
}

export interface DriverRead {
  key: DriverKey;
  ticked: number;
  total: number;
}

export interface Reading {
  sex: Sex;
  age: number;
  /** Every driver with its count, in the guide's ch 7 order. */
  drivers: DriverRead[];
  /** The loudest: 2 or more ticks, top 2, or 3 on a tie. Empty is the quiet result. */
  loud: DriverRead[];
  /** Other types this guide is not for. When any fires, no drivers show. */
  screens: ScreenKey[];
  otherType: boolean;
  /** "Slowly at first, then a sudden shed": drivers show with the overlap line. */
  shedOnPattern: boolean;
  under18: boolean;
  testosterone: boolean;
  booster: boolean;
  /** Finasteride, dutasteride or spironolactone, by name, for the He Shou Wu line. */
  hswDrugs: string[];
  stage: StageRead | null;
  route: string | null;
  profileLine: string | null;
}
