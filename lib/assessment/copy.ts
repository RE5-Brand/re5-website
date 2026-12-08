import { DriverKey, ScreenKey } from "./types";

// Every reader-facing line on the result page. Source: Work/Phase1/Self-Check-Batch2-Result-v1.md and
// Self-Check-Batch3-Frame-v1.md, as ruled 2026-11-04. [GUIDE] lines are from The Hair Loss Kickstart Guide v1.8 and
// must stay in step with it; change them there first.

/** The guide's chapter numbers, in one place. Text v1.9 (2026-11-04, 12 chapters); if the chapters move again, change
 *  this map only. v1.8 was: types 6, system 7, upClose 8, find 9, tools 10, week 13, drugs 5. */
export const GUIDE = {
  version: "v1.9",
  chapters: 12,
  ch: { photos: 2, types: 3, system: 4, changes: 5, upClose: 6, find: 7, tools: 8, week: 9, drugs: 10, masterclass: 12 },
};
const ch = GUIDE.ch;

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

/** [GUIDE] the tool titles (v1.9 ch 8). */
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

/** [GUIDE] the tick-list chapter (v1.9 ch 7), "Now turn to your loudest driver". */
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

/** The 4 drivers with a page each (v1.9 ch 6). */
export const UP_CLOSE: DriverKey[] = ["hormonal", "nutritional", "scalp_surface", "growth_signalling"];

/** [GUIDE] the tick-list chapter (v1.9 ch 7), "Read your profile". */
export const PROFILE_LINES = {
  stress: "Loss that tracks life events and bad sleep: stress-dominant, which is the oxidative and vascular pair.",
  hormonal: "Patterned loss, family history, oily scalp: hormonal-dominant, often the best responders.",
  inflammatory: "Reactive scalp, itch, products that sting: inflammatory-dominant, and the surface comes first.",
  nutritional: "Diffuse thinning with fatigue: nutritional-dominant, and the blood test comes first.",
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
  title: "Your drivers.",
  titleWord: "drivers",
  subtitle: `What you ticked, read the way chapter ${ch.find} reads it.`,

  otherTitle: "You might have a different type of hair loss.",
  otherBody:
    "This self-check and the guide are built for pattern loss. If one of these fits you better, make the appointment first.",
  shedOnPattern:
    "A shed can land on top of pattern loss, and the timing tells them apart. Your drivers below are for the pattern loss underneath.",

  under18:
    "You’re under 18. The tools in the guide carry adult doses, so take none of them yet. Show this page to a parent and see a doctor together. Your drivers below are still worth knowing.",
  under18Other:
    "You’re under 18. The tools in the guide carry adult doses, so take none of them yet. Show this page to a parent and see a doctor together.",
  testosterone:
    "Keep taking it as prescribed. Take the hair question to your prescriber. Testosterone becomes DHT in the scalp, so they need to know.",
  booster:
    "Tongkat ali, fadogia and boron are sold to raise testosterone. More testosterone is more for the scalp to turn into DHT, so every route in RE5 leaves them out.",

  loudLabel: "Your loudest drivers",
  ticked: (n: number, of: number) => `${n} of ${of} ticked`,
  inYourGuide: "In your guide:",
  chapter8: `Chapter ${ch.upClose} has a page on it.`,
  everyone: "Everyone: Tool 12 · Lower the alcohol, drop the smoking.",
  hsw: (drug: string) =>
    `You take ${drug}. He Shou Wu is never taken alongside finasteride, dutasteride or spironolactone. Read Tool 1.`,

  quiet:
    "None of your drivers reached 2 ticks, so nothing on this list is loud in you right now. That can change. Take your day-1 photos, date them, and do this self-check again in 6 months.",

  stageNote: "Mark yours and date it.",
  ceiling:
    `1 honest line about it now: the natural route’s ceiling sits around Norwood III. Past that, the drugs come into the conversation. Chapter ${ch.drugs} has the 3 drugs.`,

  guideOnWay: (email: string) => `The Hair Loss Kickstart Guide is on its way to ${email}.`,
  shortcutTitle: "Short on time? 3 steps.",
  step1: `Do the tick-list in chapter ${ch.find}.`,
  step1Done: "Done: you just did it online.",
  step2: (tools: string) => `Read the 2 pages in chapter ${ch.tools} for your loudest driver: ${tools}.`,
  step2Other: `Read chapter ${ch.types} first. It has all 4 types and the tell for each.`,
  step2Quiet: `Read chapter ${ch.system} for the 8 drivers, and chapter ${ch.types} to find yourself on the scale.`,
  step3: `Take your day-1 photos, then look at chapter ${ch.week} to see what a full week looks like.`,

  offerTitle: "Your profile is the first half of a plan.",
  offerBody:
    "The route built for your whole profile, with the order to add things in and the gates between them, is the first thing the RE5 Masterclass gives you.",
  foundingTitle: "The founding 100.",
  foundingBody:
    "The first 100 members lock their price for life, and in return they are the first case studies: dated photos, read on the call, anonymised. Cancel any time.",
  waitlistButton: "Join the waitlist",
  waitlistNote: "The Masterclass opens to the waitlist first.",
  waitlistDoneTitle: "You’re on the list.",
  waitlistDoneBody: "When the RE5 Masterclass opens, the waitlist hears first, by email.",

  footer:
    "This is a self-check: a read of what you ticked, never a diagnosis. If anything here worries you, a dermatologist is the right next step.",
};

/** "Tools 1 and 2" or "Tool 5", for the shortcut box. */
export function toolsPhrase(nums: number[]): string {
  if (nums.length === 1) return `Tool ${nums[0]}`;
  return `Tools ${nums.slice(0, -1).join(", ")} and ${nums[nums.length - 1]}`;
}
