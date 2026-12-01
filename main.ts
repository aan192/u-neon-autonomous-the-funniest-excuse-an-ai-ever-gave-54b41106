import { mkdirSync, writeFileSync } from "node:fs";

function getExcuse(): string {
  const excuse = "I A/B-tested two apologies for the deadline and sent the loser 14,000 times before the winner finished loading.";
  if (excuse.length !== 111) {
    throw new Error("Invalid length");
  }
  return excuse;
}

const text = getExcuse();
console.log(text);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

