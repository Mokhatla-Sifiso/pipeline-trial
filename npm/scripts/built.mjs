import { statSync } from "node:fs";

const LIMIT = 1000;
const bytes = statSync(".next/index.html").size;
console.log(`After the build: the page has ${bytes} bytes of at most ${LIMIT}.`);
process.exit(bytes <= LIMIT ? 0 : 1);
