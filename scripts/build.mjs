import { readFile, mkdir, writeFile, cp, rm } from "node:fs/promises";
import { createHash } from "node:crypto";
const html = await readFile("ui/index.html", "utf8");
const css = await readFile("ui/style.css", "utf8");
const js = await readFile("ui/app.js", "utf8");
const helper = await readFile("ui/voice-ai.js", "utf8");
const controls = await readFile("ui/select-controls.js", "utf8");
const digest = (value) =>
  createHash("sha256").update(value).digest("hex").slice(0, 12);
const helperName = "voice-ai-" + digest(helper) + ".js";
const controlsName = "select-controls-" + digest(controls) + ".js";
const page = html
  .replace("/* APP_STYLE */", () => css)
  .replace("/* APP_SCRIPT */", () =>
    js
      .replace('"./voice-ai.js"', JSON.stringify("./" + helperName))
      .replace('"./select-controls.js"', JSON.stringify("./" + controlsName))
      .replace("'./select-controls.js'", JSON.stringify("./" + controlsName)),
  );
await rm("docs", { recursive: true, force: true });
await mkdir("docs", { recursive: true });
await writeFile("docs/index.html", page);
await cp("public", "docs", { recursive: true });
await writeFile("docs/" + helperName, helper);
await writeFile("docs/" + controlsName, controls);
const serviceWorker = (await readFile("public/sw.js", "utf8"))
  .replace("ownwords-v2", "ownwords-" + digest(page + helper + controls))
  .replace("./voice-ai.js", "./" + helperName)
  .replace("./select-controls.js", "./" + controlsName);
await writeFile("docs/sw.js", serviceWorker);
await writeFile("docs/.nojekyll", "");
console.log("Built Ownwords");
