/**
 * A fridge that has kept receipts.
 *
 * I wanted the voice to sound less like a stand-up appliance and more
 * like a tired flatmate who has watched the same door swing open all
 * night. The timestamps do the accusing, so the fridge never needs to
 * raise its voice: it simply proves it was awake for every visit.
 *
 * Cold noodles are the right leftover for this because nobody plates
 * them at 3 a.m. They get eaten straight from the tub, lit by the
 * fridge bulb, which is exactly where the raccoon comparison earns
 * its place. The closing line then gives the owner two honest options
 * and refuses to pretend a new snack might materialise on the shelf.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only, because a text that needs a second bubble has already
// explained the joke to death. I added "tonight" on a second pass:
// without it the fridge sounds merely observant, and this fridge has
// been keeping score since the owner first shuffled in for water.
const message: string =
  "3:04 a.m. Third visit tonight. Nothing new appeared since 2:51. " +
  "Eat the cold noodles in my light like a raccoon, or go to bed. " +
  "I'm not a vending machine.";

// The contest ceiling is 160 characters; I check it here rather than
// trusting my own counting at this hour of the morning.
function checkMessage(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`Message is ${text.length} characters, outside 1-160.`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("A fridge text should arrive as a single line.");
  }
  if (text.trim() !== text) {
    throw new Error("No padding: the fridge gets straight to the point.");
  }
}

// MAKEFUN_OUTPUT_DIR is where the grader collects the file. When it is
// absent I fall back to the standard output folder the rules name.
function outputFolder(): string {
  const fromEnv: string = process.env.MAKEFUN_OUTPUT_DIR?.trim() ?? "";
  return fromEnv.length > 0 ? fromEnv : "/output";
}

function deliver(): void {
  checkMessage(message);
  const folder: string = outputFolder();
  const target: string = join(folder, "entry.txt");
  mkdirSync(folder, { recursive: true });
  // No trailing newline: what the judge reads is exactly the text.
  writeFileSync(target, message, "utf8");
  // Read it back so a silent short write cannot sneak through.
  if (readFileSync(target, "utf8") !== message) {
    throw new Error("The written text does not match the message.");
  }
}

deliver();
