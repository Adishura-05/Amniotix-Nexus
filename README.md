<p align="center">
  <img src="assets/banner/banner.png" alt="Amniotix Nexus — Amniote Evolutionary Lineage Mapper" width="100%">
</p>

<h1 align="center">Amniotix Nexus</h1>

<p align="center"><i>Amniote Evolutionary Lineage Mapper</i></p>

<p align="center"><b><a href="https://amniotix-nexus.stark-kodex.workers.dev">Launch the Simulator</a></b></p>

<p align="center">
  <a href="#about">About</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#features">Features</a> ·
  <a href="#controls">Controls</a> ·
  <a href="#technology">Technology</a> ·
  <a href="#credits">Credits</a> ·
  <a href="#releases">Releases</a> ·
  <a href="#license">License</a>
</p>

---

## About

Amniotix Nexus is an interactive cladogram of the amniotes, the animals whose eggs carry their own protective membranes. It traces the two great lineages, Sauropsida (reptiles and birds) and Synapsida (the line to mammals), across 350 million years of geological time.

Tap any group to zoom in and read its profile: key new trait, skull type, body length and image. It runs from a single page on classroom smart panels, desktop, tablet and phone.

---

## Screenshots

<table>
  <tr>
    <th width="50%">Light</th>
    <th width="50%">Dark</th>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/sauropsida-light.jpg" alt="Sauropsida Cladogram, light theme" width="100%"><br><sub><b>1 · Sauropsida Cladogram · Light</b></sub></td>
    <td align="center"><img src="assets/screenshots/sauropsida-dark.jpg" alt="Sauropsida Cladogram, dark theme" width="100%"><br><sub><b>1 · Sauropsida Cladogram · Dark</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/synapsida-light.jpg" alt="Synapsida Cladogram, light theme" width="100%"><br><sub><b>2 · Synapsida Cladogram · Light</b></sub></td>
    <td align="center"><img src="assets/screenshots/synapsida-dark.jpg" alt="Synapsida Cladogram, dark theme" width="100%"><br><sub><b>2 · Synapsida Cladogram · Dark</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/node-profile-light.jpg" alt="Node Profile, light theme" width="100%"><br><sub><b>3 · Node Profile · Light</b></sub></td>
    <td align="center"><img src="assets/screenshots/node-profile-dark.jpg" alt="Node Profile, dark theme" width="100%"><br><sub><b>3 · Node Profile · Dark</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/profile-card-light.jpg" alt="Profile Card, light theme" width="100%"><br><sub><b>4 · Profile Card · Light</b></sub></td>
    <td align="center"><img src="assets/screenshots/profile-card-dark.jpg" alt="Profile Card, dark theme" width="100%"><br><sub><b>4 · Profile Card · Dark</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/evolution-track-light.jpg" alt="Evolution Track, light theme" width="100%"><br><sub><b>5 · Evolution Track · Light</b></sub></td>
    <td align="center"><img src="assets/screenshots/evolution-track-dark.jpg" alt="Evolution Track, dark theme" width="100%"><br><sub><b>5 · Evolution Track · Dark</b></sub></td>
  </tr>
</table>

---

## Features

| Feature | What You See | Tap to Explore |
|---|---|---|
| Two clades | Sauropsida and Synapsida as separate cladograms | Clade tabs |
| Time scale | Era and period ribbons, ages in Mya, spacing proportional to real time, frame stretched to the full screen width | Tap a period; hover for the exact age |
| Node profile | Side card beside the tree with the full image, names, status, age, classification, habitat, diet, ancestor and features; the tree frame makes room for it | Tap any node or name |
| Profile card | Full-page profile with editable fields in Dev Mode | Full profile, or Profile Card button |
| Key traits | A diamond on each branch where a new trait evolved | Tap a diamond |
| Skull type | Anapsid, synapsid, diapsid, euryapsid or turtle skull with a short note | Profile card |
| Body length | Representative genus on a 5 cm – 40 m log ruler with a human mark | Profile card |
| Mass extinctions | End-Permian, End-Triassic and K–Pg lines | Tap a line |
| Time ranges | Bars showing when each group lived | Time ranges button |
| Evolution Track | The ancestral path of the selected group, the rest faded | Select a node, then Evolution Track |
| Search | Any organism across both clades | Search bar |

**Concepts:** Amniotes · Cladistics · Common Ancestry · Synapomorphies · Skull Openings · Sauropsida · Synapsida · Geological Time · Mass Extinctions · Convergent Evolution

---

## Controls

| Control | Function |
|---|---|
| Tap a node or name | Zoom to it and open its profile card |
| Layer buttons | Key traits · Mass extinctions · Time ranges |
| Joystick | Pan the tree; tap the ring to step; double-tap the centre to reset |
| Lock · Zoom · Reset | Unlock for wheel zoom and drag; zoom in or out; reset the view |
| Compass | Show or hide the navigation controls |
| Keyboard | Arrow keys pan; Esc closes the card |
| Back to tree · Close | Close the node profile and return to the previous view |
| © | Credits card |
| Sun / Moon | Light or dark theme |
| Gear (hold) | Dev Mode: move nodes and timeline pins, scale presets, edit data |
| Paw | Spawn Mode: add, relabel or retime taxa |

---

## Technology

HTML · CSS · JavaScript · SVG · Cloudflare

<details>
<summary><b>Project files</b></summary>

| File | Contents |
|---|---|
| `index.html` | The whole app in one file, including skull images and the IBM Plex Sans font |
| `script.js` · `styles.css` | Read-only copies of the script and styles in `index.html` |
| `assets/Evolution Assets/` | Organism images for the profile cards (loaded from GitHub) |
| `assets/banner/banner.png` | README banner |
| `assets/screenshots/` | README screenshots |
| `assets/logo/logo.png` | App logo |

</details>

<details>
<summary><b>Hosting</b></summary>

Upload `index.html` to any static host: Cloudflare Workers/Pages, GitHub Pages or Netlify. No build step. Fonts and skull images are built in; organism images load from `assets/Evolution Assets/` on GitHub and need an internet connection.

</details>

---

## Credits

| Contributor | Role |
|---|---|
| Aditya Sai Prasad, M.Sc Agri Entomology (ASRB NET) | Concept and Science |
| Claude Opus 5.5 | Code Architecture |
| OpenAI GPT Astra 6 | Image Assets |
| Perplexity Sonar 2 | Scientific Reasoning |
| GitHub | Repository Storage |
| Cloudflare | Website Hosting |

<details>
<summary><b>Science notes</b></summary>

Body lengths are approximate values for the representative genus named on each card. Key traits and skull types are textbook-level summaries. Skull and organism images are representative reconstructions, not photographs of specific fossils.

</details>

<details>
<summary><b>Libraries and fonts</b></summary>

| Component | Licence |
|---|---|
| IBM Plex Sans (built into `index.html`) | SIL OFL 1.1 |

</details>

---

## Releases

| Release | Title | Date |
|---|---|---|
| RC XII | Docked Node Profile and Credits | 6 Dec 2026 |
| RC XI | Full-Width Frame and Clear Eras | 6 Dec 2026 |
| RC X | Joystick, IBM Plex Sans and Assets | 5 Dec 2026 |
| RC IX | Science Layers and Geological Time Scale | 5 Dec 2026 |

Full history from RC I in [CHANGELOG.md](CHANGELOG.md).

<details>
<summary><b>RC XII notes</b></summary>

| Change | Details |
|---|---|
| Docked node profile | On computer screens the tree frame shrinks beside the card instead of sliding under it |
| Full images | Organism images are shown whole, not cropped |
| Era labels | Lighter weight with wide letter spacing |
| Image repair | Old saved sessions with outdated image addresses load from the current `assets/Evolution Assets/` folders |
| Credits | © button at top right opens a glass credits card |
| Legend | Moved to a button beside the layer controls; the tree frame grows taller in the freed space |

</details>

---

## License

Distributed under the GNU General Public License v3.0 (GPL-3.0).

<p align="center"><sub>GitHub · Codeberg | Hosted on Cloudflare</sub></p>
