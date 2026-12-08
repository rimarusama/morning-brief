# The daily update

A scheduled Claude task called **Morning Brief daily edition** runs every morning at **5:40 AM IST** and publishes a new edition by about 6:15 AM IST.

## Steps it follows

1. Clone this repository and read `data/editions.json`.
2. If today's file already exists and was written after 5:00 AM IST today, stop — today's edition is done. (An earlier, overnight version is replaced.)
3. Work out the period to cover: from the previous edition's news up to now (normally the previous day plus overnight; longer after a missed run or over a weekend).
4. Research with web search, in passes: a broad sweep of India, world, markets, business and deals, economy, tech, science and sports; then the full articles for the leading stories, preferring official sources (PIB, RBI, SEBI, ministries, exchange filings, company releases) and established publications.
5. Check facts: every number and name must appear in a source; important figures are cross-checked against a second source; dates are checked so old stories are not presented as new. Anything that cannot be confirmed is left out.
6. Write 12–16 short stories in its own words (no copied sentences): 35–60 words each, a key number (`stat`), an optional one-line *why it matters*, an *exam fact* where one fits, and 2–3 source links. Then the Top 5 lines, the markets ticker and the coming-up list.
7. Save `data/YYYY-MM-DD.json`, add the edition to the top of `data/editions.json`, run `node scripts/check.js`, and fix anything it reports.
8. Commit and push to `main`. GitHub Pages republishes in a minute or two.
9. Send the owner a short note with the top headlines and the site link.

## Pausing or changing it

The task is in Claude under scheduled tasks. Ask Claude to pause it, change its time, or change what it covers.

## Common problems

| Problem | Fix |
| --- | --- |
| Site shows yesterday's edition | GitHub Pages can take a few minutes; refresh. If it is past 7 AM, check the task's latest run. |
| A story has a mistake | Edit the edition file on GitHub (see the README). |
| `check.js` reports problems | Each line says which file, story and field is wrong. |
