# Supreme Khatiwada

A single-page React portfolio built with Vite and Tailwind CSS. Fontsource serves Archivo Black, Space Mono and Inter locally.

## Development

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Run `npm run build` for production and `npm run preview` to check the result.

## GitHub Pages

Pushes to `main` trigger `.github/workflows/pages.yml`. The workflow installs dependencies from the lockfile, builds the site with Vite and deploys only `dist/` to [pheonixlione.github.io](https://pheonixlione.github.io/). Keep the Pages source set to **GitHub Actions**. The repository root contains uncompiled JSX.

## Content and publication

Edit `src/data/projects.js` for the public CV content. Private placement records and the original CV are excluded from this repository.

The SEIR project offers an email request link by default. Set `VITE_SEIR_REPORT_URL` to a public PDF URL to link directly to the report. Vite embeds that value into the client build, so check it before publishing.

## Artwork

Animations run by default. Visitors with reduced motion enabled can tap Play animations on the illustrated computer to remember their choice in this browser. Open ?motion=play to opt in directly or ?motion=system to restore the system preference. The scroll star and window frames use Framer Motion. The animated paper, card frames and paint are separate from the text so the CV remains stationary. The 47 tabs sticker is a decorative caption.

The Tailwind theme is in `src/palette.css`. `src/Paint.jsx` provides the SVG splatters, organic fills, torn edge and illustrated accents. The raster artwork below was created with the built-in image generation tool and encoded as WebP.

### public/computer.webp

Square transparent PNG. Create a single outstanding die-cut vinyl sticker illustration as the main hero art for a playful maximalist data science portfolio. One very large chunky retro off-white beige 1980s all-in-one personal computer with built-in CRT screen and floppy drive, foreshortened separate chunky keyboard in the foreground, and small wired mouse on the right with a looping black cord. Front three-quarter view looking slightly down on it, front faces slightly LEFT, right side visible, whole composition dynamically tilted 9 degrees clockwise like a slapped-on sticker. Nearly square compact silhouette. Screen is deep black with a HUGE simple bright neon acid lime green pixel-art smiling face, two vertical pixel eyes and a wide upward curved stepped smile, little cyan pixel shine. The computer should radiate personality and retro joy! Bold 90s skate graphic / punk zine pop art comic print. Thick varied black hand-inked cartoon contours and chunky graphic shadows. Bold flat cream white lit panels with lavender and electric purple side panels and cyan reflected edges, hot pink floppy disk slot accent, lime power light, several pink, aqua, and yellow keycaps on a cream keyboard. A tiny yellow smiley sticker pasted on right side of computer. Rich authentic screen printed halftone dot shadows, vintage ink speckles. Strong silhouette, high impact, extremely clean and legible at a glance. A generous solid ivory white contour cutline hugging the silhouette of the entire grouped object, with a hard offset black shadow just outside white border. Isolated on transparent background. NO background, NO floor, NO words, NO letters, NO branding, NO surrounding graphics. Keep entire silhouette uncropped with small transparent margins all around.

### public/paint.webp

A wide landscape 2:1 aspect ratio abstract mixed-media handmade paint backdrop for a maximalist punk pop-art screen printed poster. Entirely flat overhead scan, full bleed. No writing, NO type, NO letters, no subjects, no icons. The underlying paper is warm ivory off-white with subtle authentic fibrous paper grain. Deliberately asymmetric composition. Keep upper 12% of the image and most of the center LEFT half clean light warm cream paper, open negative space where type will go later. Frame this open area on its far left edge with a wild vivid sunny yellow broad dry bristle paint sweep, sweeping from lower left up to the upper left in a diagonal towards center, the yellow paint should occupy only the leftmost 18% edge. A few messy random black ink splashes, spatters, tiny paint droplets and black faded halftone dots along far left edge. Bottom left edge and bottom middle have very vibrant neon hot pink broad swishes of ink with visible bristle brush texture, blending into the yellow. RIGHT HALF of the page is a glorious explosion of highly saturated dense layered paint, big electric sky cyan brush marks, ultramarine cobalt blue and hot violet sweeping up toward upper right off the canvas, hot pink splashes coming in from right and an accent of sunny yellow. Halftone screen print dot textures visible within paint on right side. Keep the composition strong with HUGE chunky flat opaque solid color shapes with ragged bristly edges and a handful of messy black ink flicks, visible pigment, uneven rough deckled brush edges and splattery details. Bold colorful energetic analog printmaking, urban street art, very tactile. No gradients, no vector art, no drop shadows, no border, no text, NO WORDS.
