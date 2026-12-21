# Cowan Creek fishing log

An offline-first web app (PWA) for logging boat fishing trips on Cowan Creek, Hawkesbury River: trips, spot sessions, catches, bites and blank sessions, with GPS stamps, NSW size and bag checks, and CSV/JSON export for later analysis.

Plain HTML, CSS and JavaScript with no build step. Trip data is stored only on the phone (localStorage); nothing is sent to this repository.

Hosted with GitHub Pages. To update, change the files and bump `VERSION` in `sw.js` so phones pick up the new copy.
