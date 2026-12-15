// Renders scripts/og.html to public/og-2.png (1200x630) with headless Edge or Chrome.
// Usage: npm run og
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const browser = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => existsSync(p));
if (!browser) {
  console.error("No Edge or Chrome found to render the OG image.");
  process.exit(1);
}

const out = resolve("public/og-2.png");
execFileSync(browser, [
  "--headless",
  "--disable-gpu",
  "--hide-scrollbars",
  "--allow-file-access-from-files",
  "--force-device-scale-factor=1",
  "--window-size=1200,630",
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "og-"))}`,
  `--screenshot=${out}`,
  pathToFileURL(resolve("scripts/og.html")).href,
]);
console.log(`Wrote ${out}`);
