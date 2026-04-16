# BGSIT — Reimagining Technical Education
### A Digital Transformation Proposal by Jeevan Gowda K M

---

## 📁 Project Structure

```
bgsit-proposal/
│
├── index.html                  ← Main HTML (edit content here)
│
├── css/
│   ├── reset.css               ← Browser reset
│   ├── variables.css           ← 🎨 DESIGN TOKENS — edit to retheme
│   ├── base.css                ← Body, typography, shared utilities
│   ├── navbar.css              ← Navigation bar
│   ├── hero.css                ← Hero / landing section
│   ├── problem.css             ← Section 1: The Problem
│   ├── solution.css            ← Section 2: The Solution cards
│   ├── dashboard.css           ← Section 3: Dashboard UI
│   ├── motivation.css          ← Section 4: Gamification / badges
│   ├── mentorship.css          ← Section 5: Mentorship flow
│   ├── communication.css       ← Section 6: Before/After comms
│   ├── timeline.css            ← Section 7: Personal journey
│   ├── collaboration.css       ← Section 8: Collaboration network
│   ├── finale.css              ← Final closing section
│   ├── animations.css          ← All @keyframes & reveal utilities
│   └── responsive.css          ← Mobile / tablet breakpoints
│
└── js/
    ├── cursor.js               ← Custom animated cursor
    ├── hero-canvas.js          ← Three.js neural network background
    ├── collab-canvas.js        ← Canvas 2D collaboration graph
    ├── reveal.js               ← Scroll-triggered reveal animations
    ├── dashboard.js            ← Counters, progress bars, activity bars
    ├── tilt.js                 ← 3D perspective tilt on solution cards
    └── parallax.js             ← Scroll parallax + navbar scroll effect
```

---

## 🚀 How to Run

1. **Extract** this ZIP to any folder on your computer
2. **Open** `index.html` in Chrome, Edge, or Firefox
3. ✅ No server required — everything runs locally

> **Note:** Three.js is loaded from CDN. You need internet access on first load for the hero animation. All other sections work offline.

---

## 🎨 How to Customize

### Change Colours / Theme
Open `css/variables.css` — all design tokens are here:
```css
--blue:   #00c6ff;   /* Primary accent */
--violet: #8b5cf6;   /* Secondary accent */
--cyan:   #06ffd4;   /* Highlight colour */
--pink:   #f472b6;   /* Tertiary accent */
--gold:   #fbbf24;   /* Award / badge colour */
--bg:     #020508;   /* Page background */
```

### Change Your Name / Content
All text content is in `index.html`. Each section is clearly commented:
```html
<!-- ═══════════════════════════════════════════
     SECTION 7: PERSONAL STORY / TIMELINE
═══════════════════════════════════════════ -->
```

### Add / Remove Solution Cards
In `index.html`, find the `.solution-grid` div and copy/paste a `.sol-card` block.

### Change Timeline Events
In `index.html`, find the `.timeline` div and edit `.tl-item` blocks.

### Change Dashboard Numbers
- Progress bars: change `data-width="87"` and `data-target="87"`
- Counters: change `data-target="847"`
- Leaderboard: edit `.lb-item` rows directly in HTML

### Adjust Animations
- Scroll reveal delays: add/change `reveal-delay-1` through `reveal-delay-6` classes
- Keyframes: edit `css/animations.css`
- Card tilt intensity: change `* 10` in `js/tilt.js` (line ~17)

---

## 🌐 Sections Overview

| # | Section | File(s) |
|---|---------|---------|
| Hero | Neural network + title | `css/hero.css` · `js/hero-canvas.js` |
| 01 | The Problem | `css/problem.css` |
| 02 | The Solution | `css/solution.css` · `js/tilt.js` |
| 03 | Dashboard | `css/dashboard.css` · `js/dashboard.js` |
| 04 | Motivation | `css/motivation.css` |
| 05 | Mentorship | `css/mentorship.css` |
| 06 | Communication | `css/communication.css` |
| 07 | Personal Story | `css/timeline.css` |
| 08 | Collaboration | `css/collaboration.css` · `js/collab-canvas.js` |
| — | Finale | `css/finale.css` |

---

## 📱 Responsive
- Desktop: full layout with side-by-side grids
- Tablet (≤1024px): 2-column grids
- Mobile (≤900px): single column, hidden nav links
- Small mobile (≤480px): further stack adjustments

---

## 🛠 Tech Stack
- **HTML5** — semantic markup
- **CSS3** — custom properties, grid, flexbox, keyframes
- **Vanilla JS** — no framework, no build step
- **Three.js r128** — 3D particle hero (CDN)
- **Canvas 2D API** — collaboration network graph

---

*Designed for BGSIT College Management Presentation · 2025*
*Proposal by Jeevan Gowda K M — Final Year, CSE*
