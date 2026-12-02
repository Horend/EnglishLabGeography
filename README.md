# English for Geography — L3 remote classwork

Static site (no build step, no server, no external requests). Two B2 courses:

- `cold.html`: *How do we adapt to the cold?* (BBC 6 Minute English, audio)
- `gentrification.html`: *Gentrification* (video, 7 min 30)

## Publish on GitHub Pages
1. Create a repository (for example `geographyclass`) and upload **all the files of this folder** (keep `css/`, `js/`, `media/`, `.nojekyll`).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / root.
3. The site is at `https://<your-account>.github.io/<repository>/`.

Preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Edit the content
All content is in `js/course-cold.js` and `js/course-gentrification.js` (sections, exercises, model answers, glossary).
Exercise types: `html`, `match`, `mcq` (single or multiple answers), `tfng`, `gap` (`{{answer|alternative}}`), `open` (word count, target words, cautious expressions, glossary terms), `table`, `audio`, `video`.
Check your edits with `node tests/check-data.js`.

## Students' answers
Saved only in the student's browser (localStorage). The student presses *Download my answers* (or *Copy my answers*) and sends the text file to you. Nothing is sent to any server.
Note: the correct answers are in the JavaScript files, so a determined student can read them. This is meant for formative work, not for graded exams.

## Media and rights
`media/cold.mp3` is the BBC Learning English episode and `media/gentrification.mp4` is the Urban Displacement Project video. Check that you may host them publicly. If not, remove the files: the pages then show a link to the official source (BBC) or ask students to get the file from you.

## Tests
`tests/e2e.py` (Playwright + Chrome) exercises both courses: rendering, answers, persistence, export, glossary, mobile layout.
