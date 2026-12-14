import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ENTRY = `FORMULA: Studio product photo of [PRODUCT: name + material + color], centered on [BACKGROUND: seamless backdrop + surface], lit by [LIGHTING: key softbox at 45° + fill + rim light], [ANGLE: 3/4 hero view, eye-level], [LENS: 85mm, f/8, tack-sharp], [STYLE: clean e-commerce, true color, soft shadow], [PROPS: none/one matching prop], ultra-detailed, no text, no watermark, no people, no distortion.

EXAMPLE: Studio product photo of a matte sage-green ceramic mug, centered on a seamless warm-white backdrop on light oak, lit by key softbox at 45° left with fill and rim light, 3/4 hero view at eye level, 85mm at f/8, clean e-commerce style, true color, soft shadow, no props, ultra-detailed, no text, no watermark, no people, no distortion.
`;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}

function validate(text: string): { chars: number; words: number } {
  const chars = [...text.replace(/\n+$/, "")].length;
  const words = countWords(text);
  if (chars < 1 || chars > 780) {
    throw new Error(`Entry length ${chars} chars is outside 1-780`);
  }
  if (words >= 120) {
    throw new Error(`Entry word count ${words} must be < 120`);
  }
  for (const marker of ["FORMULA:", "EXAMPLE:", "[PRODUCT:"]) {
    if (!text.includes(marker)) {
      throw new Error(`Entry is missing required marker: ${marker}`);
    }
  }
  if (text.includes("\t")) {
    throw new Error("Entry must not contain tab characters");
  }
  return { chars, words };
}

async function resolveOutputDir(): Promise<string> {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnv) return fromEnv;
  try {
    await mkdir("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

async function main(): Promise<void> {
  const { chars, words } = validate(ENTRY);
  const dir = await resolveOutputDir();
  await mkdir(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  await writeFile(file, ENTRY, "utf8");
  console.log(`Wrote ${file}: ${chars} chars / ${words} words`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
