# Szprycha

One-page website of a fictional bike workshop in Gdynia, Poland. **Demo project**: the address and contact details are made up. The site is in Polish.

Built with Astro and strict TypeScript, fully static. The only JavaScript in the browser runs the sample booking form with a calendar (`#rezerwacja`). The form sends and stores nothing. Without JavaScript, that section shows the phone number and e-mail instead.

The design was chosen from three variants, each also in an edited version: open `docs/variants/index.html` to compare them. The project was made by AI agents in the author's own orchestrator, Software Studio, and the author made the decisions.

## Run

Needs Node.js 22.12 or newer (22.19 or newer avoids an npm warning from `undici`, a dependency of Astro).

```sh
npm ci --ignore-scripts
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | development server |
| `npm run lint` | ESLint, including accessibility rules for `.astro` files |
| `npm run typecheck` | `astro check` |
| `npm test` | Vitest: builds the site to a temporary folder, then checks the HTML, the calendar rules and the form (jsdom) |
| `npm run build` | static site in `dist/` |
| `npm run preview` | preview of the built site |

The scripts turn off Astro telemetry with POSIX shell syntax (macOS, Linux, or WSL / Git Bash on Windows).

## Content

Prices, opening hours, contact details, hand-over steps and the sample busy hours are in `src/content/site.ts`.

## Hosting

Live demo: https://szprycha.lukaszzychal.dev (Cloudflare Pages, not indexed by search engines).

`public/_headers` sets the security headers and `X-Robots-Tag: noindex`; `public/robots.txt` blocks crawlers. Any static file host can serve `dist/`. Deploy by hand:

```sh
npm run build
npx wrangler pages deploy dist --project-name szprycha --branch main
```

## Security

The page loads nothing from other servers and its content security policy allows only its own script and styles. CI checks dependencies and secrets. `overrides` in `package.json` replaces outdated parsers used by `svgo` (a dependency of Astro); remove it when `npm audit` is clean without it.

Astro stays at 7.3 until the project moves to Node.js 22.23, which newer versions require. Two moderate advisories remain (GHSA-mh32-jxcr-mh9f, GHSA-r3h5-4585-7x3w). They concern dynamic tag names and the `@astrojs/node` server; this static page uses neither.

## License

[MIT](LICENSE)
