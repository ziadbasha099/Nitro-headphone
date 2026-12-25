# NITRO — Headphone Store Concept

An Arabic (RTL) storefront for a **fictional** headphone brand, built with plain HTML, CSS and JavaScript (no framework, no runtime dependencies).

> Portfolio project. The brand, prices, statistics, ratings and testimonials are placeholder content. Nothing is sold and no payment is taken.

**Live demo:** https://ziadbasha099.github.io/Nitro-headphone/

![Home page](docs/screenshots/home.png)

<details><summary>More screenshots</summary>

![Product page](docs/screenshots/shop.png)
![Cart and demo checkout](docs/screenshots/checkout.png)
<img src="docs/screenshots/mobile.png" width="300" alt="Mobile layout">

</details>

## Features
- Three colourways that re-theme the whole page through CSS custom properties
- Cart that persists across reloads, with stock limits
- Demo checkout with accessible inline validation and an order confirmation
- Responsive RTL layout with a mobile menu, checked down to 320px
- Respects `prefers-reduced-motion`

## My role
Design and front-end development by [Ziad Basha](https://github.com/ziadbasha099).

## Engineering decisions
| Problem | Decision |
|---|---|
| Product data was duplicated in two scripts | One catalogue in `js/products.js`, used by every page |
| Cart logic is hard to test against the DOM | `Cart` receives its storage and catalogue as arguments, so tests run in Node |
| `localStorage` can be blocked, corrupted or edited | Saved data is filtered to known products and valid quantities; failures are logged and the page keeps working |
| A demo checkout should not collect real data | No payment fields; form values are never sent or stored |

## Lighthouse (home page)
| | Before | After |
|---|---|---|
| Performance (mobile / desktop) | 100 / 100 | 100 / 100 |
| Accessibility | 94 | 100 |
| Best practices | 96 | 96 |
| SEO | 91 | 100 |
| Page weight, mobile | 4.69 MB | 2.42 MB |

Measured locally on 24 December 2026. Google Fonts was blocked in the test environment, so scores on the live site may differ.

## Run locally
ES modules need a web server; opening the files directly will not work.

```bash
npm start      # http://localhost:8000 (requires Python 3)
npm test       # requires a current Node.js release
```

## Deploy to GitHub Pages
Repository **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## Structure
```
index.html  shop.html  checkout.html  privacy.html
style.css   shop.css
js/         catalogue, cart, pricing, validation, page controllers
tests/      unit tests (node:test)
assets/     images and video
```

## Limitations and next steps
- No backend: orders are simulated. A database for orders is the natural next step.
- Product media is placeholder material and should be replaced with original or licensed assets.
