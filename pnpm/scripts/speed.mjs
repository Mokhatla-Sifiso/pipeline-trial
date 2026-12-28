import { mkdirSync, statSync, writeFileSync } from "node:fs";

const LIMIT = 2000;
const bytes = statSync(".next/index.html").size;
mkdirSync("lighthouse-reports", { recursive: true });
writeFileSync("lighthouse-reports/size.txt", `${bytes}\n`);
console.log(`The page has ${bytes} bytes of at most ${LIMIT}.`);
process.exit(bytes <= LIMIT ? 0 : 1);
