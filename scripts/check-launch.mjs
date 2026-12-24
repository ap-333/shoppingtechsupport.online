// Lists business details that still need confirming before launch.
// Exits with an error while any are missing, so it can gate a deployment.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { businessConfig, legalDetails } from "../src/config/business.ts";

const problems = Object.entries(legalDetails)
  .filter(([, { value }]) => !value)
  .map(([key, { label }]) => `legalDetails.${key}: ${label}`);

const source = join(import.meta.dirname, "..", "src");
const digits = businessConfig.phoneTel.slice(2);
const phonePattern = new RegExp(
  `${digits.slice(0, 3)}\\D{0,3}${digits.slice(3, 6)}\\D{0,3}${digits.slice(6)}`,
);
for (const file of readdirSync(source, { recursive: true })) {
  if (!/\.tsx?$/.test(file) || file.endsWith(join("config", "business.ts"))) continue;
  if (phonePattern.test(readFileSync(join(source, file), "utf8")))
    problems.push(`${file}: phone number is typed in directly; use businessConfig`);
}

if (problems.length > 0) {
  console.error(`Not ready to launch. ${problems.length} item(s) to resolve:\n`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exitCode = 1;
} else {
  console.log("All business details are confirmed.");
}
