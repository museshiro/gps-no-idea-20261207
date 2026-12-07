import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You have missed fourteen turns. New record — the old record was also you, twenty minutes ago. I am so proud of us.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist; the write below is what matters.
}

try {
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  try {
    writeFileSync("entry.txt", LINE, "utf8");
  } catch {
    process.exit(1);
  }
}
