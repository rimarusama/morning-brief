# Morning Brief

**Today's news in short: India, world, markets and deals.**

Live site: https://rimarusama.github.io/morning-brief/

A new edition goes up every morning by about 6:15 AM IST. Each edition has:

| Part | What it is |
| --- | --- |
| Market ticker | Sensex, Nifty, rupee, crude and more at the last Indian close |
| Top 5 | The five stories to know, one line each; tap to jump to the full story |
| Stories | 12–16 stories of under 60 words each in India, World, Markets, Business, Economy, Tech, Science and Sports, each with its key number, *why it matters* and a link to the original report |
| Coming up | Events today and this week, in IST |
| Exam | Stories with a fact worth remembering for SSC, Banking, RRB and MBA exams (practise them on the [GK Practice Sheet](https://rimarusama.github.io/gk-practice-sheet/)) |
| Saved | Stories you bookmarked, kept on your device |
| Past editions + search | Every earlier edition, and search across all of them |

Add it to your home screen from the browser menu and it opens like an app, including the last edition you loaded when you're offline. The **Aa** button makes the text bigger.

## How the daily update works

A scheduled Claude task runs every morning at 5:40 AM IST. It researches the news since the previous edition, writes the stories in its own words with source links, adds a new file in `data/`, lists it in `data/editions.json`, runs `node scripts/check.js`, and pushes to `main`. GitHub Pages republishes the site within a couple of minutes. Full steps: [docs/daily-update.md](docs/daily-update.md).

## Files

```
index.html               the whole site (HTML, CSS and JavaScript in one file)
data/editions.json       list of editions, newest first
data/YYYY-MM-DD.json     one file per edition
scripts/check.js         checks every edition before it goes live
sw.js                    offline support (network first, so new editions show at once)
manifest.webmanifest     "add to home screen" settings
icon*.png, icon.svg      app icons
docs/                    edition format and the daily process
```

## Fixing a mistake

Open the edition's file in `data/` on GitHub, tap the pencil icon, correct the text, and commit. Run `node scripts/check.js` first if you are editing on a computer. The format is described in [docs/format.md](docs/format.md).
