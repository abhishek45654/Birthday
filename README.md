# Happy Birthday Pinky

A small React app (Vite) that shows fireworks and an animated "Happy Birthday Pinky" message. Responsive for phone and laptop.

## Run locally

Install dependencies and start dev server:

```bash
npm install
npm run dev
```

Open the printed `localhost` URL in browser.

## Deploy to GitHub Pages

1. Build the app:

```bash
npm run build
```

2. Serve `dist/` from GitHub Pages using a static hosting setup. One simple way is to use the `gh-pages` package or GitHub Actions to publish `dist/` to the `gh-pages` branch.

### Option A — `gh-pages` (quick)

- Install:

```bash
npm install --save-dev gh-pages
```

- Ensure `package.json` contains these scripts (already added):

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

- If your repo will be hosted at `https://<user>.github.io/<repo>/`, set `VITE_BASE` before building:

```bash
VITE_BASE='/<repo>/' npm run deploy
```

Replace `<repo>` with your GitHub repository name.

### Option B — GitHub Actions (recommended)

- A workflow is included at `.github/workflows/deploy.yml`. Before pushing, edit the file and replace `<REPLACE_WITH_YOUR_REPO_NAME>` with your repository name (include leading and trailing slash), e.g. `/birthday/`.

- Commit and push to `main`. The workflow will build with `VITE_BASE` set and publish `dist/` to the `gh-pages` branch automatically.

## Verify

- Locally preview the production build:

```bash
npm run build
npm run preview
```

- After deploy, visit `https://<your-username>.github.io/<repo>/`.

## Files

- `src/components/Fireworks.jsx` - Canvas fireworks animation
- `src/components/HappyPinky.jsx` - Animated title
- `src/styles.css` - Styles and responsive rules

