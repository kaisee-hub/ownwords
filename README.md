# Ownwords

A free, local-first writing studio. Add your own writing samples, inspect measured voice patterns, and rewrite drafts in your voice using local Qwen3.5 2B through Ollama. Save before-and-after revisions with notes to guide the next rewrite. Web research is not included.

## Run

Requires Node.js 22 or later. No packages or paid services are required.

```sh
npm test
npm run build
npm run dev
```

Open http://127.0.0.1:4173. The build creates the static `docs` directory. GitHub Pages publishes it from the main branch; no Actions workflow or build service is required. After changes, run the tests and build, then commit the source and generated `docs` together and push.

## Your writing

Samples, drafts, preferences, and revisions live in IndexedDB in your browser. They are not uploaded to GitHub or a cloud provider. When you request a rewrite, the draft and a bounded selection of voice evidence are sent to Ollama at `http://127.0.0.1:11434` on the same computer. The source repository contains no user writing. Export backups regularly: clearing browser data removes your workspace. Restore a backup to move it to another browser/device; restoration downloads a copy of the previous workspace first. JSON backups contain your writing in readable form.

UTF-8 `.txt` and `.md` files are supported, up to 200 KB per sample. Measurements cover sentence length, paragraph length, punctuation, apostrophes, and recurring words. Revisions record observed changes and your explanations; they do not train a model or infer grammatical correctness. Writing modes label drafts; they do not rewrite text.

## Desktop use

The appearance menu offers Studio, Light, and Dark. Your choice is saved. The interface uses locally hosted Figtree ([font license](public/fonts/OFL.txt)), custom keyboard-accessible selection menus, and reduced-motion-aware transitions. Font and interface assets are available offline after the app shell has cached.

On supported browsers, use **Install app** or the browser's install menu. This opens the same app in a standalone window. Its app shell works offline after the first successful visit. It is a PWA, not a native executable. Device data does not sync automatically.

## Local AI setup

**Automatic** uses an installed Qwen3.5 2B model first, then the existing Qwen3 1.7B model if available. You can choose either family explicitly in the editor. The selected model is shown beside the draft; no cloud fallback exists. Model choice is saved with your workspace. The smaller model uses a simpler prompt to help it follow your style examples and revision notes.

Install [Ollama](https://ollama.com/download/windows), then download the smaller 4-bit `qwen3.5:2b-q4_K_M` using `ollama pull qwen3.5:2b-q4_K_M` or `node scripts/pull-model.mjs` while Ollama is running. No account, API key, subscription, or cloud inference is needed.

For the hosted app, allow its exact origin in Ollama before restarting Ollama. On Windows PowerShell:

```powershell
[Environment]::SetEnvironmentVariable('OLLAMA_ORIGINS', 'https://kaisee-hub.github.io,http://127.0.0.1:4173', 'User')
```

This replaces that environment variable; preserve any existing origins you still use. Quit and reopen Ollama after changing it. Keep its default loopback listener; no public port or tunnel is required. Your browser may ask you to allow local-network access to Ownwords. If a browser blocks that access, run the app locally with `npm run dev` and restore a backup from the hosted app.

Add samples or preferences, paste a draft (up to 4,000 characters), and choose **Rewrite in my voice**. Review the streamed suggestion, then accept or discard it. Accepting sets the suggestion as the starting version for your next edit. Edit it and choose **Save edit & learn**: those before/after examples and notes are included in future requests. Evidence is selected by word overlap, writing mode, and recency, with a small size budget for this model. This is example-based personalization, not continuous weight training. Check facts and meaning; a small model can miss instructions or voice details. Cancellation, interrupted streams, and draft changes never silently replace your original.

The installed app connects to Ollama on the device where you open it. A phone cannot use your PC’s loopback service. Downloads use your internet data; local inference uses your computer and electricity.

## Interaction references

Native button keyboard behaviour follows [WAI APG](https://www.w3.org/WAI/ARIA/apg/patterns/button/). Upload handling validates extension, size, UTF-8 content, and empty files rather than relying solely on the file chooser's accept hint, as explained by [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file).
