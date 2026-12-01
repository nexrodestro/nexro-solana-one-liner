import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "Read one article for two cents on Solana.",
  "No subscription, no sign-up, just the story.",
];
const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
