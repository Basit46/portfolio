import { readFile, rm, writeFile } from "node:fs/promises";

const EMPTY_ROOT = '<div id="root"></div>';
const pagePath = new URL("../dist/index.html", import.meta.url);
const serverDir = new URL("../dist-ssr/", import.meta.url);

const { render } = await import(new URL("entry-server.js", serverDir));
const page = await readFile(pagePath, "utf8");

if (!page.includes(EMPTY_ROOT)) {
  throw new Error("Prerender failed: empty root element not found");
}

const markup = render();
await writeFile(
  pagePath,
  page.replace(EMPTY_ROOT, () => `<div id="root">${markup}</div>`),
);
await rm(serverDir, { recursive: true, force: true });
console.log(`Prerendered index.html (${markup.length} characters)`);
process.exit(0);
