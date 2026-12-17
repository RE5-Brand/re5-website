import { DriverKey, ScreenKey } from "./types";

// Every reader-facing line on the result page. Source: Work/Phase1/Self-Check-Batch2-Result-v1.md and
// Self-Check-Batch3-Frame-v1.md, as ruled 2026-11-04. [GUIDE] lines are from The Hair Loss Kickstart Guide and
// must stay in step with it; change them there first.
// 2026-12-17, his second notes: no chapter numbers and no tool numbers anywhere the reader sees (they don't know the
// guide yet); the tools by name. The founding 20 leaves the result page; the end sells the Masterclass and Book 3.

export const DRIVER_NAMES: Record<DriverKey, string> = {
  hormonal: "Hormonal",
  inflammatory: "Inflammatory",
  oxidative: "Oxidative",
  vascular: "Vascular",
  nutritional: "Nutritional",
  structural: "Structural",
  growth_signalling: "Growth signalling",
  scalp_surface: "Scalp surface",
};

/** [GUIDE] the 8 drivers table (v1.9 ch 4), the "In a line" column. */
export const DRIVER_LINES: Record<DriverKey, string> = {
  hormonal: "DHT telling a sensitive follicle to shrink. The one behind the pattern itself",
  inflammatory: "A low-grade fire around the follicle you mostly cannot feel, so it spends on defence instead of growth",
  oxidative: "The power supply failing. Smoking, drinking, bad sleep and stress wear down the cells that divide fastest",
  vascular: "The supply line. Blood that reaches the follicle unreliably: smoking, sitting still, sugar",
  nutritional: "Iron, zinc, vitamin D and protein that have to arrive, and often do not",
  structural: "Years of inflammation laying stiff tissue around the follicle, so every growth signal lands softer",
  growth_signalling: "The follicle’s go switch, gone quiet. The stem cells are still there",
  scalp_surface: "Oil, pH, the yeast and the barrier. Decides whether your scalp accepts or rejects what you put on it",
};

/** [NEW 2026-12-17] his third note: "a little more detail when explaining the drivers… 2-3 sentences". Written from the
 *  guide's chapters 3 and 4 and Book 3's driver table (Chapter 1); the Whiting 1993 figures are Book 3's. For his red pen. */
export const DRIVER_DETAIL: Record<DriverKey, string> = {
  hormonal:
    "Your scalp turns testosterone into DHT, and a follicle born sensitive to it reads it as an instruction to make less. Each hair comes back thinner and shorter than the last, while the follicle stays alive. Your genes set the sensitivity; inflammation, poor circulation, smoking, drinking and short sleep turn the volume up.",
  inflammatory:
    "A low-grade fire around the follicle that you mostly cannot feel. The follicle spends its energy on defence instead of growth, and treatments work less well: in 1 study, 77 percent regrew on minoxidil without this inflammation, and 55 percent with it.",
  oxidative:
    "The cells at the root of a hair are among the fastest-dividing in your body, and they need a steady power supply. Smoking, drinking, bad sleep and stress wear that supply down, and the follicle cuts its output to match. You see it as thinner, duller hair that breaks more easily.",
  vascular:
    "A follicle needs a steady blood supply for years. Smoking, sitting still and a body that handles sugar badly make that supply unreliable, and unreliable is enough. It shows as cold hands and feet, and as treatments that respond slowly.",
  nutritional:
    "A follicle is one of the fastest-dividing tissues you own, and it is fed last: iron, zinc, vitamin D and protein go to the organs that keep you alive first. When you eat too little of them, or your gut absorbs them poorly, your hair is the first to go without. A blood test tells you which one; a hair gummy only guesses.",
  structural:
    "Years of inflammation and tension lay stiff tissue around the follicle, and the scalp starts to feel stuck to the skull. Every growth signal then lands softer, which is why a routine that worked at first can slowly stop working.",
  growth_signalling:
    "In pattern loss the follicle is not dead: the stem cells that build a hair are still there. What has gone quiet is the signal that tells them to start. A brake stops the loss but does not press this switch, which is why the stamp, red light and massage are in the plan.",
  scalp_surface:
    "Your scalp is an ecosystem: oil, a slightly acid pH, yeast and a barrier. When it is off balance it rejects much of what you put on it, the most common reason a good product gives a poor result. Harsh shampoos, oil left on overnight, fragrance and washing less all push it off balance.",
};

/** [GUIDE] the tool titles (v1.11). The numbers are keys only; the reader sees the names. */
export const TOOLS: Record<number, string> = {
  1: "Saw palmetto, CO₂ extract",
  2: "He Shou Wu, processed 制何首烏",
  3: "Vitamin D3 with K2, and sunlight",
  4: "Zinc picolinate",
  5: "The botanical oil: bhringraj and rosemary",
  6: "Micro-needling with a derma stamp",
  7: "Red light",
  8: "Curcumin, phytosome form",
  9: "EGCG, decaffeinated green tea extract",
  10: "Korean red ginseng 홍삼",
  11: "Scalp massage, and the comb",
  12: "Lower the alcohol, drop the smoking",
};

/** Tools that carry a gate in the guide. Never named as a first step (his third note, 2026-12-17: He Shou Wu "is a more
 *  sensitive tool"); on a driver card it shows with its gate. */
export const GATED_TOOLS: Record<number, string> = { 2: "After a liver blood test" };

/** [GUIDE] "Now turn to your loudest driver": the tools for each driver, by key into TOOLS. */
export const DRIVER_TOOLS: Record<DriverKey, number[]> = {
  hormonal: [1, 2],
  nutritional: [3, 4],
  scalp_surface: [5],
  growth_signalling: [6, 7],
  inflammatory: [8],
  oxidative: [9],
  vascular: [10, 11],
  structural: [11],
};

/** [GUIDE] the tick-list chapter (v1.9 ch 7), "Read your profile", as Find-Your-Drivers_v1.md carries it from the
 *  accuracy pass of 2026-12-17: hormonal and nutritional lost the lines that left the list (oily scalp, fatigue), and
 *  "base" is new, for pattern loss with no other driver loud. */
export const PROFILE_LINES = {
  stress: "Loss that tracks life events and bad sleep: stress-dominant, which is the oxidative and vascular pair.",
  base: "Pattern loss with nothing else loud: hormonal-dominant, often the best responders.",
  hormonal: "Patterned loss and family history: hormonal-dominant, often the best responders.",
  inflammatory: "Reactive scalp, itch, products that sting: inflammatory-dominant, and the surface comes first.",
  nutritional: "Thinning all over, with a plate or a blood test that points to a shortage: nutritional-dominant, and the blood test comes first.",
  combination: "Some combination: most people. The plan has to hit your top 2 or 3 at once.",
};

/** [GUIDE] "Pattern loss, and the 4 others" (v1.9 ch 3). */
export const SCREEN_CARDS: Record<ScreenKey, { title: string; body: string }> = {
  scar: {
    title: "Cicatricial alopecia, scarring loss.",
    body: "What you ticked fits it. A dermatologist this week, because what is gone does not return.",
  },
  patch: {
    title: "Alopecia areata, patchy immune loss.",
    body: "Round, smooth patches over days or weeks. A dermatologist, because nothing in the guide touches it.",
  },
  pull: {
    title: "Traction alopecia, loss from pulling.",
    body: "Remove the pull first. Caught late it has scarred.",
  },
  shed: {
    title: "Telogen effluvium, the sudden shed.",
    body: "A shock, an illness, surgery, a birth, a crash diet, pushes a crowd of follicles into rest at once, and they let go together 2 to 4 months later. Find the trigger. It usually settles.",
  },
};

export const SCREEN_ORDER: ScreenKey[] = ["scar", "patch", "pull", "shed"];

export const COPY = {
  title: "Your hair loss drivers.",
  // [NEW 2026-12-17] the list is no longer the guide's chapter 7 list word for word, so the subtitle no longer says so.
  subtitle: "What you ticked, and what it points to.",

  // [NEW 2026-12-17] his note: a possible other type shows beside the drivers, never in their place.
  otherLabel: "Possibly also",
  otherBody:
    "Your answers also fit another kind of hair loss. Your drivers below are for the pattern loss; take this step first.",
  shedOnPattern:
    "A shed can land on top of pattern loss, and the timing tells them apart. Your drivers below are for the pattern loss underneath.",

  under18:
    "You’re under 18. The tools in the guide carry adult doses, so take none of them yet. Show this page to a parent and see a doctor together. Your drivers below are still worth knowing.",
  under18Other:
    "You’re under 18. The tools in the guide carry adult doses, so take none of them yet. Show this page to a parent and see a doctor together.",
  testosteroneLabel: "Prescribed testosterone",
  testosterone:
    "Keep taking it as prescribed. Take the hair question to your prescriber. Testosterone becomes DHT in the scalp, so they need to know.",
  booster:
    "Tongkat ali, fadogia and boron are sold to raise testosterone. More testosterone is more for the scalp to turn into DHT, so every route in RE5 leaves them out.",

  // [NEW 2026-12-17] the base, the ★ lines, the brake and the early shed (accuracy pass, for his red pen).
  anabolicLabel: "Steroids, SARMs or a DHT product",
  anabolic:
    "They put more androgen in front of the follicle, and DHT is what a sensitive follicle reads as an instruction to make less. So hormonal counts as running in you, whatever else you ticked.",
  baseLabel: "Running in all pattern loss",
  baseBody: (n: number) =>
    n > 1
      ? "You don’t tick for these 2. They run in everyone with pattern loss, and the core covers both. Your profile is what runs on top of them."
      : "You don’t tick for this one. It runs in everyone with pattern loss, and the core covers it. Your profile is what runs on top of it.",
  brake:
    "You said something slowed your shedding, but nothing has grown back. A brake stops the loss. It does not press this switch. Your brake is working, and the switch is next.",
  shedAtFirstLabel: "The early shed",
  shedAtFirst:
    "A shed at the start that scared you off was, more often than not, the cycle resetting rather than the product failing.",
  starNote: "1 line you ticked runs this driver on its own.",
  quietBase:
    "Beyond the base, none of your drivers reached 2 ticks, so nothing else is loud in you right now. That can change. Do this self-check again in 6 months.",

  loudLabel: "Your loudest drivers",
  loudOnBase: "Your loudest, on top of the base",
  ticked: (n: number, of: number) => `${n} of ${of} ticked`,
  toolsFor: "Tools for it",
  everyoneLabel: "For everyone",
  everyoneTool: 12,
  hsw: (drug: string) =>
    `You take ${drug}. He Shou Wu is never taken alongside finasteride, dutasteride or spironolactone, so leave it out.`,

  quiet:
    "None of your drivers reached 2 ticks, so nothing on this list is loud in you right now. That can change. Take your day-1 photos, date them, and do this self-check again in 6 months.",

  stageNote: "Mark yours and date it.",
  ceiling:
    "1 honest line about it now: the natural route’s ceiling sits around Norwood III. Past that, the drugs come into the conversation, and the guide covers all 3.",

  guideOnWay: (email: string) => `The Hair Loss Kickstart Guide is on its way to ${email}.`,
  // [NEW 2026-12-17] his note: say what the guide holds, never where to look in it. From the guide's chapters.
  guideInside: [
    "Your drivers, up close: what each one does at the follicle",
    "The natural tools, 1 page each: the form to buy, the dose, the time of day",
    "5 types of hair loss, and how to tell yours apart",
    "A full week, laid out, and what changes when",
    "The drugs and the peptides, straight",
    "My own photos, dated",
  ],
  startTitle: "Your first 3 steps",
  start1: "Find your drivers",
  start1Done: "Done",
  start2: "Start with 1 tool for each of your loudest drivers:",
  start2Other: "Take the step in the box at the top first.",
  start2Quiet: "Read about the 8 drivers in your guide, and find yourself on the scale.",
  start3: "Take your day-1 photos and date them. Then follow the week in your guide.",

  // [NEW 2026-12-17] his note: the end of the page sells the Masterclass and Book 3, not the founding 20.
  // Prices: the working prices of GTM G4 and G5 (MASTER-ARCHITECT §11), shown for his confirmation.
  offerEyebrow: "Go further",
  offerTitle: "Your profile is the first half of a plan.",
  offerBody: "The guide gives you the tools. The order to add them in, for your profile, is in these 2.",
  masterclass: {
    tag: "Built from your drivers",
    name: "The RE5 Masterclass",
    lines: [
      "Your plan, built from your profile",
      "A daily tick list from that plan",
      "17 video lessons, 7 to 10 minutes each",
      "A buying guide: the product to buy for each tool",
      "Track your progress",
    ],
    price: "$29",
    per: "a month",
    priceNote: "or $199 a year · cancel any time",
    button: "Join the Masterclass waitlist",
  },
  book3: {
    tag: "The book",
    name: "The RE5 All Natural Protocol",
    lines: [
      "The whole protocol, in 1 book",
      "39 single-ingredient tools, filed by phase",
      "Your morning and evening stacks",
      "Tool cards, protocol sheets and a buying guide",
    ],
    price: "$47",
    per: "one-off",
    priceNote: "30-day refund",
    button: "Notify me when it opens",
  },
  offerNote: "Neither is open yet. The waitlist hears first, by email.",
  waitlistDoneTitle: "You’re on the list.",
  waitlistDoneBody: (what: string) => `When ${what.replace(/^The /, "the ")} opens, you hear first, by email.`,

  footer:
    "This is a self-check: a read of what you ticked, never a diagnosis. If anything here worries you, a dermatologist is the right next step.",
};

