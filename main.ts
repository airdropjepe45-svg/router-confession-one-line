// One Line: Your Wi-Fi Router Finally Confesses — the first thing the
// router says, written to /output/entry.txt, identical bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "I die during the villain's monologue because you've answered him 214 nights in a row, and I'm blocking his only friend.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, confession, "utf8");
