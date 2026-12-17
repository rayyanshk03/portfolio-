# Rayyan Shaikh, portfolio

My personal portfolio site: AI agents, retrieval systems and the products around them, with a light motorsport theme.

- Start-lights intro, then a hero with an animated racing circuit and a live telemetry readout
- "On track": a pinned, sideways-scrolling track of project cards
- Animated stats, a skills "setup sheet", and "Team radio" contact links
- Smooth scrolling (Lenis), scroll animations (GSAP + ScrollTrigger), custom cursor and magnetic buttons

It's plain HTML, CSS and JavaScript with no build step.

## Run it on localhost

From the repo folder, start any static server, then open the link it prints.

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173 in your browser.

Or with Node:

```bash
npx serve .
```

## Files

- `index.html`: page structure
- `style.css`: all styles
- `main.js`: content (projects, skills, stats) and all animation

To add or change a project, edit the `projects` array at the top of `main.js`.
