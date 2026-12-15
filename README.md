# Digital Marketing and Consumer Behavior — Learning Hub

A static, GitHub Pages-friendly site (same pattern as the FinTech hub): a home page listing each module, an **interactive presentation** for every module (reveal-as-you-go slides, flip cards, mini quizzes with a first-attempt score) and **Socratic learning** dialogues (guiding questions, hints, model reasoning, key insight and common misconception). Progress is saved in the learner's browser.

## Folder layout

| Path | Purpose |
| --- | --- |
| `index.html` | Hub page; reads the two manifests below |
| `interactive.html` | Presentation player (`?id=<module-id>`) |
| `socratic.html` | Socratic dialogue player (`?id=<module-id>`) |
| `interactive/` | `manifest.json` + one JSON file per module |
| `socratic/` | `manifest.json` + one JSON file per module |
| `css/style.css`, `js/app.js` | Hub styling and helpers |

## Adding another module

1. Add `interactive/<id>.json` and/or `socratic/<id>.json` (copy the existing files as a template).
2. Add an entry to the matching `manifest.json` (`id`, `title`, `subject`, `file`, and the counts).
3. Commit and push. The card appears on the home page automatically.

## Publishing on GitHub Pages

Repository **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**. The site is then served at `https://learnwithrk.github.io/Digital-Marketing/`.
