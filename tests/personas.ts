// Persona check for the self-check engine. Every screen and rule from batches 1–3 has a persona here.
// Run: npm run check:personas
import { read } from "../lib/assessment/profile";
import { kitFields } from "../lib/assessment/kit";
import { Answers } from "../lib/assessment/types";

const base: Answers = {
  Q01_AGE: 32,
  Q02_SEX: "M",
  Q03_SCALE_M: "NW3",
  Q04_START: "slow",
  Q05_OTHER: ["none"],
  T1_HAIR: ["none"],
  T2_SURFACE: ["none"],
  T3_FINGERS: ["none"],
  T4_PRODUCTS: ["none"],
  T5_BODY: ["none"],
  T6_DAYS: ["none"],
  Q12_TAKE: ["none"],
  Q13_ROUTE: "natural_first",
};

let failed = 0;
function expect(name: string, cond: boolean, detail = "") {
  if (cond) console.log(`  ok    ${name}`);
  else {
    failed++;
    console.log(`  FAIL  ${name} ${detail}`);
  }
}

function persona(name: string, overrides: Answers, checks: (r: ReturnType<typeof read>) => void) {
  const r = read({ ...base, ...overrides });
  console.log(`\n${name}  →  loud: ${r.loud.map((d) => `${d.key} ${d.ticked}/${d.total}`).join(", ") || "none"}  screens: ${r.screens.join(",") || "none"}`);
  checks(r);
}

// 1. Classic hormonal man, Norwood III: H1, H2, H3 + H4 from the scale = 4 of 4.
persona("1 hormonal, Norwood III", { T1_HAIR: ["H1", "H2"], T2_SURFACE: ["H3"] }, (r) => {
  expect("hormonal is loudest at 4 of 4", r.loud[0]?.key === "hormonal" && r.loud[0].ticked === 4);
  expect("H4 auto-ticked from the scale", r.drivers.find((d) => d.key === "hormonal")!.ticked === 4);
  expect("hormonal profile line", r.profileLine?.startsWith("Patterned loss") === true);
  expect("no ceiling at Norwood III", r.stage?.pastIII === false);
  expect("stage band mid", r.stage?.band === "mid");
});

// 2. Norwood V: ceiling line; Norwood I does not tick H4.
persona("2 Norwood V", { Q03_SCALE_M: "NW5" }, (r) => {
  expect("past III", r.stage?.pastIII === true);
  expect("band late", r.stage?.band === "late");
});
persona("2b Norwood I", { Q03_SCALE_M: "NW1", T1_HAIR: ["H1"] }, (r) => {
  expect("H4 not ticked at Norwood I", r.drivers.find((d) => d.key === "hormonal")!.ticked === 1);
});

// 3. Smoker who drinks and sits still: O2 once, V4 once.
persona("3 smoke + drink + sedentary", { T6_DAYS: ["SMOKE", "DRINK", "SIT"] }, (r) => {
  const o = r.drivers.find((d) => d.key === "oxidative")!;
  const v = r.drivers.find((d) => d.key === "vascular")!;
  expect("oxidative counts O2 once", o.ticked === 1, `got ${o.ticked}`);
  expect("vascular counts V4 once", v.ticked === 1, `got ${v.ticked}`);
});

// 4. Products sting: counts for inflammatory and scalp surface.
persona("4 products sting", { T4_PRODUCTS: ["STING", "SS3"], T2_SURFACE: ["I1"] }, (r) => {
  expect("inflammatory 2", r.drivers.find((d) => d.key === "inflammatory")!.ticked === 2);
  expect("scalp surface 2", r.drivers.find((d) => d.key === "scalp_surface")!.ticked === 2);
  expect("ranked by share: scalp surface (2/3) above inflammatory (2/4)", r.loud[0]?.key === "scalp_surface" && r.loud[1]?.key === "inflammatory");
});

// 5. Stress pair: oxidative + vascular in the top 2.
persona("5 stress pair", { Q03_SCALE_M: "NW1", T6_DAYS: ["O3", "O4", "SMOKE"], T5_BODY: ["V1"] }, (r) => {
  expect("oxidative and vascular loud", r.loud.map((d) => d.key).includes("oxidative") && r.loud.map((d) => d.key).includes("vascular"));
  expect("stress line", r.profileLine?.startsWith("Loss that tracks") === true);
});

// 6. A tie for second shows 3.
persona("6 tie of 3", {
  Q03_SCALE_M: "NW1",
  T1_HAIR: ["N1", "O1"],
  T5_BODY: ["N2", "N3"],
  T6_DAYS: ["O3", "O4", "N4"],
  T3_FINGERS: ["S1", "S2", "S4"],
}, (r) => {
  // nutritional 4/4, oxidative 3/4, structural 3/4 → tie for second on count and share
  expect("3 shown", r.loud.length === 3, `got ${r.loud.length}`);
  expect("nutritional first", r.loud[0]?.key === "nutritional");
  expect("oxidative before structural by guide order", r.loud[1]?.key === "oxidative" && r.loud[2]?.key === "structural");
});

// 7. Quiet: nothing reaches 2.
persona("7 quiet", { Q03_SCALE_M: "NW1", T1_HAIR: ["O1"] }, (r) => {
  expect("no loud drivers", r.loud.length === 0);
  expect("no profile line", r.profileLine === null);
});

// 8. Scarring: other type, no drivers to Kit.
persona("8 scarring", { Q05_OTHER: ["scar"], T1_HAIR: ["H1", "H2"] }, (r) => {
  expect("other type", r.otherType && r.screens[0] === "scar");
  expect("Kit gets no drivers", kitFields(r).driver_1 === "" && kitFields(r).screen === "scar");
});

// 9. Patches + pulling.
persona("9 patches and pulling", { Q05_OTHER: ["patch", "pull"] }, (r) => {
  expect("both screens", r.screens.join(",") === "patch,pull");
});

// 10. Pure sudden shed is another type; slow-then-shed is not.
persona("10 sudden shed", { Q04_START: "sudden" }, (r) => {
  expect("shed screen, other type", r.otherType && r.screens.includes("shed"));
});
persona("10b slow then shed", { Q04_START: "slow_then_shed", T1_HAIR: ["H1", "H2"] }, (r) => {
  expect("not other type", !r.otherType);
  expect("overlap line", r.shedOnPattern);
  expect("drivers still read", r.loud[0]?.key === "hormonal");
});

// 11. Under 18.
persona("11 under 18", { Q01_AGE: 16 }, (r) => {
  expect("under 18", r.under18);
});

// 12. Medicines: He Shou Wu line, testosterone, booster; none of it in Kit.
persona("12 finasteride + testosterone + booster", {
  T1_HAIR: ["H1", "H2"],
  Q12_TAKE: ["finasteride", "spironolactone", "testosterone", "booster"],
}, (r) => {
  expect("HSW drugs listed", r.hswDrugs.join(",") === "finasteride,spironolactone");
  expect("testosterone and booster cards", r.testosterone && r.booster);
  const f = JSON.stringify(kitFields(r));
  expect("no medicine in Kit", !/finasteride|spironolactone|testosterone|booster/.test(f), f);
});

// 13. Woman, Ludwig II, nutritional-dominant; no ceiling line for Ludwig.
persona("13 woman, Ludwig II", {
  Q02_SEX: "F",
  Q03_SCALE_M: undefined as unknown as string,
  Q03_SCALE_F: "LW2",
  T1_HAIR: ["N1"],
  T5_BODY: ["N2", "N3"],
}, (r) => {
  expect("Ludwig II read", r.stage?.scale === "Ludwig" && r.stage.level === "II" && r.stage.band === "mid");
  expect("no ceiling for Ludwig", r.stage?.pastIII === false);
  expect("nutritional loudest", r.loud[0]?.key === "nutritional");
  expect("nutritional line", r.profileLine?.startsWith("Diffuse thinning") === true);
  expect("H4 ticked from Ludwig II", r.drivers.find((d) => d.key === "hormonal")!.ticked === 1);
});

// 14. Not sure of the scale: no stage, no H4.
persona("14 scale unsure", { Q03_SCALE_M: "unsure", T1_HAIR: ["H1"] }, (r) => {
  expect("no stage", r.stage === null);
  expect("hormonal 1", r.drivers.find((d) => d.key === "hormonal")!.ticked === 1);
  expect("Kit stage unsure", kitFields(r).stage === "unsure");
});

console.log(failed ? `\n${failed} check(s) FAILED` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
