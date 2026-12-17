# Almanca Öğren

A step-by-step German course (A0 → B2) for Turkish speakers. All explanations are in Turkish.
It is a plain static site (HTML, CSS, JavaScript): no build step, no server, no database.

## Features
- **Dersler:** course map from A0 (beginner preparation) to B2 with a recommended next lesson. A lesson counts as complete at a quiz score of 70% or higher.
- **Gramer:** every grammar rule from the lessons on one searchable page.
- **Testler:** a quiz per lesson, an article drill (der/die/das), a mixed review test and a listening drill.
- **Kartlar:** vocabulary flashcards with spaced repetition (Leitner boxes).
- **Pronunciation:** natural recordings of every word and sentence (`audio-a0.js`, `audio-a1.js`, `audio-a2.js`), made with the free Piper speech engine and the "Thorsten" German voice (CC0 licence). A pack loads only when a lesson of that level is opened. Anything without a recording falls back to the browser's German voice; Settings lets you pick that voice.
- Progress is saved in the browser's `localStorage`. Settings has export/import to move progress to another device.
- Light/dark theme; on phones and tablets a side menu (☰) replaces the top links.

## Design rules
- Direction: a well-made language textbook. Typography and thin rules carry the structure; no card grids, pills or decorative shadows.
- **German text is always set in the serif font** (`[lang="de"]`, `.de`, and `<i>` inside lesson text); Turkish explanations use the sans-serif font.
- der / die / das always keep their colours: blue / red / green.
- Yellow highlighter (`.mark`) is used only for "where you are" (the next lesson).
- All tokens (colours, type scale, 4px spacing scale, radii) are at the top of `style.css`. Text colours meet WCAG AA in light and dark mode; control borders meet 3:1.

## Run locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000. Opening `index.html` directly in a browser also works.

## Deploy (free)
**GitHub Pages:** put all files in a public GitHub repository, then **Settings → Pages → Deploy from a branch → main, / (root) → Save**.
The site appears at `https://<user>.github.io/<repository>/` after a minute or two.

Any other static host works too (Cloudflare Pages, Netlify: no build command, publish directory `.`).
`render.yaml` is only used by Render and can be deleted if you don't use Render.

## Audio
- `audio-*.js` files hold the recordings (MP3, base64) keyed by the exact text the page speaks.
- `make_audio.py` regenerates them: export the list of texts from the running site with `window.__speechTexts()` (browser console) into `texts.json`, then run
  `python make_audio.py texts.json de_DE-thorsten-high.onnx .` (needs `pip install piper-tts`, ffmpeg, and the voice model from huggingface.co/rhasspy/piper-voices).
- New lessons work without regenerating: their texts simply use the browser voice until the packs are rebuilt.

## Files
All files sit in one folder (no subfolders), so they can be uploaded from an iPad or phone.

## Adding lessons
- `course.js`: the course map (levels and units).
- `lessons-a0.js`: A0 beginner lessons (5 units) — how German works, words you know, spelling, survival phrases, grammar terms.
- `lessons-a1.js`: A1 lessons (all 12 units complete).
- `lessons-a2.js`: A2 lessons (all 10 units complete).
- To add a lesson, add `window.LESSONS["<unit id>"] = { ... }` in the same format; the unit becomes available automatically.
- For B1 and B2, create `lessons-b1.js` / `lessons-b2.js` and add a `<script>` tag for each in `index.html`.

The format of sections and exercise types is documented at the top of `lessons-a1.js`. Each lesson can also have `summary` (the recap shown at the end) and each question an `ex` (the explanation shown after answering).
