// The driver self-check (rewrite 2026-11-04, rulings in Work/Phase1/Self-Check-Rewrite-Plan-v1.md).
// Accuracy pass 2026-12-17 (Work/Phase1/Self-Check-Accuracy-Review-v1.md, 3 rulings): the base, the new list, the ★ lines.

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

/** A line on the paper list an option ticks, e.g. { driver: "oxidative", line: "O2" }. */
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
  /** Shown only to one sex (the women's lines). */
  onlyFor?: Sex;
  /** A photo beside the line, a file in src/assessment/type-photos (the last check). */
  photo?: string;
  photoAlt?: string;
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
  /** The words on the "None of these" button, where a screen needs its own. */
  noneText?: string;
  /** A drawing above the options, a file in src/assessment/stage-drawings (the scalp test). */
  figure?: string;
  figureAlt?: string;
  /** Numbered steps, for a screen that asks the reader to try something. */
  steps?: string[];
  /** What each result feels like, after the steps. */
  feel?: { label: string; text: string }[];
  /** A credit line under the options, for photos that need one. */
  credit?: string;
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
  /** The lines this reader was shown for the driver (women see more hormonal and nutritional lines). */
  total: number;
  /** A ★ line was ticked: the driver runs on that alone, and ranks first. */
  star: boolean;
  /** Running in all pattern loss, read from the scale, never ticked. */
  base: boolean;
}

export interface Reading {
  sex: Sex;
  age: number;
  /** Every driver with its count, in the guide's ch 7 order. */
  drivers: DriverRead[];
  /** The base: growth signalling in all pattern loss, and hormonal in a man's. Empty with no loss yet. */
  base: DriverKey[];
  /** The loudest of the counted drivers: 2 or more ticks or a ★ line, top 2, or 3 on a tie. Empty is the quiet result. */
  loud: DriverRead[];
  /** Other types this guide is not for. When any fires, no drivers show. */
  screens: ScreenKey[];
  /** A possible other type (scarring, patches, pulling, a sudden shed), shown beside the drivers (2026-12-17). */
  otherType: boolean;
  /** "Slowly at first, then a sudden shed": drivers show with the overlap line. */
  shedOnPattern: boolean;
  under18: boolean;
  testosterone: boolean;
  booster: boolean;
  /** Steroids, SARMs or a DHT product. */
  anabolic: boolean;
  /** "Something slowed my shedding … but nothing has grown back": the brake works, the switch is next. */
  brakeNoRegrowth: boolean;
  /** "Something made me shed more at first, so I stopped": usually the cycle resetting. */
  shedAtFirst: boolean;
  /** Finasteride, dutasteride or spironolactone, by name, for the He Shou Wu line. */
  hswDrugs: string[];
  stage: StageRead | null;
  route: string | null;
  profileLine: string | null;
}
