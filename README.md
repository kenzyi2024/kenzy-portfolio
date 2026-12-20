# Kenzy Ibrahim | Portfolio 2026

<p align="center">
  <strong>"You can't use up creativity. The more you use, the more you have."</strong>
  - Maya Angelou<br>
  <a href="https://kenzyibrahim.com"><strong>View Live Site »</strong></a>
</p>

### My Design Philosophy
Technology should be as refined as it is functional.

---

### The design
A painted meadow, olive paper and cross-stitch that sews itself as you scroll.

* **Color:** olive `#8c8832`, moss `#4b4c2c`, burgundy `#6b1232`, rosewood `#a44a61`, old rose `#d58198`, sand `#c3b588`, cream `#f5edda`.
* **Type:** Libre Caslon Condensed for headings and Libre Caslon Text for reading, both self-hosted.
* **Motion:** stitching replays whenever it comes back into view. With "reduce motion" on, everything appears finished.

---

### Where things live
```text
src/
├── data.js           # All the words: projects, jobs, skills, links. Start here.
├── App.jsx           # The page, section by section
├── Stitch.jsx        # A canvas that sews one "cloth"
├── index.css         # All styles
├── lib/
│   ├── stitch.js     # The cross-stitch engine
│   ├── cloths.js     # What each stitched piece draws, its thread and timing
│   └── useScroll.js  # Scroll-linked updates, once a frame
└── assets/           # Paintings, fonts, icons, logo, portrait, résumé
```

**Common changes**
* **Résumé:** replace `src/assets/resume.pdf`.
* **Portrait:** replace `src/assets/kenzy.webp` (4:5 works best).
* **A project or job:** edit its entry in `src/data.js`.

### Getting started
```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run lint     # eslint
```
Hosting notes are in [DEPLOY.md](DEPLOY.md).

---

### Credits
* Gustav Klimt’s flowering meadow and botanical plates by Pierre-Joseph Redouté.
* Project cards: Ferdinand von Wright’s *Osprey* (Finnish National Gallery), the Master of Alkmaar’s *The Seven Works of Mercy* (1504), Jean-Honoré Fragonard’s *Young Girl Reading*, J. M. W. Turner’s *The Burning of the Houses of Lords and Commons* (about 1835) and Johannes Vermeer’s *The Astronomer* (1668).
* All pictures are public domain, via Wikimedia Commons.
* Icons: [Phosphor](https://phosphoricons.com), MIT License.
* Libre Caslon: SIL Open Font License.
