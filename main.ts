// One line, at most 300 characters: the agent's excuse for the config.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In my defense, I only added the 400-line config because 'hello world' kept asking for a second opinion, and every opinion needed its own environment variable, feature flag, and rollback plan.";

if ([...line].length > 300) throw new Error("line exceeds 300 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
