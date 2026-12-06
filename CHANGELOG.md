<h1 align="center">Amniotix Nexus · Changelog</h1>

<p align="center"><i>Amniote Evolutionary Lineage Mapper</i></p>

<p align="center">
  <a href="#rc-xii">RC XII</a> ·
  <a href="#rc-xi">RC XI</a> ·
  <a href="#rc-x">RC X</a> ·
  <a href="#rc-ix">RC IX</a> ·
  <a href="#rc-viii">RC VIII</a> ·
  <a href="#rc-vii">RC VII</a> ·
  <a href="#rc-vi">RC VI</a> ·
  <a href="#rc-v">RC V</a> ·
  <a href="#rc-iv">RC IV</a> ·
  <a href="#rc-iii">RC III</a> ·
  <a href="#rc-ii">RC II</a> ·
  <a href="#rc-i">RC I</a>
</p>

---

## Release Summary

| Release | Title | Date |
|---|---|---|
| RC XII | Docked Node Profile and Credits | 6 Dec 2026 |
| RC XI | Full-Width Frame and Clear Eras | 6 Dec 2026 |
| RC X | Joystick, IBM Plex Sans and Assets | 5 Dec 2026 |
| RC IX | Science Layers and Geological Time Scale | 5 Dec 2026 |
| RC VIII | Geological Time Scale | — |
| RC VII | Science Layers | — |
| RC VI | Node Focus and Profile Peek | — |
| RC V | Dev Mode and Spawn Mode | — |
| RC IV | Evolution Track, Lineages and Themes | — |
| RC III | Profile Cards | — |
| RC II | Synapsida Clade and Search | — |
| RC I | Sauropsida Cladogram | — |

---

## RC XII

**Docked Node Profile and Credits**

*6 Dec 2026*

**Changed**
- On computer screens the tree frame shrinks beside the node profile card instead of sliding under it, and returns to full width when the card closes
- Organism images in the node profile are shown whole instead of cropped
- Scientific names use medium-weight IBM Plex Sans italic; faux bold is turned off
- Era names use a lighter weight with wide letter spacing, centred in their ribbons
- The legend moves to a round button beside the layer buttons and opens as a glass panel above the controls
- The tree frame takes the height freed by the legend and grows taller

**Added**
- © button at the top right that opens a glass credits card
- Legend closes on a tap outside it or on Esc

---

## RC XI

**Full-Width Frame and Clear Eras**

*6 Dec 2026*

**Changed**
- Layer buttons sit on the same line as the zoom tray and joystick
- The tree frame is sized to the space left on screen, so the tree draws larger
- On computer screens the frame fills the full width; the timeline spreads sideways while text and dots keep their size
- Joystick pan speed reduced for finer control
- Era names made clearer
- The hover age line runs behind the tree, with a solid age pill on top
- The profile card's Back button lines up with the card's top-left corner

**Fixed**
- Profile images failed to load when an old autosaved session restored outdated image addresses; old addresses are now repaired automatically
- A saved session that differs only by old image addresses no longer shows the restore bar

---

## RC X

**Joystick, IBM Plex Sans and Assets**

*5 Dec 2026*

**Changed**
- The four pan arrows are replaced by a joystick with a dot and ring
- Zoom, lock and reset buttons restyled to match the joystick
- Layer buttons redesigned as icon-only round buttons in a recessed tray
- IBM Plex Sans used everywhere and built into the page; Google Fonts removed
- Logo returns to the original lizard with a crisper silhouette, richer gradient and soft glow
- Banner, logo and organism images moved under `assets/`; image folders renamed to Crocodylia and Ichthyosauria

**Added**
- Arrow keys pan the tree
- README with light and dark screenshots side by side

**Fixed**
- Broken favicon markup that made the logo tile look pale in light mode
- Scrollbar beside the clade tabs in light mode
- Navigation controls hidden by default; now shown

---

## RC IX

**Science Layers and Geological Time Scale**

*5 Dec 2026*

**Changed**
- Skull diagrams replaced with reference images for anapsid, turtle, euryapsid, diapsid and synapsid skulls
- The cartoon human size comparison replaced with a log body-length ruler, 5 cm to 40 m, with a human mark
- Ages shown as highlighted "Mya" badges on the time scale

**Removed**
- Grow tree animation

**Fixed**
- Science layers no longer block node dragging in Dev Mode and Spawn Mode
- Key-trait labels move to free space instead of overlapping taxon names or leaving the frame
- The last period's colour stops at Today
- Larger tap areas for traits and extinction lines on phones

---

## RC VIII

**Geological Time Scale**

**Changed**
- The 350 Mya to present ruler is replaced by era and period ribbons in standard geological colours

**Added**
- Spacing proportional to real time by default
- Tap a period for its name and age range; hover for the exact age at any point
- Dev Mode only: drag timeline pins, edit their ages, and switch between true-time, even and focus spacing presets

---

## RC VII

**Science Layers**

**Added**
- Key traits: a diamond on each branch where a new trait evolved
- Skull type for each group, with a short note
- Mass extinctions: End-Permian, End-Triassic and K–Pg lines
- Time ranges: bars showing when each group lived
- Body size for a representative genus
- Layer choices remembered between visits

---

## RC VI

**Node Focus and Profile Peek**

**Added**
- Tap a node or name to zoom to it and open a side profile card
- Profile card shows image, names, status, age, classification, habitat, diet, ancestor and features, with Full profile and Back to tree
- Esc closes the card and returns to the previous view
- Zoom in, zoom out, lock and reset controls

---

## RC V

**Dev Mode and Spawn Mode**

**Added**
- Dev Mode (hold the gear): move nodes, adjust timeline values and edit profile data
- Spawn Mode (paw): add, delete, relabel and retime taxa, with solid or dotted links
- Export the layout as JSON
- Autosave with a restore bar for unsaved work

---

## RC IV

**Evolution Track, Lineages and Themes**

**Added**
- Evolution Track: highlights the ancestral path of the selected group and fades the rest
- Lineage colours for Thecodonts, Stem Turtles, Rhynchocephalia, Squamata and Ichthyosauria
- Dotted links for uncertain or broad relationships
- Unified legend for taxon status and lineages
- Light and dark themes

---

## RC III

**Profile Cards**

**Added**
- Full-page profile card for every group: image, scientific and common names, status, age, classification, habitat, diet, ancestor and distinguishing features
- Organism images loaded from the repository

---

## RC II

**Synapsida Clade and Search**

**Added**
- Synapsida cladogram, the line to mammals, alongside Sauropsida
- Clade tabs to switch between the two trees
- Search for any organism across both clades

---

## RC I

**Sauropsida Cladogram**

**Added**
- Interactive SVG cladogram of Sauropsida from Early Amniotes to Aves
- Timeline from 350 Mya to the present
- Taxon status marks: green dot for extant, inverted cross for extinct, both for groups with living and extinct members

---

<p align="center"><sub><a href="https://amniotix-nexus.stark-kodex.workers.dev">Launch the Simulator</a> · <a href="README.md">README</a> · <a href="LICENSE">License</a></sub></p>
