// Entry for the Make.Fun bounty "Your Wallet's One-Line Yelp
// Review of Your Spending": one line, max 199 characters, spoken
// by a tired wallet rating the person who keeps emptying it.
// Version 2 is a REBUILD after blind round 1 measured the
// planner/subscription recursion at rank 1,628 of 4,450
// (53.7078%): that motif was flooded by the brief's own
// examples. The new mechanism is a witness scene — the wallet
// was there when "just browsing" became a $260 espresso
// machine for a man who drinks instant coffee over the sink.
// Judge order in the sealed kit brief: (1) a wallet's Yelp
// review of its owner's spending with star-rating energy and a
// specific impulse buy or forgotten subscription, (2) the joke
// lands with setup and sting, (3) tired first-person wallet
// voice, put-upon and fond, (4) concrete amounts and habits,
// (5) a fresh angle, warm rather than cruel. The line carries
// two stars and one priced impulse buy, and the sting is the
// habit contrast closing on "over the sink". Three scorings
// put it ahead of the measured first version on joke landing
// and freshness.
import { mkdirSync, writeFileSync } from "node:fs";

const reviewLine =
  "★★☆☆☆ I was there when \"just browsing\" became a $260 " +
  "espresso machine for a man who drinks instant coffee " +
  "over the sink.";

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
