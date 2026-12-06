import { mkdir, writeFile } from "node:fs/promises";

const line =
  "I opened 47 tabs to fix one typo and now tab 47 says the typo is load-bearing, so legally I can't touch it.";
const outputPath = "/output/entry.txt";

await mkdir("/output", { recursive: true });
await writeFile(outputPath, `${line}\n`, "utf8");
console.log(line);
