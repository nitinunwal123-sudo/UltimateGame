# UltimateGame.com

A beginner-friendly, static browser gaming portal.

## Run locally
1. Extract the ZIP.
2. Open the `ultimategame` folder in VS Code.
3. Install the **Live Server** extension (by Ritwick Dey).
4. Right-click `index.html` → **Open with Live Server**.

You can also open `index.html` directly in a browser, but Live Server is recommended.

## What's included
- Responsive, colourful Poki-inspired homepage (original layout and branding).
- 60 game cards, search, category filters and sorting.
- Individual game pages (`game.html?id=...`).
- Six original playable mini-game mechanics: Snake, Memory Match, Dodge, Pong, Breakout and Catch.
- Keyboard, mouse and touch-button controls.

**Important:** The 60 catalogue entries are themed variations built from six reusable gameplay engines, not 60 separately authored game mechanics. This starter uses original mini-games and does not copy Poki's branding or game assets.

## Free hosting
Use GitHub Pages:
1. Create/sign in to a GitHub account.
2. Create a public repository named `ultimategame`.
3. Upload all files in this folder (not the ZIP itself).
4. Open repository **Settings → Pages**.
5. Under Build and deployment choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for deployment. Your free site URL will look like `https://YOUR-USERNAME.github.io/ultimategame/`.

For a custom `ultimategame.com` domain, you must own/register that domain; the domain name itself is not free. GitHub Pages hosting is free for public repositories.

## Adding a game
Add a new object to `games.js`. `type` must be one of `snake`, `memory`, `dodge`, `pong`, `breakout`, or `catch`.
