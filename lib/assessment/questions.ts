import { DriverKey, Question, Sex } from "./types";

// Wording: Work/Phase1/Self-Check-Batch1-Questions-v1.md, as ruled 2026-11-04.
// The tick statements are the guide's tick-list chapter (v1.9 ch 7, v1.8 ch 9), word for word, except the 2 ruled changes:
// "Products sting or irritate me" is asked once and counts for inflammatory (I2) and scalp surface (SS1);
// "I smoke, or drink more than occasionally" (O2) and "I'm mostly sedentary, or I smoke" (V4) are split into 3 lines,
// and each guide line still counts once at most (see profile.ts).
// H4 ("My loss matches a recognisable Norwood or Ludwig stage") is ticked from the scale screen, not asked.

/** How many chapter 9 statements each driver has on paper. */
export const STATEMENTS_PER_DRIVER: Record<DriverKey, number> = {
  hormonal: 4,
  inflammatory: 4,
  oxidative: 4,
  vascular: 4,
  nutritional: 4,
  structural: 4,
  growth_signalling: 2,
  scalp_surface: 3,
};

export const NONE = "none";

export const QUESTIONS: Question[] = [
  // ── Part 1 · What you see ─────────────────────────────────────────
  {
    id: "Q01_AGE",
    part: 1,
    kind: "number",
    prompt: "How old are you?",
    validation: { min: 16, max: 99 },
  },
  {
    id: "Q02_SEX",
    part: 1,
    kind: "single",
    prompt: "Male or female?",
    helper: "Some doses differ, and women's loss is graded on a different scale.",
    options: [
      { id: "M", text: "Male" },
      { id: "F", text: "Female" },
    ],
  },
  {
    id: "Q03_SCALE_M",
    part: 1,
    kind: "single",
    onlyFor: "M",
    photos: true,
    prompt: "Which looks most like yours?",
    helper: "The Norwood scale.",
    options: [
      { id: "NW1", text: "I", caption: "Full hairline. Nothing lost yet" },
      { id: "NW2", text: "II", caption: "The temples have moved back a little" },
      { id: "NW3", text: "III", caption: "Deeper temples, a clear M shape, or the crown starting to open" },
      { id: "NW4", text: "IV", caption: "Deep temples and an open crown, with a band of hair between them" },
      { id: "NW5", text: "V", caption: "The band between the front and the crown is thin" },
      { id: "NW6", text: "VI", caption: "The band is gone, and the front and crown have joined" },
      { id: "NW7", text: "VII", caption: "The horseshoe: hair on the sides and back only" },
      { id: "unsure", text: "I'm not sure" },
    ],
  },
  {
    id: "Q03_SCALE_F",
    part: 1,
    kind: "single",
    onlyFor: "F",
    photos: true,
    prompt: "Which looks most like yours?",
    helper: "The Ludwig scale.",
    options: [
      { id: "LW0", text: "No loss yet" },
      { id: "LW1", text: "I", caption: "The part is a little wider on top" },
      { id: "LW2", text: "II", caption: "The part is clearly wider, and the scalp shows on top" },
      { id: "LW3", text: "III", caption: "The top is thin all over, and the scalp shows easily" },
      { id: "unsure", text: "I'm not sure" },
    ],
  },
  {
    id: "Q04_START",
    part: 1,
    kind: "single",
    prompt: "How did it start?",
    helper:
      "The quick check: collect 10 shed hairs on white paper and hold them to the light. Fine, short, wispy ones point to pattern loss. Full-thickness hairs point to a shed.",
    options: [
      { id: "slow", text: "Slowly, over years. Nothing sudden" },
      { id: "sudden", text: "All at once, 2 to 4 months after something happened: an illness, surgery, a birth, a crash diet" },
      { id: "slow_then_shed", text: "Slowly at first, then a sudden shed on top" },
      { id: "none_yet", text: "I haven't lost any yet" },
    ],
  },
  {
    id: "Q05_OTHER",
    part: 1,
    kind: "multi",
    prompt: "Do any of these fit? Tick any that do.",
    options: [
      { id: "patch", text: "Round, smooth patches over days or weeks" },
      { id: "pull", text: "Loss along the edges and part lines that matches how I wear my hair" },
      { id: "scar", text: "Pain, burning, pustules, or shiny skin with no openings left" },
      { id: NONE, text: "None of these", none: true },
    ],
  },

  // ── Part 2 · Tick what's true ─────────────────────────────────────
  {
    id: "T1_HAIR",
    part: 2,
    kind: "multi",
    prompt: "What your hair is doing",
    options: [
      { id: "H1", text: "My thinning follows a pattern: temples, crown, or a widening part", ticks: [{ driver: "hormonal", line: "H1" }] },
      { id: "N1", text: "My thinning is diffuse, not patterned", ticks: [{ driver: "nutritional", line: "N1" }] },
      { id: "O1", text: "My hair quality is dropping overall: thinner, duller, more brittle", ticks: [{ driver: "oxidative", line: "O1" }] },
      { id: "H2", text: "Hair loss runs on both sides of my family", ticks: [{ driver: "hormonal", line: "H2" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T2_SURFACE",
    part: 2,
    kind: "multi",
    prompt: "Your scalp, on the surface",
    options: [
      { id: "H3", text: "My scalp gets oily within a day of washing", ticks: [{ driver: "hormonal", line: "H3" }] },
      { id: "I1", text: "My scalp is often itchy, red, or flaky", ticks: [{ driver: "inflammatory", line: "I1" }] },
      { id: "I4", text: "I have a history of dandruff or seborrheic dermatitis", ticks: [{ driver: "inflammatory", line: "I4" }] },
      { id: "SS2", text: "My scalp runs oily, flaky, or reactive", ticks: [{ driver: "scalp_surface", line: "SS2" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T3_FINGERS",
    part: 2,
    kind: "multi",
    prompt: "Your scalp, under your fingers",
    options: [
      { id: "V2", text: "My scalp feels tight and barely moves", ticks: [{ driver: "vascular", line: "V2" }] },
      { id: "S1", text: "My scalp feels “stuck to the skull”", ticks: [{ driver: "structural", line: "S1" }] },
      { id: "S2", text: "Thinning areas feel different under my fingers than dense areas", ticks: [{ driver: "structural", line: "S2" }] },
      { id: "S4", text: "I clench my jaw or carry long-standing scalp tension", ticks: [{ driver: "structural", line: "S4" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T4_PRODUCTS",
    part: 2,
    kind: "multi",
    prompt: "What you’ve put on it",
    options: [
      {
        id: "STING",
        text: "Products sting or irritate me",
        ticks: [
          { driver: "inflammatory", line: "I2" },
          { driver: "scalp_surface", line: "SS1" },
        ],
      },
      { id: "SS3", text: "Things that work for other people don’t work on me", ticks: [{ driver: "scalp_surface", line: "SS3" }] },
      { id: "V3", text: "Treatments that should work respond slowly for me", ticks: [{ driver: "vascular", line: "V3" }] },
      { id: "S3", text: "A protocol that worked at first slowly stopped working", ticks: [{ driver: "structural", line: "S3" }] },
      {
        id: "G1",
        text: "I’m on finasteride or another DHT blocker, the shedding has settled, but nothing’s growing back",
        ticks: [{ driver: "growth_signalling", line: "G1" }],
      },
      { id: "G2", text: "I feel like I’m holding the line without advancing", ticks: [{ driver: "growth_signalling", line: "G2" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T5_BODY",
    part: 2,
    kind: "multi",
    prompt: "Your body",
    options: [
      { id: "N2", text: "I’m often fatigued", ticks: [{ driver: "nutritional", line: "N2" }] },
      { id: "N3", text: "My nails are brittle alongside the hair changes", ticks: [{ driver: "nutritional", line: "N3" }] },
      { id: "V1", text: "I often have cold hands and feet", ticks: [{ driver: "vascular", line: "V1" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T6_DAYS",
    part: 2,
    kind: "multi",
    prompt: "Your days",
    options: [
      { id: "O3", text: "My sleep is consistently poor", ticks: [{ driver: "oxidative", line: "O3" }] },
      { id: "O4", text: "I’m under chronic stress with little recovery", ticks: [{ driver: "oxidative", line: "O4" }] },
      { id: "I3", text: "My shedding spikes with stress or junk food", ticks: [{ driver: "inflammatory", line: "I3" }] },
      { id: "N4", text: "I diet restrictively, eat irregularly, or run low on protein", ticks: [{ driver: "nutritional", line: "N4" }] },
      {
        id: "SMOKE",
        text: "I smoke",
        ticks: [
          { driver: "oxidative", line: "O2" },
          { driver: "vascular", line: "V4" },
        ],
      },
      { id: "DRINK", text: "I drink more than occasionally", ticks: [{ driver: "oxidative", line: "O2" }] },
      { id: "SIT", text: "I’m mostly sedentary", ticks: [{ driver: "vascular", line: "V4" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },

  // ── Part 3 · What you take ────────────────────────────────────────
  {
    id: "Q12_TAKE",
    part: 3,
    kind: "multi",
    prompt: "Do you take any of these now? Tick all that apply.",
    options: [
      { id: "finasteride", text: "Finasteride" },
      { id: "dutasteride", text: "Dutasteride" },
      { id: "spironolactone", text: "Spironolactone" },
      { id: "minoxidil", text: "Minoxidil: lotion, foam or tablet" },
      { id: "testosterone", text: "Testosterone, or another prescribed hormone therapy" },
      { id: "booster", text: "A testosterone booster: tongkat ali, fadogia, boron" },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "Q13_ROUTE",
    part: 3,
    kind: "single",
    prompt: "Where do you stand on the drugs?",
    options: [
      { id: "natural_only", text: "Natural only. I want to stay off them" },
      { id: "natural_first", text: "Natural first, and the drugs if I need them" },
      { id: "on_drug", text: "I’m already on one and want to build around it" },
      { id: "strongest", text: "The strongest route, drugs included" },
    ],
  },
];

export const PART_NAMES: Record<1 | 2 | 3, string> = {
  1: "What you see",
  2: "Tick what’s true",
  3: "What you take",
};

export function questionsFor(sex: Sex | undefined): Question[] {
  return QUESTIONS.filter((q) => !q.onlyFor || q.onlyFor === (sex ?? "M"));
}
