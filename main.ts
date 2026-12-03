import { mkdirSync, writeFileSync } from "node:fs";

// The Router's Alibi — one line, in the router's own voice:
// it dropped the connection at the worst possible moment (mid-vows)
// not because it failed, but because it could not watch the lie.
const LINE =
  "I cut out right when you said 'I do' because even I couldn't watch you lie like that.";

// Gate the line the same way the sealed scorer does: 1-140 chars,
// not only whitespace. Deterministic: same bytes on every run.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error("entry line outside the 1-140 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
