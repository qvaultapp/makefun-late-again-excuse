const fs = require("fs");
const path = require("path");

const sentence =
  "I left early, but my reflection in the lift doors looked so tired I had to go back and apologise to it.";

function validate(line) {
  if (!line || line.trim().length === 0) {
    throw new Error("The excuse must not be empty.");
  }
  if (line.length > 160) {
    throw new Error(
      "The excuse is " + line.length + " characters; the limit is 160."
    );
  }
  if (/[\r\n]/.test(line) || line.trim() !== line) {
    throw new Error("The excuse must be one clean line.");
  }
}

function writeEntry(outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), sentence + "\n", "utf8");
  fs.writeFileSync(path.join(outDir, "output.txt"), sentence + "\n", "utf8");
  const written = fs.readFileSync(path.join(outDir, "entry.txt"), "utf8");
  if (written.trim() !== sentence) {
    throw new Error("Round-trip verification failed.");
  }
  return outDir;
}

function main() {
  validate(sentence);
  const preferredDir = process.env.OUTPUT_DIR || "/output";
  let outDir;
  try {
    outDir = writeEntry(preferredDir);
  } catch (err) {
    if (preferredDir === "./output") {
      throw err;
    }
    outDir = writeEntry("./output");
  }
  console.log(
    "Excuse written to " + outDir + ": " + sentence.length + " characters."
  );
}

main();
