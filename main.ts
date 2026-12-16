import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "You spent $58 on a game skin at 2:07 AM. Bold move from someone whose emergency fund is currently just vibes and loose change.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
