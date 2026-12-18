# Rayyan Shaikh, portfolio

My personal portfolio: AI/ML projects, hackathon wins and photography, in an editorial olive, bone and red design.

- Self-drawing signature intro, animated contour-line background and smooth scrolling (Lenis)
- Hero avatar with a see-through helmet outline at rest; moving the cursor paints the real Brazil GP helmet in a liquid trail that melts away, Lando Norris style. Lock it on with the button. The hero is pinned while a neural-network view grows over it as you scroll
- Calligraphy signature that writes itself as you scroll, built from vector pen strokes
- Avatar rising in the footer, with the helmet on hover or tap
- Photo trail from behind the lens, with scroll-driven reveals and parallax
- Project cards with animated emblems and a detail panel, plus experience, awards, skills and writing

It's plain HTML, CSS and JavaScript with no build step. Fonts are Mona Sans and Gloock from Google Fonts.

## Brand files

`brand/` holds the full-resolution signature (SVG in olive, red and white, plus transparent PNGs) the illustrated avatar as a transparent PNG, and the helmet design as SVG.

## Run it on localhost

From the repo folder, start any static server, then open the link it prints.

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173 in your browser.
