# Mobile Academy

Four learning routes with tests, roadmaps and certificates: mobile (Android, Kotlin Multiplatform, Compose Multiplatform, security), Python with a security focus, and AI (LLMs, RAG, OCR, speech), and IoT with the ESP32 and device security. Includes an online code editor.

The editor runs Python in the browser (Pyodide, loaded from jsDelivr) and Kotlin on JetBrains' playground servers (loaded from unpkg). Python needs the page served over http, not opened as a file.

Plain HTML, CSS and JavaScript. No build step, no server of our own, no tracking. The 3D companion is a WebGL shader in `assets/mo.js`.

## Open it

Double-click `index.html`, or run:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://127.0.0.1:8000

## Publish it with GitHub Pages

1. Create a new repository on GitHub.
2. Upload the contents of this folder (`index.html` must be at the top level).
3. In the repository: Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`.

Any other static host works too.

## Good to know

- Progress is saved in each visitor's own browser. You cannot see other people's progress.
- Use **Progress, Download backup** to move your progress to another device.
- Certificates are made in the browser from that saved progress. They are a study record, not an accredited or verifiable qualification.
- Versions mentioned in the lessons were checked on 29 December 2026. Check the official pages before upgrading.
- Week estimates assume about one hour a day. Change them to fit you.

## Add or change a lesson

Edit a file in `content/`. The format is explained at the top of `content/start.js`. The first quiz answer is the correct one.
