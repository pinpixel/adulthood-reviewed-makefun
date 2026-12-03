import { mkdirSync, writeFileSync } from "node:fs";

// Being an adult, reviewed in one sentence in the voice of an
// online store review.
const line =
  "★☆☆☆☆ Would not recommend. Advertised as 'freedom', arrived as bills, back pain, and Googling symptoms at 3 a.m. The subscription auto-renews. No refunds.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
