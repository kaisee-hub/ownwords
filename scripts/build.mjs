import { readFile, mkdir, writeFile, cp, rm } from "node:fs/promises";
const html = await readFile("ui/index.html", "utf8");
const css = await readFile("ui/style.css", "utf8");
const js = await readFile("ui/app.js", "utf8");
const page = html
  .replace("/* APP_STYLE */", () => css)
  .replace("/* APP_SCRIPT */", () => js);
await rm("docs", { recursive: true, force: true });
await mkdir("docs", { recursive: true });
await writeFile("docs/index.html", page);
await cp("public", "docs", { recursive: true });
await cp("ui/voice-ai.js", "docs/voice-ai.js");
await writeFile("docs/.nojekyll", "");
console.log("Built Ownwords");
