# Ownwords

A free, local-first writing studio. Add your own writing samples, inspect measured voice patterns, write drafts, and save before-and-after revisions with notes. AI generation and research are intentionally not connected yet.

## Run

Requires Node.js 22 or later. No packages or paid services are required.

```sh
npm test
npm run build
npm run dev
```

Open http://127.0.0.1:4173. The build creates the static `docs` directory. GitHub Pages publishes it from the main branch; no Actions workflow or build service is required. After changes, run the tests and build, then commit the source and generated `docs` together and push.

## Your writing

Samples, drafts, preferences, and revisions live in IndexedDB in your browser. They are not uploaded, committed, or sent to any model. The source repository contains no user writing. Export backups regularly: clearing browser data removes your workspace. Restore a backup to move it to another browser/device; restoration downloads a copy of the previous workspace first. JSON backups contain your writing in readable form.

UTF-8 `.txt` and `.md` files are supported, up to 200 KB per sample. Measurements cover sentence length, paragraph length, punctuation, apostrophes, and recurring words. Revisions record observed changes and your explanations; they do not train a model or infer grammatical correctness. Writing modes label drafts; they do not rewrite text.

## Desktop use

On supported browsers, use **Install app** or the browser's install menu. This opens the same app in a standalone window. Its app shell works offline after the first successful visit. It is a PWA, not a native executable. Device data does not sync automatically.

## Future AI connection

The profile, preferences, and revision examples can later be supplied to a local model. No API key, provider dependency, or usage charges exist in this version. Any future model choice must preserve the free-only requirement.

## Interaction references

Native button keyboard behaviour follows [WAI APG](https://www.w3.org/WAI/ARIA/apg/patterns/button/). Upload handling validates extension, size, UTF-8 content, and empty files rather than relying solely on the file chooser's accept hint, as explained by [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file).
