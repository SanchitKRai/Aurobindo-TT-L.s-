# 🧬 Life Sciences — Sem III Timetable

An interactive weekly timetable for **B.Sc. Life Sciences, Semester III · Sri Aurobindo College, University of Delhi**. Built as a single self-contained HTML file — no build step, no dependencies to install.

**🔗 Live link:** _add your GitHub Pages URL here once deployed (steps below)_

---

## Features

- **Spectral day-coding** — Monday → Friday mapped across the visible light spectrum (violet → red), each with a wavelength tag
- **Live "Today" + "Now" highlighting** — automatically highlights the current day and, if a class is in session, pulses a live indicator on that exact period
- **Botany / Zoology track filter** — toggle between electives so classmates on either track only see what applies to them
- **Full room + faculty detail** for every DSC, DSE, SEC, VAC, and AEC slot
- Embedded college crest, dark theme, mobile-friendly single-column layout

## Tech

Plain HTML, CSS, and vanilla JS. Fonts via Google Fonts (Space Grotesk, Inter, IBM Plex Mono). No frameworks, no build tools — works by just opening the file.

## Files

| File | Purpose |
|---|---|
| `index.html` | The timetable — this is what GitHub Pages will serve |
| `life_sciences_sem3_timetable.html` | Identical copy, kept for local reference / offline sharing |

---

## Turning this into a shareable link (GitHub Pages)

1. **Create a repo** on GitHub — e.g. `life-sciences-timetable` — and set it to Public.
2. **Upload `index.html`** to the repo (drag-and-drop on the GitHub web UI works fine, or `git add`/`commit`/`push` if you're doing it locally).
3. Go to the repo's **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, pick branch `main` and folder `/ (root)`, then **Save**.
5. Wait ~1 minute. Your live link will appear at the top of that same Pages settings screen — it'll look like:
   ```
   https://<your-github-username>.github.io/<repo-name>/
   ```
6. Drop that link in the group instead of a screenshot — it'll always show your latest version, and the live "Now" highlight will actually work in real time for whoever opens it.

### Updating it later
Any time you edit the timetable, just overwrite `index.html` in the repo and push — GitHub Pages redeploys automatically within a minute or two, no new link needed.

---

_Built for the Sem III class · Sri Aurobindo College, DU_
