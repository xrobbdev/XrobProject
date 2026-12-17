# Almanca Öğren

A step-by-step German course (A1 → B2) for Turkish speakers. All explanations are in Turkish.
It is a plain static site (HTML, CSS, JavaScript): no build step, no server, no database.

## Features
- **Dersler:** course map from A1 to B2 with a recommended next lesson. A lesson counts as complete at a quiz score of 70% or higher.
- **Gramer:** every grammar rule from the lessons on one searchable page.
- **Testler:** a quiz per lesson, an article drill (der/die/das), a mixed review test and a listening drill.
- **Kartlar:** vocabulary flashcards with spaced repetition (Leitner boxes).
- **Pronunciation:** German audio through the browser's built-in Web Speech API (free, no API key).
- Progress is saved in the browser's `localStorage`. Settings has export/import to move progress to another device.
- Light/dark theme, works on phones.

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

## Deploy to Render (free)
1. Push this folder to a GitHub repository.
2. In Render: **New → Blueprint**, then pick the repository. `render.yaml` sets up a free static site.
   (Or **New → Static Site** with publish directory `.` and an empty build command.)

## Files
All files sit in one folder (no subfolders), so they can be uploaded from an iPad or phone.

## Adding lessons
- `course.js`: the course map (levels and units).
- `lessons-a1.js`: A1 lessons (all 12 units complete).
- `lessons-a2.js`: A2 lessons (all 10 units complete).
- To add a lesson, add `window.LESSONS["<unit id>"] = { ... }` in the same format; the unit becomes available automatically.
- For B1 and B2, create `lessons-b1.js` / `lessons-b2.js` and add a `<script>` tag for each in `index.html`.

The format of sections and exercise types is documented at the top of `lessons-a1.js`.
