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

## Files

- `src/components/Fireworks.jsx` - Canvas fireworks animation
- `src/components/HappyPinky.jsx` - Animated title
- `src/styles.css` - Styles and responsive rules

