# savor.studio

"Coming soon" page for Savor Studio, served by GitHub Pages at https://savor.studio.

Everything lives in `docs/`:

| File | What it is |
|---|---|
| `index.html` | The page: type, styles, and the WebGL silk shader, all inline |
| `404.html` | Sends any unknown URL back to the home page |
| `CNAME` | Custom domain for GitHub Pages |

To preview locally: `python3 -m http.server -d docs 8000` then open http://localhost:8000.

## The backdrop

A single fragment shader (`<script id="fs">` in `index.html`) renders lit, slowly
moving satin from domain-warped simplex noise. Knobs worth knowing:

- `uv * 0.44`: fold size (smaller number gives bigger folds)
- `BUMP`: relief depth
- `c0`–`c3`, `cool`: the palette (aubergine, oxblood, copper, champagne, indigo shadow)
- `uTime * 0.32`: overall speed
- `aces(col * 0.95)`: exposure

Render resolution adapts to the device's frame rate, the pointer gently steers the
key light, `prefers-reduced-motion` gets a single still frame, and browsers without
WebGL fall back to a CSS gradient.

## Hosting

GitHub Pages from `main` → `/docs`, HTTPS enforced. DNS is at Porkbun (four `A`
records to GitHub's `185.199.108–111.153`, `www` CNAME to `ramiksadana.github.io`).
