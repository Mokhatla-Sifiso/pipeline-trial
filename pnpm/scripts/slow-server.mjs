// Trial only: tells apt on GitHub's machine to read slowly, in thousands of bytes a second.
import { spawnSync } from "node:child_process";

const limits = { http: 20, https: 20 };

if (process.env.GITHUB_ACTIONS === "true") {
  const lines = Object.entries(limits).map(([way, limit]) => `Acquire::${way}::Dl-Limit "${limit}";\n`);
  const run = spawnSync("sudo", ["tee", "/etc/apt/apt.conf.d/98-slow-server"], { input: lines.join("") });
  if (run.status !== 0) throw new Error("The slow server could not be set up.");
  console.log(`apt reads at most ${limits.http} over http and ${limits.https} over https (0 is no limit).`);
}
