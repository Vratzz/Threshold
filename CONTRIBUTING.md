# Contributing to Threshold

Thanks for wanting to help. Threshold is small on purpose, so the best contributions keep it that way.

## Good first contributions
- **A new fact** for a reason in `src/content.js`. It must come from published research: add the citation to `docs/research-sources.md`, and keep the fact readable in about five seconds.
- **A new mini-activity** in `src/app.js` (`activities`). It should take 15 seconds or less, need no account, and save nothing.
- **A new companion** in `src/art.js`: add two colour variants to `COMPANIONS` (and a drawing in `SPECIES` if it needs ears, a tail or markings). Original characters only, no copyrighted ones.
- **A new reward** in `src/art.js`: add a function to `REWARDS[set]` that returns SVG in a 64×64 box, and it rotates into that collection automatically.
- **A new badge** in `src/content.js` (`badges`) with its test in `src/app.js` (`BADGE_TESTS`). Badges should reward variety and kindness to yourself, never punish.
- Accessibility fixes, and translations of the copy.

## Guidelines
- No tracking, analytics or network calls beyond fonts.
- No shame language. The "still want to open" path must always stay one tap away.
- Keep it build-free: plain HTML, CSS and JavaScript.
- If you change any file listed in `sw.js`, bump `CACHE`.

## Running
```bash
python3 -m http.server 8000
```

Open a pull request with a screenshot or GIF of the change.
