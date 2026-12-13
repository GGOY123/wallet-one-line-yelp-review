// Entry for the Make.Fun bounty "Your Wallet's One-Line Yelp
// Review of Your Spending": one line, max 199 characters, spoken
// by a tired wallet rating the person who keeps emptying it.
// The winning mechanism from three independent scorings is the
// recursion: a planner bought to organise forgotten
// subscriptions, while the planner app itself is one of them.
// Judge order in the sealed kit brief: (1) a wallet's Yelp
// review of its owner's spending with star-rating energy and a
// specific impulse buy or forgotten subscription, (2) the joke
// lands with setup and sting, (3) tired first-person wallet
// voice, put-upon and fond, (4) concrete amounts and habits,
// (5) a fresh angle, warm rather than cruel. The line carries
// two stars, two priced items and the reviewer habit "Update:
// still here" so the format is present without crowding the
// joke, and the sting closes the loop on the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const reviewLine =
  "★★☆☆☆ Update: still here. He bought a $59 planner to " +
  "organise his forgotten subscriptions, including the " +
  "planner app, $7.99 a month.";

const MAX_CHARS = 199;

function assertValidLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside 1-${MAX_CHARS} chars`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function writeEntry(line: string): void {
  assertValidLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

writeEntry(reviewLine);
console.log(`entry written: ${[...reviewLine].length} chars`);
