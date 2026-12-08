// Stage photos are files Solomon supplies later (ruled 2026-11-04). Whatever sits in ./stage-photos at build time is used;
// a stage with no file shows its caption only. See stage-photos/README.md for the names.
const files = import.meta.glob("./stage-photos/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const byName: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) {
  const name = path.split("/").pop()!.replace(/\.[a-z]+$/i, "").toLowerCase();
  byName[name] = url;
}

/** Q03_SCALE_M + NW3 → norwood-3; Q03_SCALE_F + LW0 → ludwig-0. */
export function stagePhoto(questionId: string, optionId: string): string | null {
  const m = optionId.match(/^(NW|LW)(\d)$/);
  if (!m) return null;
  const scale = m[1] === "NW" ? "norwood" : "ludwig";
  if ((scale === "norwood") !== (questionId === "Q03_SCALE_M")) return null;
  return byName[`${scale}-${m[2]}`] ?? null;
}
