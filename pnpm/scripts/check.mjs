import { readFileSync } from "node:fs";
import { size } from "../src/page.mjs";

const source = readFileSync("src/page.mjs", "utf8");
const passes = {
  types: () => typeof size === "number",
  lint: () => !/\bvar /.test(source),
  format: () => source.endsWith("\n") && !/[ \t]$/m.test(source),
};
const mode = process.argv[2];
if (!passes[mode]?.()) {
  console.error(`The ${mode} check failed.`);
  process.exit(1);
}
console.log(`The ${mode} check passed.`);
