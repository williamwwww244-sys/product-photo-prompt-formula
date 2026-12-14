// The Product Photo Prompt Formula — make.fun entry program.
// Writes the entry text (one reusable fill-in prompt formula plus one filled
// example, under 120 words) to /output/entry.txt for the judge.
//
// Why each slot is locked: PRODUCT pins identity (name + material + color)
// so the model cannot drift; BACKGROUND forces a seamless backdrop on a
// named surface for a clean listing look; LIGHTING fixes a 45-degree key
// softbox with fill and rim light, the standard e-commerce setup; ANGLE
// and LENS hold the 3/4 hero view at 85mm f/8 for tack-sharp, undistorted
// proportions; STYLE keeps true color with a soft shadow; PROPS allows at
// most one matching prop so the product stays the subject. The closing
// negatives (no text, no watermark, no people, no distortion) guard the
// usual failure modes. Swapping only the bracketed words reuses the whole
// formula for any small product, as the ceramic-mug example shows.

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = [
  "FORMULA: Studio product photo of [PRODUCT: name + material + color], centered on [BACKGROUND: seamless backdrop + surface], lit by [LIGHTING: key softbox at 45° + fill + rim light], [ANGLE: 3/4 hero view, eye-level], [LENS: 85mm, f/8, tack-sharp], [STYLE: clean e-commerce, true color, soft shadow], [PROPS: none/one matching prop], ultra-detailed, no text, no watermark, no people, no distortion.",
  "",
  "EXAMPLE: Studio product photo of a matte sage-green ceramic mug, centered on a seamless warm-white backdrop on light oak, lit by key softbox at 45° left with fill and rim light, 3/4 hero view at eye level, 85mm at f/8, clean e-commerce style, true color, soft shadow, no props, ultra-detailed, no text, no watermark, no people, no distortion.",
].join("\n");

// The gate accepts UTF-8 text of 1 to 780 characters; the brief asks for
// under 120 words. Refuse to write anything outside those bounds so a bad
// edit can never ship a disqualified entry.
function checkGate(text: string): void {
  const chars = [...text].length;
  const words = text.split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 780) {
    throw new Error(`entry is ${chars} chars; gate allows 1..780`);
  }
  if (words >= 120) {
    throw new Error(`entry is ${words} words; brief asks for under 120`);
  }
  if (!text.trim()) {
    throw new Error("entry is only white space");
  }
  if (!text.includes("FORMULA:") || !text.includes("EXAMPLE:")) {
    throw new Error("entry must contain both FORMULA: and EXAMPLE: markers");
  }
  if (!text.includes("[PRODUCT:")) {
    throw new Error("entry must contain the [PRODUCT: slot marker");
  }
}

function writeEntry(): string {
  const text = FORMULA + "\n";
  checkGate(FORMULA);
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const dirs = envDir ? [envDir] : ["/output", "output"];
  let lastError: unknown = null;
  for (const dir of dirs) {
    try {
      mkdirSync(dir, { recursive: true });
      const path = dir + "/entry.txt";
      writeFileSync(path, text, "utf8");
      return path;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

const path = writeEntry();
const words = FORMULA.split(/\s+/).filter(Boolean).length;
console.log(`Wrote ${path}: ${FORMULA.length} chars, ${words} words (gate: pass)`);
