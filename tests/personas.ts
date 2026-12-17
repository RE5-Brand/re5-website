// Persona check for the self-check engine. Every screen and rule has a persona here: batches 1–3 (2026-11-04) and the
// accuracy pass (2026-12-17, Work/Phase1/Self-Check-Accuracy-Review-v1.md), including its 8 test people (A to H).
// Run: npm run check:personas
import { read } from "../lib/assessment/profile";
import { kitFields } from "../lib/assessment/kit";
import { questionsFor } from "../lib/assessment/questions";
import { COPY, DRIVER_DETAIL, DRIVER_TOOLS, GATED_TOOLS, PROFILE_LINES, SCREEN_CARDS, TOOLS } from "../lib/assessment/copy";
import { Answers, DriverKey } from "../lib/assessment/types";

const base: Answers = {
  Q01_AGE: 32,
  Q02_SEX: "M",
  Q03_SCALE_M: "NW3",
  Q04_START: "slow",
  Q05_OTHER: ["none"],
  T1_HAIR: ["none"],
  T2_SCALP: ["none"],
  T3_TRY: ["none"],
  T4_TRIED: ["none"],
  T5_BODY: ["none"],
  T6_DAYS: ["none"],
  Q12_TAKE: ["none"],
  Q13_ROUTE: "natural_first",
};
const woman: Answers = { Q02_SEX: "F", Q03_SCALE_M: undefined as unknown as string, Q03_SCALE_F: "LW2" };

let failed = 0;
function expect(name: string, cond: boolean, detail = "") {
  if (cond) console.log(`  ok    ${name}`);
  else {
    failed++;
    console.log(`  FAIL  ${name} ${detail}`);
  }
}

type R = ReturnType<typeof read>;
const loudKeys = (r: R) => r.loud.map((d) => d.key).join(",");
const count = (r: R, k: DriverKey) => r.drivers.find((d) => d.key === k)!.ticked;

function persona(name: string, overrides: Answers, checks: (r: R) => void) {
  const r = read({ ...base, ...overrides });
  console.log(
    `\n${name}  →  base: ${r.base.join(",") || "none"}  loud: ${r.loud.map((d) => `${d.key} ${d.ticked}/${d.total}${d.star ? "★" : ""}`).join(", ") || "none"}  screens: ${r.screens.join(",") || "none"}`
  );
  checks(r);
}

// ── The review's 8 test people ───────────────────────────────────────

persona("A man, Norwood III, nothing else true", {}, (r) => {
  expect("base is hormonal + growth signalling", r.base.join(",") === "hormonal,growth_signalling");
  expect("nothing else loud", r.loud.length === 0);
  expect("hormonal-dominant line", r.profileLine === PROFILE_LINES.base);
  expect("Kit driver_1 hormonal, so E0 names Tools 1 and 2", kitFields(r).driver_1 === "hormonal");
  expect("Kit base field", kitFields(r).base === "hormonal,growth_signalling");
});

persona("B man, natural only, saw palmetto: shedding slowed, nothing back", {
  Q13_ROUTE: "natural_only",
  T1_HAIR: ["H1"],
  T4_TRIED: ["BRAKE"],
}, (r) => {
  expect("growth signalling in the base without a drug", r.base.includes("growth_signalling"));
  expect("the brake line", r.brakeNoRegrowth);
  expect("the brake line counts for no driver", r.loud.length === 0);
});

persona("C the same man, on finasteride", {
  T1_HAIR: ["H1"],
  T4_TRIED: ["BRAKE"],
  Q12_TAKE: ["finasteride"],
}, (r) => {
  expect("same read as B", r.base.join(",") === "hormonal,growth_signalling" && r.loud.length === 0 && r.brakeNoRegrowth);
});

persona("D man, Norwood II, short sleep, stress, desk job, cold hands", {
  Q03_SCALE_M: "NW2",
  T5_BODY: ["V1"],
  T6_DAYS: ["O3", "O4", "SIT"],
}, (r) => {
  expect("hormonal in the base, never outranked", r.base.includes("hormonal"));
  expect("oxidative + vascular on top", loudKeys(r) === "oxidative,vascular");
  expect("stress line", r.profileLine === PROFILE_LINES.stress);
  expect("Kit driver_1 oxidative, base kept", kitFields(r).driver_1 === "oxidative" && kitFields(r).base.includes("hormonal"));
});

persona("E woman, Ludwig II, vegetarian, heavy periods", { ...woman, T5_BODY: ["N5"], T6_DAYS: ["N3"] }, (r) => {
  expect("base is growth signalling only", r.base.join(",") === "growth_signalling");
  expect("nutritional loud, 2 of 5", loudKeys(r) === "nutritional" && r.loud[0].total === 5);
  expect("nutritional line", r.profileLine === PROFILE_LINES.nutritional);
  expect("hormonal counted for women: Ludwig II ticks H2", count(r, "hormonal") === 1);
});

persona("F man let down by products: worked, then stopped", { T4_TRIED: ["S3"] }, (r) => {
  expect("1 tick, 1 driver", count(r, "structural") === 1 && count(r, "vascular") === 0 && count(r, "scalp_surface") === 0);
});

persona("G man, Norwood I, on SARMs", { Q03_SCALE_M: "NW1", Q04_START: "none_yet", Q12_TAKE: ["anabolic"] }, (r) => {
  expect("no base at Norwood I", r.base.length === 0);
  expect("hormonal runs on the ★ line", loudKeys(r) === "hormonal" && r.loud[0].star && r.loud[0].ticked === 1);
  expect("anabolic card", r.anabolic);
  expect("hormonal line", r.profileLine === PROFILE_LINES.hormonal);
  expect("no medicine in Kit", !/anabolic|steroid|SARM/i.test(JSON.stringify(kitFields(r))));
});

persona("H man, Norwood II, seborrheic scalp", {
  Q03_SCALE_M: "NW2",
  T2_SCALP: ["SS1", "SS2", "I1", "I4"],
  T4_TRIED: ["STING"],
}, (r) => {
  expect("scalp surface 3, inflammatory 3", count(r, "scalp_surface") === 3 && count(r, "inflammatory") === 3);
  expect("scalp surface first by the guide's order", loudKeys(r) === "scalp_surface,inflammatory");
  expect("the surface comes first", r.profileLine === PROFILE_LINES.inflammatory);
});

// ── The rules ────────────────────────────────────────────────────────

persona("1 Norwood V", { Q03_SCALE_M: "NW5" }, (r) => {
  expect("past III", r.stage?.pastIII === true);
  expect("band late", r.stage?.band === "late");
});

persona("2 not sure of the scale, slow loss", { Q03_SCALE_M: "unsure" }, (r) => {
  expect("no stage", r.stage === null);
  expect("base from slow loss", r.base.includes("hormonal"));
  expect("Kit stage unsure", kitFields(r).stage === "unsure");
});
persona("2b not sure of the scale, no loss yet", { Q03_SCALE_M: "unsure", Q04_START: "none_yet" }, (r) => {
  expect("no base", r.base.length === 0);
});

persona("3 smoke + drink + sit", { T6_DAYS: ["SMOKE", "DRINK", "SIT"] }, (r) => {
  expect("oxidative counts O2 once", count(r, "oxidative") === 1);
  expect("vascular counts V4 once", count(r, "vascular") === 1);
});

persona("4 crown barely moves: structural and vascular", { T3_TRY: ["CROWN", "S2"] }, (r) => {
  expect("structural 2", count(r, "structural") === 2);
  expect("vascular 1", count(r, "vascular") === 1);
  expect("structural loud", loudKeys(r) === "structural");
  expect("combination line on a base", r.profileLine === PROFILE_LINES.combination);
});

persona("5 a tie for second shows 3", {
  Q03_SCALE_M: "NW1",
  Q04_START: "none_yet",
  T1_HAIR: ["N1", "O1"],
  T5_BODY: ["N4"],
  T6_DAYS: ["O3", "O4", "N3"],
  T3_TRY: ["CROWN", "S2", "S4"],
}, (r) => {
  expect("3 shown", r.loud.length === 3, `got ${r.loud.length}`);
  expect("guide order: nutritional, oxidative, structural", loudKeys(r) === "nutritional,oxidative,structural", loudKeys(r));
});

persona("6 a ★ line ranks first", { T5_BODY: ["N2", "V1"], T6_DAYS: ["O3", "O4", "SIT"] }, (r) => {
  expect("nutritional first on 1 ★ tick", r.loud[0]?.key === "nutritional" && r.loud[0].ticked === 1);
  expect("then oxidative, vascular tied with it", loudKeys(r) === "nutritional,oxidative,vascular", loudKeys(r));
  expect("nutritional line", r.profileLine === PROFILE_LINES.nutritional);
});

persona("7 quiet: no loss yet, nothing loud", { Q03_SCALE_M: "NW1", Q04_START: "none_yet", T1_HAIR: ["O1"] }, (r) => {
  expect("no base, no loud", r.base.length === 0 && r.loud.length === 0);
  expect("no profile line", r.profileLine === null);
  expect("Kit gets no drivers", kitFields(r).driver_1 === "" && kitFields(r).base === "");
});

persona("8 woman, Ludwig I, PCOS signs", { ...woman, Q03_SCALE_F: "LW1", T5_BODY: ["H4"] }, (r) => {
  expect("hormonal 2 of 5, ★", count(r, "hormonal") === 2 && r.loud[0]?.key === "hormonal" && r.loud[0].star);
  expect("hormonal line", r.profileLine === PROFILE_LINES.hormonal);
});

persona("9 woman on HRT: no hormonal tick", { ...woman, Q12_TAKE: ["hormone"] }, (r) => {
  expect("hormonal is the Ludwig line only", count(r, "hormonal") === 1);
  expect("no testosterone card", !r.testosterone && !r.anabolic);
});

persona("10 woman, nothing loud", { ...woman }, (r) => {
  expect("base growth signalling, no profile line", r.base.join(",") === "growth_signalling" && r.profileLine === null);
  expect("Kit: no driver, base kept", kitFields(r).driver_1 === "" && kitFields(r).base === "growth_signalling");
});

persona("11 women's lines never count for a man", { T5_BODY: ["N5", "H4", "H5"] }, (r) => {
  expect("nothing counted", count(r, "nutritional") === 0 && count(r, "hormonal") === 0);
});

persona("12 the early shed", { T4_TRIED: ["SHED_FIRST"] }, (r) => {
  expect("early shed line, no driver", r.shedAtFirst && r.loud.length === 0);
});

persona("13 scarring, beside the drivers (his note, 2026-12-17)", { Q05_OTHER: ["scar"], T1_HAIR: ["H1"] }, (r) => {
  expect("other type", r.otherType && r.screens[0] === "scar");
  expect("the base is still read", r.base.includes("hormonal") && r.base.includes("growth_signalling"));
  expect("Kit gets the drivers, the base and the screen", kitFields(r).driver_1 === "hormonal" && kitFields(r).base === "hormonal,growth_signalling" && kitFields(r).screen === "scar");
});

persona("13b his own run: Norwood II, ticked pulling by mistake", { Q05_OTHER: ["pull"], T2_SCALP: ["SS1", "SS2"] }, (r) => {
  expect("the drivers still show", r.base.length === 2 && r.loud[0]?.key === "scalp_surface");
  expect("pulling shows beside them", r.otherType && r.screens.join(",") === "pull");
  expect("Kit sends the driver", kitFields(r).driver_1 === "scalp_surface" && kitFields(r).screen === "pull");
});

persona("14 patches and pulling", { Q05_OTHER: ["patch", "pull"] }, (r) => {
  expect("both screens", r.screens.join(",") === "patch,pull");
});

persona("15 sudden shed", { Q04_START: "sudden" }, (r) => {
  expect("shed screen, other type", r.otherType && r.screens.includes("shed"));
});
persona("15b slow then shed", { Q04_START: "slow_then_shed" }, (r) => {
  expect("not other type", !r.otherType);
  expect("overlap line", r.shedOnPattern);
  expect("base still read", r.base.includes("hormonal"));
});

persona("16 under 18", { Q01_AGE: 16 }, (r) => {
  expect("under 18", r.under18);
});

persona("17 finasteride + spironolactone + testosterone + booster", {
  Q12_TAKE: ["finasteride", "spironolactone", "testosterone", "booster"],
}, (r) => {
  expect("HSW drugs listed", r.hswDrugs.join(",") === "finasteride,spironolactone");
  expect("testosterone and booster cards", r.testosterone && r.booster);
  const f = JSON.stringify(kitFields(r));
  expect("no medicine in Kit", !/finasteride|spironolactone|testosterone|booster/.test(f), f);
});

persona("18 woman, Ludwig II, stage read", { ...woman }, (r) => {
  expect("Ludwig II read", r.stage?.scale === "Ludwig" && r.stage.level === "II" && r.stage.band === "mid");
  expect("no ceiling for Ludwig", r.stage?.pastIII === false);
});

// ── The screens each reader sees ─────────────────────────────────────

const tickLines = (sex: "M" | "F") =>
  questionsFor(sex)
    .filter((q) => q.part === 2)
    .reduce((n, q) => n + q.options!.filter((o) => !o.none).length, 0);
console.log("\nscreens");
expect("13 screens for a man", questionsFor("M").length === 13);
expect("the last check is the last screen", questionsFor("M").at(-1)!.id === "Q05_OTHER" && questionsFor("F").at(-1)!.id === "Q05_OTHER");
expect("Part 1 has 4 screens", questionsFor("M").filter((q) => q.part === 1).length === 4);
expect("a man sees 26 lines", tickLines("M") === 26, `got ${tickLines("M")}`);
expect("a woman sees 29 lines", tickLines("F") === 29, `got ${tickLines("F")}`);
expect("growth signalling has no lines", read(base).drivers.find((d) => d.key === "growth_signalling")!.total === 0);

// ── His second notes (2026-12-17): no chapter or tool numbers on the reader's page, no founding 20 ────────

console.log("\nwhat the reader reads");
const shown = JSON.stringify({ COPY: { ...COPY, baseBody: COPY.baseBody(2) }, DRIVER_DETAIL, SCREEN_CARDS, q: questionsFor("M").concat(questionsFor("F")) });
expect("no chapter numbers", !/chapter \d|chapters? \$\{|ch\. ?\d/i.test(shown), (shown.match(/.{30}chapter \d.{20}/i) ?? [""])[0]);
expect("no tool numbers", !/Tools? \d/.test(shown), (shown.match(/.{30}Tools? \d.{20}/) ?? [""])[0]);
expect("no founding 20", !/founding/i.test(shown));
expect("every multi screen keeps a None line", questionsFor("F").filter((q) => q.kind === "multi").every((q) => q.options!.some((o) => o.none)));


// ── His third notes (2026-12-17) ────────
console.log("\nhis third notes");
const sentences = (t: string) => t.split(/(?<=[.!?])\s+/).filter(Boolean).length;
expect("every driver explained in 2 or 3 sentences", Object.values(DRIVER_DETAIL).every((t) => sentences(t) >= 2 && sentences(t) <= 3),
  Object.entries(DRIVER_DETAIL).filter(([, t]) => sentences(t) < 2 || sentences(t) > 3).map(([k]) => k).join(", "));
expect("He Shou Wu is gated, so never a first step", Boolean(GATED_TOOLS[2]) && TOOLS[2].startsWith("He Shou Wu"));
expect("every driver has an ungated first tool", Object.values(DRIVER_TOOLS).every((ns) => ns.some((n) => !GATED_TOOLS[n])));
expect("no alcohol-free-days line", !/alcohol-free/i.test(shown));
expect("the drink line says 3 or more days", questionsFor("M").some((q) => q.options?.some((o) => o.id === "DRINK" && /3 or more days/.test(o.text))));

console.log(failed ? `\n${failed} check(s) FAILED` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
