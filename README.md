# RangYatra — Interactive Indian Art & Heritage Atlas

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000?logo=vercel)](https://rang-yatra-interactive-art-map.vercel.app/)
[![Built with](https://img.shields.io/badge/Built%20with-HTML%20%7C%20CSS%20%7C%20JavaScript-E34F26)](https://developer.mozilla.org/en-US/docs/Web)
[![Map](https://img.shields.io/badge/Maps-Leaflet-199900)](https://leafletjs.com/)

**RangYatra** is a browser-based interactive atlas connecting places across India with the art forms, architecture and craft traditions associated with them. It makes cultural exploration visual, searchable and approachable.

> **Live project:** [rang-yatra-interactive-art-map.vercel.app](https://rang-yatra-interactive-art-map.vercel.app/)

## Features

- **Interactive map:** Explore 16 curated locations across 11 Indian states and regions.
- **Category filters:** Filter Painting, Sculpture, Architecture, Folk and Craft.
- **Search:** Find a place by location, state or art tradition.
- **Heritage highlights:** Jump to featured sites from the sidebar.
- **Context-rich popups:** Read a historical overview, period and associated tradition.
- **Location imagery:** Attempts to retrieve page images through Wikipedia's REST summary endpoint, with a designed fallback if unavailable.
- **Responsive layout:** Map and exploration panel adapt to smaller screens.

## Technology

| Technology | Purpose |
|---|---|
| HTML5 | Structure and content |
| CSS3 | Responsive layout, visual design and interactions |
| Vanilla JavaScript | Location data, search, filtering and popup behaviour |
| [Leaflet 1.9.4](https://leafletjs.com/) | Interactive map and markers |
| [Esri World Street Map](https://www.arcgis.com/) | Map tiles |
| [Wikipedia REST API](https://en.wikipedia.org/api/rest_v1/) | Optional page summaries and image discovery |
| Google Fonts | Cormorant Garamond and DM Sans |
| Vercel | Static hosting and Git-based deployment |

## Run locally

No package installation, API key or backend server is required.

```bash
git clone https://github.com/Sarvesh0508/RangYatra-Interactive-Art-Map.git
cd RangYatra-Interactive-Art-Map
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). You can also open `index.html` directly in a modern browser.

## Project structure

```text
RangYatra-Interactive-Art-Map/
├── index.html
├── styles.css
├── app.js
├── package.json
├── CONTRIBUTING.md
├── SECURITY.md
├── tests/
│   └── app.test.js
└── .github/workflows/
    ├── quality.yml
    └── lighthouse.yml
```

The HTML, styles and application logic are maintained separately. Automated checks run with Node.js's built-in test runner and GitHub Actions.

## External services and privacy

- Map tiles are loaded from Esri's World Street Map service.
- Optional page summaries and image discovery use Wikipedia's public REST endpoint.
- Google Fonts and Leaflet assets are loaded from public CDNs.
- No application API key, account login or backend database is required.
- Search and filter actions run in the browser; search text is not submitted to an application server.

An internet connection is needed for map tiles, external images and CDN assets. If Wikipedia image discovery fails, the popup uses its built-in fallback.

## Development and tests

Node.js 22 or newer is recommended for the zero-dependency quality checks. No runtime package installation is required.

```bash
npm run check
```

GitHub Actions runs the same test command on pushes to the default branch and the upgrade branch, and on pull requests targeting the default branch. The automated suite is a regression check; it does not replace browser testing.

## Vercel deployment

This is a static site. Recommended project settings:

- **Framework Preset:** Other
- **Root Directory:** repository root (`./`)
- **Build Command:** none
- **Output Directory:** default static output
- **Install Command:** none

Connect the GitHub repository to Vercel and deploy from `main`. Use preview deployments to validate changes before production.

## Manual quality checklist

- [ ] Page loads without JavaScript errors.
- [ ] All 16 location markers appear.
- [ ] Search works for place, state and art-form keywords.
- [ ] Every category filter and featured-site shortcut works.
- [ ] Popups show the correct location details.
- [ ] Image failures show a fallback, not a broken image.
- [ ] Map remains usable on a narrow/mobile viewport.
- [ ] Map and image-source attributions remain visible.

## Known limitations

- Location data is maintained in `app.js` rather than loaded from a content-management system.
- Image availability and metadata depend on Wikipedia's public REST endpoint.
- Map rendering depends on an external tile provider and an internet connection.
- The automated suite covers selected regression checks. The checklist above covers additional browser behaviour that still requires manual verification.

## Planned improvements

- Move location records into a validated JSON data file.
- Improve keyboard navigation and accessibility labels.
- Add verified image credits and richer source references for historical descriptions.
- Add genuine project screenshots and a short walkthrough.

## Contributing

This is a personal portfolio project. Keep proposed changes focused, explain the user-facing reason, and avoid adding dependencies without a clear need. Before opening a pull request, run `npm test`, check the browser console, and test the affected feature at desktop and mobile widths. Update the manual checklist when behaviour changes.

## Reporting a problem

Include your browser and device, clear reproduction steps, expected behaviour and actual behaviour. Do not include credentials, private data or personal information in an issue.

## License

No open-source license is currently included. Until one is added, the source remains subject to the repository owner's rights; do not assume unrestricted reuse.
