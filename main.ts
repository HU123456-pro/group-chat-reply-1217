// The One Reply That Ends Any Group-Chat Argument — entry program.
// Writes the reply to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Official ruling: whoever messages next has to host. Choose wisely, family.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
