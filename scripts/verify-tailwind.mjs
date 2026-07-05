import { execSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const projectRoot = process.cwd();
const nextDir = join(projectRoot, ".next");

function findCssFiles(dir) {
  const results = [];
  try {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) results.push(...findCssFiles(full));
      else if (entry.name.endsWith(".css")) results.push(full);
    }
  } catch {
    /* .next may not exist yet */
  }
  return results;
}

console.log("Building to verify Tailwind utilities...");
try {
  execSync("npx next build", { cwd: projectRoot, stdio: "inherit" });
} catch {
  process.exit(1);
}

const cssFiles = findCssFiles(nextDir);
if (cssFiles.length === 0) {
  console.error("FAIL: No CSS files found under .next/");
  process.exit(1);
}

const combined = cssFiles.map((f) => readFileSync(f, "utf8")).join("\n");

const checks = [
  { name: ".flex utility", test: () => /\.flex\s*\{/.test(combined) },
  {
    name: "charcoal token",
    test: () => /charcoal|#0f0a0c|#0F0A0C/i.test(combined),
  },
  {
    name: "neon-pink token",
    test: () => /neon-pink|#ff2e88|#FF2E88/i.test(combined),
  },
  { name: "@layer utilities", test: () => /@layer utilities/.test(combined) },
];

let failed = false;
for (const check of checks) {
  if (check.test()) {
    console.log(`PASS: ${check.name}`);
  } else {
    console.error(`FAIL: ${check.name}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("Tailwind verification passed.");
