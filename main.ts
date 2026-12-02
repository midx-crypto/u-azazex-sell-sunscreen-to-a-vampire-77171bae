// Sell Sunscreen to a Vampire — one-line entry.
// Writes the single selling line to /output/entry.txt.
// Node 22, stdlib only. No network, no secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Vampire, one smear of sunscreen and the daytime is yours: the school run, the dentist's waiting room, the DMV queue, all without bursting into flames.";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only white space.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
