import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "In my defense, you set me to 6; I assumed we were cremating evidence, not making breakfast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
