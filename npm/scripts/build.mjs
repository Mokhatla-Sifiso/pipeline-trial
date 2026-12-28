import { mkdirSync, writeFileSync } from "node:fs";
import { heading, padding, size } from "../src/page.mjs";

mkdirSync(".next/cache", { recursive: true });
writeFileSync(".next/index.html", `<!doctype html><title>t</title><h1>${heading}</h1><p>${size}</p>${padding}\n`);
writeFileSync(".next/cache/marker", "This file must not be in the kept build.\n");
