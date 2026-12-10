// Injects the server-rendered app into dist/index.html so the page has real
// content before (and without) JavaScript. Runs after both Vite builds.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const distHtml = resolve("dist/index.html");
const ssrEntry = pathToFileURL(resolve("dist-ssr/entry-server.js")).href;

const { render } = await import(ssrEntry);
const html = readFileSync(distHtml, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error("Root marker not found in dist/index.html");

writeFileSync(distHtml, html.replace(marker, `<div id="root">${render()}</div>`));
rmSync(resolve("dist-ssr"), { recursive: true, force: true });
console.log("Prerendered dist/index.html");
