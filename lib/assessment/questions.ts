import { DriverKey, Question, Sex } from "./types";

// Wording: Work/Phase1/Self-Check-Batch1-Questions-v1.md, as ruled 2026-11-04, and the accuracy pass of 2026-12-17
// (Work/Phase1/Self-Check-Accuracy-Review-v1.md §5, ruled "as drafted"). The same list is on paper in Book 3 §2.1 and
// Work/Phase1/Find-Your-Drivers_v1.md; change it there too.
// Asked once, counted for 2 drivers: "Products sting or irritate me" (I2, SS3) and "The skin on my crown barely moves"
// (V2, S1). Counted once at most: smoking and drinking (O2), smoking and sitting (V4).
// H2 (a Ludwig stage, women) is ticked from the scale screen. H3 is ticked from the "What you take" screen.
// Growth signalling has no lines: it is in the base of all pattern loss (profile.ts).

/** Every line on the paper list, per driver. A line with onlyFor is shown to that sex only. */
export const LINES: Record<DriverKey, { id: string; onlyFor?: Sex }[]> = {
  hormonal: [{ id: "H1" }, { id: "H2", onlyFor: "F" }, { id: "H3" }, { id: "H4", onlyFor: "F" }, { id: "H5", onlyFor: "F" }],
  inflammatory: [{ id: "I1" }, { id: "I2" }, { id: "I3" }, { id: "I4" }],
  oxidative: [{ id: "O1" }, { id: "O2" }, { id: "O3" }, { id: "O4" }],
  vascular: [{ id: "V1" }, { id: "V2" }, { id: "V3" }, { id: "V4" }],
  nutritional: [{ id: "N1" }, { id: "N2" }, { id: "N3" }, { id: "N4" }, { id: "N5", onlyFor: "F" }],
  structural: [{ id: "S1" }, { id: "S2" }, { id: "S3" }, { id: "S4" }],
  growth_signalling: [],
  scalp_surface: [{ id: "SS1" }, { id: "SS2" }, { id: "SS3" }, { id: "SS4" }],
};

/** The ★ lines: 1 tick runs the driver on its own (testosterone and the rest, PCOS, a blood test). */
export const STAR_LINES = new Set(["H3", "H4", "N2"]);

/** How many lines a reader of this sex sees for a driver. */
export function linesFor(driver: DriverKey, sex: Sex): number {
  return LINES[driver].filter((l) => !l.onlyFor || l.onlyFor === sex).length;
}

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
    helper: "The Norwood scale, seen from above, with your face at the top.",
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
    helper: "The Ludwig scale, seen from above, with your face at the top. The line is your part.",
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

  // ── Part 2 · Tick what's true ─────────────────────────────────────
  {
    id: "T1_HAIR",
    part: 2,
    kind: "multi",
    prompt: "Your hair",
    options: [
      { id: "N1", text: "My hair is thinner all over, the back and sides too, not only the top", ticks: [{ driver: "nutritional", line: "N1" }] },
      { id: "O1", text: "My hair breaks more easily, or looks duller and drier than it used to", ticks: [{ driver: "oxidative", line: "O1" }] },
      { id: "H1", text: "Hair loss runs in my family", ticks: [{ driver: "hormonal", line: "H1" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T2_SCALP",
    part: 2,
    kind: "multi",
    prompt: "Your scalp condition",
    options: [
      { id: "SS1", text: "My scalp is oily again within a day of washing", ticks: [{ driver: "scalp_surface", line: "SS1" }] },
      { id: "SS2", text: "I get flakes or dandruff that keep coming back", ticks: [{ driver: "scalp_surface", line: "SS2" }] },
      { id: "I1", text: "My scalp itches, burns or turns red most weeks", ticks: [{ driver: "inflammatory", line: "I1" }] },
      { id: "I4", text: "A doctor has told me I have seborrheic dermatitis or psoriasis on my scalp", ticks: [{ driver: "inflammatory", line: "I4" }] },
      { id: "SS4", text: "I wash my hair 3 times a week or fewer", ticks: [{ driver: "scalp_surface", line: "SS4" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T3_TRY",
    part: 2,
    kind: "multi",
    prompt: "Does your scalp move?",
    // [NEW 2026-12-17] his note: "not sure how hard they should pinch, what does it like if it is soft and if it is tense
    // or stick to the skull". His second note gave the wording: thumb and index finger, pinch, lift it off the bone, loose
    // or tight. The same test as Book 3 §2.1's test 3 (a pinch). The 2 tick lines stay word for word (they are on paper).
    helper: "Try it now. It takes 20 seconds.",
    figure: "scalp-test",
    figureAlt: "2 drawings of a pinch on the scalp: loose skin lifts in a fold between thumb and finger; tight skin stays flat on the bone",
    steps: [
      "Place your thumb and index finger on your crown, the top of your head towards the back.",
      "Pinch the scalp skin and try to lift it off the bone.",
      "Does it feel loose or tight?",
      "Now do the same just above one ear, and compare.",
    ],
    feel: [
      { label: "Loose", text: "The skin gathers between your fingers and lifts a little off the bone. Above the ear it usually feels like this." },
      { label: "Tight", text: "You can hardly gather any skin. Your fingers slip, and it feels stuck flat to the bone." },
    ],
    options: [
      {
        id: "CROWN",
        text: "The skin on my crown barely moves",
        ticks: [
          { driver: "structural", line: "S1" },
          { driver: "vascular", line: "V2" },
        ],
      },
      { id: "S2", text: "My crown moves less than the skin above my ear", ticks: [{ driver: "structural", line: "S2" }] },
      { id: "S4", text: "I clench or grind my teeth, or my jaw and neck are often tight", ticks: [{ driver: "structural", line: "S4" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T4_TRIED",
    part: 2,
    kind: "multi",
    // 2026-12-17, his third note: "What you've tried" was ambiguous. Try what?
    prompt: "What happened with the hair loss products or treatments you’ve tried?",
    noneText: "I haven’t tried anything yet",
    options: [
      {
        id: "STING",
        text: "Products sting or irritate me",
        ticks: [
          { driver: "inflammatory", line: "I2" },
          { driver: "scalp_surface", line: "SS3" },
        ],
      },
      { id: "S3", text: "Something worked at first, then slowly stopped working", ticks: [{ driver: "structural", line: "S3" }] },
      { id: "V3", text: "Treatments that should work respond slowly for me", ticks: [{ driver: "vascular", line: "V3" }] },
      { id: "BRAKE", text: "Something slowed my shedding, a drug or a natural one, but nothing has grown back" },
      { id: "SHED_FIRST", text: "Something made me shed more at first, so I stopped" },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T5_BODY",
    part: 2,
    kind: "multi",
    prompt: "Your body",
    options: [
      {
        id: "N2",
        text: "A blood test has shown low ferritin, vitamin D or zinc, or a thyroid problem",
        ticks: [{ driver: "nutritional", line: "N2" }],
      },
      { id: "N4", text: "I crash, or crave sugar, an hour or 2 after a meal", ticks: [{ driver: "nutritional", line: "N4" }] },
      { id: "V1", text: "I often have cold hands and feet, even in a warm room", ticks: [{ driver: "vascular", line: "V1" }] },
      { id: "N5", text: "My periods are heavy", onlyFor: "F", ticks: [{ driver: "nutritional", line: "N5" }] },
      {
        id: "H4",
        text: "I have PCOS, or its signs: irregular periods, acne along the jaw, or new hair on the chin or upper lip",
        onlyFor: "F",
        ticks: [{ driver: "hormonal", line: "H4" }],
      },
      { id: "H5", text: "My thinning began around perimenopause or menopause", onlyFor: "F", ticks: [{ driver: "hormonal", line: "H5" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },
  {
    id: "T6_DAYS",
    part: 2,
    kind: "multi",
    prompt: "Your daily life",
    options: [
      { id: "O3", text: "I sleep badly, or under 6 hours, on most nights", ticks: [{ driver: "oxidative", line: "O3" }] },
      { id: "O4", text: "I’m under chronic stress with little recovery", ticks: [{ driver: "oxidative", line: "O4" }] },
      { id: "I3", text: "My shedding spikes with stress or junk food", ticks: [{ driver: "inflammatory", line: "I3" }] },
      { id: "N3", text: "I eat little meat, fish, eggs or dairy, or I diet hard or skip meals", ticks: [{ driver: "nutritional", line: "N3" }] },
      {
        id: "SMOKE",
        text: "I smoke or vape",
        ticks: [
          { driver: "oxidative", line: "O2" },
          { driver: "vascular", line: "V4" },
        ],
      },
      // 2026-12-17, his third note: 3 to 4 drinking days a week is already too much ("if you drink, once a week").
      // "3 or more" so a daily drinker ticks it too. On paper in Book 3 §2.1, Find Your Drivers and the study site.
      { id: "DRINK", text: "I drink alcohol on 3 or more days a week", ticks: [{ driver: "oxidative", line: "O2" }] },
      { id: "SIT", text: "I sit most of the day, and exercise less than twice a week", ticks: [{ driver: "vascular", line: "V4" }] },
      { id: NONE, text: "None of these", none: true },
    ],
  },

  // ── Part 3 · What you take ────────────────────────────────────────
  {
    id: "Q12_TAKE",
    part: 3,
    kind: "multi",
    prompt: "Do you take any of these now?",
    helper: "Tick every one you take.",
    options: [
      { id: "finasteride", text: "Finasteride" },
      { id: "dutasteride", text: "Dutasteride" },
      { id: "spironolactone", text: "Spironolactone" },
      { id: "minoxidil", text: "Minoxidil: lotion, foam or tablet" },
      { id: "testosterone", text: "Testosterone, prescribed", ticks: [{ driver: "hormonal", line: "H3" }] },
      { id: "hormone", text: "Another prescribed hormone therapy: HRT or the pill" },
      { id: "anabolic", text: "Steroids, SARMs or a DHT product", ticks: [{ driver: "hormonal", line: "H3" }] },
      { id: "booster", text: "A testosterone booster: tongkat ali, fadogia, boron", ticks: [{ driver: "hormonal", line: "H3" }] },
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
  {
    // [NEW 2026-12-17] his note: the reader is assumed to have pattern loss; this is asked last, and a tick adds a
    // possible other type beside the drivers, never in place of them. The 2nd and 3rd lines are rewritten (a man with
    // temple recession ticked the old pulling line; a red, flaky scalp fitted the old scarring line). Photos per line.
    id: "Q05_OTHER",
    part: 3,
    kind: "multi",
    prompt: "Last check: does any of these look like yours?",
    helper:
      "Your result is built for pattern loss either way. If one of these also fits, it shows beside your drivers. Most people tick none.",
    noneText: "None of these look like mine",
    credit: "Photos: the patch by Abbassyma, public domain, via Wikimedia Commons · the scarring from Tziotzios et al. 2019, CC BY 4.0, cropped · the pulling, supplied.",
    options: [
      {
        id: "patch",
        text: "1 or more round, completely smooth bald patches, often the size of a coin, that appeared within days or weeks",
        photo: "patch",
        photoAlt: "A smooth, round bald patch on the back of the head",
      },
      {
        id: "pull",
        text: "I wear, or wore for years, styles that pull: tight braids, cornrows, a tight ponytail or bun, extensions or a weave. My loss is where they pull",
        photo: "pull",
        photoAlt: "Thinning along the temple, where the hair is pulled back",
      },
      {
        id: "scar",
        text: "Where the hair has gone, the skin is smooth and shiny, and I can’t see any pores or hair openings in it",
        photo: "scar",
        photoAlt: "A hairline that has moved back and left smooth, shiny skin",
      },
      { id: NONE, text: "None of these look like mine", none: true },
    ],
  },
];

export const PART_NAMES: Record<1 | 2 | 3, string> = {
  1: "What you see",
  2: "Tick what’s true",
  3: "Last questions",
};

/** The screens and options a reader of this sex sees. */
export function questionsFor(sex: Sex | undefined): Question[] {
  const s = sex ?? "M";
  return QUESTIONS.filter((q) => !q.onlyFor || q.onlyFor === s).map((q) =>
    q.options && q.options.some((o) => o.onlyFor) ? { ...q, options: q.options.filter((o) => !o.onlyFor || o.onlyFor === s) } : q
  );
}
