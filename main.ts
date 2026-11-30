import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  'revert: Friday 4:59pm "trust me, it\'s fine" — Monday prod is down, it was not fine';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
