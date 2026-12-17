// Stage photos are files Solomon supplies (ruled 2026-11-04). Whatever sits in ./stage-photos at build time is used.
// Until a stage has a photo, it shows its drawing from ./stage-drawings (2026-12-17, his note: "there should be a photo
// to show what norwood scale looks like"). A photo with the same name always wins over the drawing.
// See stage-photos/README.md for the names.
const photos = import.meta.glob("./stage-photos/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const drawings = import.meta.glob("./stage-drawings/*.svg", { eager: true, query: "?url", import: "default" }) as Record<
  string,
  string
>;
const typePhotos = import.meta.glob("./type-photos/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function byName(files: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [path, url] of Object.entries(files)) out[path.split("/").pop()!.replace(/\.[a-z]+$/i, "").toLowerCase()] = url;
  return out;
}
const PHOTO = byName(photos);
const DRAWING = byName(drawings);
const TYPE = byName(typePhotos);

/** Q03_SCALE_M + NW3 → norwood-3; Q03_SCALE_F + LW0 → ludwig-0. A supplied photo first, else the drawing. */
export function stagePhoto(questionId: string, optionId: string): string | null {
  const m = optionId.match(/^(NW|LW)(\d)$/);
  if (!m) return null;
  const scale = m[1] === "NW" ? "norwood" : "ludwig";
  if ((scale === "norwood") !== (questionId === "Q03_SCALE_M")) return null;
  const name = `${scale}-${m[2]}`;
  return PHOTO[name] ?? DRAWING[name] ?? null;
}

/** A figure for a screen (the scalp test): a supplied photo with the same name wins over the drawing. */
export function figure(name: string): string | null {
  return PHOTO[name] ?? DRAWING[name] ?? null;
}

/** A photo beside a line on the last check. */
export function typePhoto(name: string): string | null {
  return TYPE[name] ?? null;
}
