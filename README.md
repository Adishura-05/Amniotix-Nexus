<p align="center">
  <img src="assets/banner.png" alt="Amniotix Nexus — Amniote Evolutionary Lineage Mapper" width="100%">
</p>

<h1 align="center">Amniotix Nexus</h1>

<p align="center"><i>Amniote Evolutionary Lineage Mapper</i></p>

<p align="center"><b><a href="https://amniotix-nexus.stark-kodex.workers.dev">Launch the Simulator</a></b></p>

<p align="center">
  <a href="#about">About</a> ·
  <a href="#features">Features</a> ·
  <a href="#gallery">Gallery</a> ·
  <a href="#controls">Controls</a> ·
  <a href="#technology">Technology</a> ·
  <a href="#credits">Credits</a> ·
  <a href="#license">License</a>
</p>

---

## About

Amniotix Nexus is an interactive cladogram of the amniotes, the animals that lay an egg with its own membranes, from the first amniotes about 350 million years ago to living reptiles, birds and mammals. It follows the two great lineages, Sauropsida and Synapsida, on a geological time scale.

Tap any group to zoom in and open its profile card: key new trait, skull type, body length and fossil image. It runs as a single page on classroom smart panels, desktop, tablet and phone.

---

## Features

| Feature | What You See | Tap to Explore |
|---|---|---|
| Two clades | Sauropsida (reptiles and birds) and Synapsida (the line to mammals) as separate cladograms | Switch with the clade tabs |
| Geological time scale | Era and period ribbons in standard chart colours, age badges in Mya, spacing proportional to real time | Tap a period for its dates; hover for the exact age |
| Profile card | Slides in from the side: image, names, status, age, classification, habitat, diet, ancestor and distinguishing features | Tap any node or name |
| Key traits | A diamond on each branch where a new trait evolved (amniotic egg, skull openings, upright legs, hair and milk) | Tap a diamond for the explanation |
| Skull type | Anapsid, synapsid, diapsid, euryapsid or turtle skull reference image, with a one-line explanation | In the profile card |
| Body length | Representative genus on a logarithmic ruler (10 cm to 30 m) with a human reference | In the profile card |
| Mass extinctions | End-Permian, End-Triassic and K–Pg lines across the tree | Tap a line for what happened |
| Time ranges | Faint bars showing when each group lived, ending where it went extinct | Time ranges button |
| Evolution Track | Highlights the ancestral path of the selected group and fades the rest | Select a node, then Evolution Track |
| Search | Finds any organism across both clades | Search bar |

**Concepts:** Amniotes · Cladistics · Common Ancestry · Synapomorphies · Temporal Fenestrae · Sauropsida · Synapsida · Geological Time · Mass Extinctions · Convergent Evolution

---

## Gallery

<table>
  <tr>
    <td align="center" width="50%"><img src="assets/screenshots/sauropsida-cladogram.jpg" alt="Sauropsida cladogram" width="100%"><br><sub><b>1 · Sauropsida Cladogram</b></sub></td>
    <td align="center" width="50%"><img src="assets/screenshots/profile-card.jpg" alt="Profile card" width="100%"><br><sub><b>2 · Profile Card</b></sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="assets/screenshots/time-ranges.jpg" alt="Synapsida with time ranges" width="100%"><br><sub><b>3 · Synapsida with Time Ranges</b></sub></td>
    <td align="center" width="50%"><img src="assets/screenshots/evolution-track.jpg" alt="Evolution Track in light theme" width="100%"><br><sub><b>4 · Evolution Track (Light Theme)</b></sub></td>
  </tr>
</table>

---

## Controls

| Control | Function |
|---|---|
| Tap a node or name | Zoom to it and slide in its profile card; Full profile opens the complete card |
| Layer buttons | Under the tree: Key traits · Mass extinctions · Time ranges |
| Compass | Top right: show or hide the navigation controls |
| Joystick | Drag to pan (further = faster); tap the ring to step; double-tap the centre to reset |
| Lock · Zoom · Reset | Unlock for mouse-wheel zoom and drag-to-pan; zoom in or out; reset the view |
| Keyboard | Arrow keys pan; Esc closes the card |
| Sun / Moon | Light or dark theme (remembered on the device) |
| Gear (hold) | Dev Mode: drag nodes, drag or retype timeline pins, scale presets, edit profiles and data |
| Paw | Spawn Mode: add, relabel or retime taxa |

---

## Technology

HTML · CSS · JavaScript · SVG · Cloudflare

<details>
<summary><b>Project files</b></summary>

| File | Contents |
|---|---|
| `index.html` | The whole app in one file: page, styles, script, data, skull images and the IBM Plex Sans font |
| `script.js` · `styles.css` | Read-only copies of the script and styles in `index.html`, for reading the code |
| `Evolution Assets/` | Organism images for the profile cards (loaded from GitHub) |
| `assets/banner.png` | README banner |
| `assets/screenshots/` | README gallery |
| `logo.svg` | App logo (amniotic egg with a cladogram) |

</details>

<details>
<summary><b>Hosting</b></summary>

Upload `index.html` to any static host: Cloudflare Workers/Pages, GitHub Pages or Netlify. No build step. The font and skull images are built into `index.html`; the organism images load from `Evolution Assets/` on GitHub, so they need an internet connection.

</details>

---

## Credits

| Contributor | Role |
|---|---|
| Aditya Sai Prasad, M.Sc Agri Entomology (ASRB NET) | Concept and Science |
| Claude Opus 5.5 | Development |
| OpenAI Astra 6 | Image Generation |
| Perplexity Sonar 2 | Scientific Reasoning |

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

## License

Distributed under the GNU General Public License v3.0 (GPL-3.0).

<p align="center"><sub>GitHub · Codeberg | Hosted on Cloudflare</sub></p>
