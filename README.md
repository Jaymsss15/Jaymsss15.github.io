<div align="center">
 
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/favicon.png">
  <img src="assets/tm-black.png" alt="Tiago Marques logo" width="90" />
</picture>
 
# Tiago Marques · Portfolio
 
**Software Developer & Audio Engineer**
 
Personal portfolio website showcasing my audio plugins (**ALMA** and **TMVerb**), my game **Sueca**, software projects and music production.
 
[LinkedIn](https://www.linkedin.com/in/tiago-marques-789b3031b/) · [YouTube](https://www.youtube.com/@TiagoM_Music)
 
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![No dependencies](https://img.shields.io/badge/dependencies-none-brightgreen?style=flat)
 
<img src="assets/profile.jpg" alt="Tiago Marques" width="160" />
 
</div>
 
---
 
## About
 
A single-page portfolio built with **plain HTML, CSS and JavaScript**: no frameworks, no build step, no dependencies. The page scrolls through four sections (Home, Work, About, Contact), and every project opens as a full case study in an overlay, with its own deep link (`/#alma`, `/#tmverb`, `/#sueca`…) so the browser's back and forward buttons work as expected.
 
The site is fully bilingual (**English / Portuguese**), uses a monochrome black-to-white palette, and was designed around the theme of the work it presents: *where code meets sound*.
 
## Features
 
### General
- **Case studies as deep links**: each project opens in an overlay from its URL hash, with previous / next navigation, arrow keys to move between projects and `Esc` to close
- **EN / PT language toggle** that remembers your choice (`localStorage`) and falls back to the browser language
- **Responsive layout** for desktop and mobile
- **Scroll reveal animations** and a reading progress bar, using `IntersectionObserver`
- **Accessibility**: semantic HTML, keyboard support, visible focus states and full support for `prefers-reduced-motion`
 
### Home
- Profile photo in the hero, with my MSc and BSc
- A rotating "I build ___" headline (audio plugins, web apps, games, music) with a slide-up word swap
- **Calm sound waves** drawn on `<canvas>` that follow the mouse, with faint music notes (minims, crotchets, quavers…) drifting between them
 
### Work
Three featured projects shown as realistic previews. Clicking one opens its case study.
 
| Project | Description |
| --- | --- |
| **ALMA** | All-in-one processor in C++ / JUCE. 5 macro modules, each running a parallel chain of 3 effects (15 in total), plus an adaptive "ALMA mode" UI that translates DSP terms into beginner-friendly language. |
| **TMVerb** | Algorithmic stereo reverb in C++ / JUCE built on an 8-line Feedback Delay Network with a Hadamard matrix, decays up to 20 s and 9 factory presets. |
| **Sueca** | The classic Portuguese trick-taking card game, built from scratch in **Godot 4** (GDScript) for Windows 10/11, in English and Portuguese. [Repository](https://github.com/Jaymsss15/Sueca) |
 
The **ALMA** case study is a scroll-driven story over the real plugin interface:
- Hover the knobs to see what each macro holds
- Branches grow from each knob to its 3 effects
- Switch an effect chain on and off and change its amounts
- Flip all 15 effect names between their standard names and their "ALMA mode" names (e.g. *Compressor → Consistency*)
- Pick a factory preset (Default, Dreamy, Aggressive, Crunchy Radio) and watch the knob values and active effects change
- Showcase video ("Magia", remade with ALMA)
 
The **TMVerb** case study includes:
- A control explorer over the plugin screenshot
- A small **8-line FDN simulation** drawn on canvas, with Decay and Damping sliders and an impulse button
- The signal flow, showing which control drives each stage
- A **playable XY pad** with its three modes (Space, Spectral, Dynamics), using the same parameter mappings as the real plugin
 
The **Sueca** case study includes:
- Key game stats (40 cards, 3 bot players, 120 points per hand, 10 games to a "Moca")
- The 6 stages of a hand (`Shuffle` → `Cut` → `Deal` → `Trump` → `10 tricks` → `Score`)
- Gameplay and menu screenshots with a list of what the game includes
- A direct **Download for Windows** button and a link to the GitHub repository
 
### Other projects
- Filterable list (**All / Software / Music**)
- Featured music track ("Fall For You", with a lightweight YouTube embed that only loads when you press play) plus software projects:
  - [Ultimate Tic-Tac-Toe](https://github.com/Jaymsss15/Ultimate-Tic-Tac-Toe)
  - [Real Estate Website](https://github.com/Jaymsss15/Real-Estate-Website)
  - [Animals Game](https://github.com/Jaymsss15/Animals-Game)
 
### About
- Animated journey timeline that fills as you scroll
- **Playable toolkit**: my tools are balls in a small physics pit. Grab and throw them, or shake a category loose
- "Beyond code" side list
 
### Contact
- One-click **copy email** button (Clipboard API)
- Links to LinkedIn, GitHub and YouTube
 
## Project structure
 
```
.
├── index.html     # Page markup: hero, work, about, contact and the case-study overlay
├── style.css      # Design system, layout, animations, responsive rules
├── content.js     # All text in English and Portuguese
├── cases.js       # Case-study pages: ALMA, TMVerb, Sueca and the simpler projects
├── script.js      # Rendering, language toggle, overlay navigation, waves, toolkit physics, copy button
└── assets/        # Logo, profile photo, plugin screenshots, Sueca images, project thumbnails
```
 
### Assets
 
| File | Used for |
| --- | --- |
| `tm-white.png` / `tm-black.png` | Logo for dark / light backgrounds |
| `favicon.png` | Browser tab icon |
| `profile.jpg` | Hero photo |
| `alma.jpg`, `tmverb.jpg` | Plugin screenshots |
| `sueca-gameplay.jpg`, `sueca-menu.jpg`, `sueca-icon.png` | Sueca screenshots and game icon |
| `tictactoe.jpg`, `realestate.jpg`, `animals.jpg` | Other project thumbnails |
 
## Running locally
 
No installation needed. Clone the repository and open `index.html` in your browser:
 
```bash
git clone https://github.com/Jaymsss15/<repository-name>.git
cd <repository-name>
```
 
For the best experience (clipboard access, video embeds), serve it locally instead:
 
```bash
# Python
python -m http.server 8000
 
# or Node
npx serve .
```
 
Then open `http://localhost:8000`.
 
## Deployment
 
Because the site is fully static, it can be hosted anywhere: **GitHub Pages**, Netlify or Vercel.
 
To publish with GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.
 
## Changing or adding text
 
All text lives in `content.js`, in the `en` and `pt` objects of `window.TM`. To change a string, edit it in both languages.
 
To add a new piece of text:
 
1. Add a `data-t="yourKey"` attribute to the element in `index.html`
2. Add `yourKey` to both the `en` and `pt` objects in `content.js`
 
## Contact
 
**Tiago Marques**
- Email: [tfam7@live.com.pt](mailto:tfam7@live.com.pt)
- LinkedIn: [Tiago Marques](https://www.linkedin.com/in/tiago-marques-789b3031b/)
- GitHub: [@Jaymsss15](https://github.com/Jaymsss15)
- YouTube: [@TiagoM_Music](https://www.youtube.com/@TiagoM_Music)
 
---
 
<div align="center">
© 2026 Tiago Marques. All rights reserved.
</div>
 
