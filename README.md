# ascii-cam

A small web app that turns your webcam feed into live ASCII art in the browser. Pure client-side — the video stream never leaves the page.

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite, click **start**, and grant camera access.

## Controls

| Control  | What it does |
| -------- | ------------ |
| columns  | Output width in characters (20–240). Higher = more detail, more CPU. |
| ramp     | Character set used to map brightness to glyphs. `dense` gives the most detail; `blocks` and `binary` are stylized. |
| invert   | Swap light and dark mapping. |
| mirror   | Flip horizontally — feels more natural, like a mirror. |

## Build

```sh
npm run build
npm run preview
```

The static `dist/` folder is deployable to any static host (GitHub Pages, Netlify, Vercel).

## How it works

Each frame, a downscaled snapshot of the video is drawn to an off-screen `<canvas>`. Per-pixel luminance (Rec. 709 weights) is mapped to a glyph in the selected ramp; the resulting rows are joined and dropped into a `<pre>` element. No runtime dependencies — Vite handles the bundling, and that's it.

## License

MIT
