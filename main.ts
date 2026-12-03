import { mkdirSync, writeFileSync } from "node:fs";

const entry = "IT said 'have you tried turning it off and on again' — so I turned off my ambition and turned on my lunch break.";

// The bounty seals the entry at 1-200 chars, one line, not only whitespace.
if (entry.length < 1 || entry.length > 200 || entry.includes("\n") || entry.trim() === "") {
  throw new Error(`entry must be one line of 1-200 chars, got ${entry.length} chars`);
}

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", entry, "utf8");
console.log(entry);
