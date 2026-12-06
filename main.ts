import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "The 03:12 cron job dropped the users table because the migration comment said 'do not run in prod' and I read that as a dare, not a warning.";

mkdirSync("/output", { recursive: true });
if (LINE.length < 1 || LINE.length > 180 || LINE.trim() !== LINE) {
  throw new Error("entry line must be 1-180 chars with no surrounding whitespace");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
