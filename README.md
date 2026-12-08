# Morning Brief

**The day's news in five minutes — India, world, markets and deals.**

Live site: https://rimarusama.github.io/morning-brief/

A new edition goes up every morning by about 6:15 AM IST. Each edition has:

| Part | What it is |
| --- | --- |
| Markets strip | Sensex, Nifty, rupee, crude and more at the last Indian close |
| 60-second brief | The five stories to know, one line each — tap to jump to the full story |
| What to watch | Events coming up today and this week, in IST |
| Stories | 12–20 stories in India, World, Markets, Business & Deals, Economy, Tech, Science and Sports. Each has a short summary, *why it matters*, an *exam fact* where useful, and source links |
| Exam picks | Stories with a fact worth remembering for SSC, Banking, RRB and MBA exams (practise them on the [GK Practice Sheet](https://rimarusama.github.io/gk-practice-sheet/)) |
| Saved | Stories you bookmarked, kept on your device |
| Past editions + search | Every earlier edition, and search across all of them |

It works well on a phone: add it to your home screen from the browser menu and it opens like an app, including the last edition you loaded when you're offline. The **Aa** button makes the text bigger.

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
