// The router finally gets to explain itself, in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const excuse =
  "I didn't drop you — 43 devices, a 4K stream, your smart fridge and the neighbour's microwave all grabbed me at once, so I blinked red and played dead until the queue gave up.";

function writeEntry(text: string): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text + "\n", "utf8");
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    const localDir = join(here, "output");
    mkdirSync(localDir, { recursive: true });
    writeFileSync(join(localDir, "entry.txt"), text + "\n", "utf8");
  }
}

writeEntry(excuse);
console.log(excuse);
console.log(`characters: ${excuse.length}`);
