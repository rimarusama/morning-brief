# Edition format

Each edition is one JSON file, `data/YYYY-MM-DD.json`, named after the morning it is published (IST). `data/editions.json` lists every edition, newest first.

## data/editions.json

```json
{
  "editions": [
    {"date": "2026-12-09", "covers": "7–8 Dec 2026", "count": 19, "lead": "Headline of the first story"}
  ]
}
```

`count` must equal the number of stories in that edition's file; `lead` is the first story's title.

## data/YYYY-MM-DD.json

```json
{
  "date": "2026-12-09",
  "covers": "8 Dec 2026",
  "updated": "2026-12-09T06:05:00+05:30",
  "brief": [
    {"text": "One sentence, under 22 words.", "story": "story-id"}
  ],
  "markets": {
    "asof": "Indian close, Tue 8 Dec",
    "items": [
      {"k": "Sensex", "v": "84,406.94", "c": "−0.08%", "dir": "down"}
    ]
  },
  "stories": [
    {
      "id": "short-id",
      "cat": "india",
      "title": "Headline, under 110 characters",
      "summary": "2–3 sentences, 35–60 words, in our own words.",
      "why": "Optional: one short sentence on why it matters (max 22 words).",
      "exam": "Optional: one exam-worthy fact linked to the story (max 25 words).",
      "stat": {"n": "7–5", "l": "Sindarov's lead, 2 games left"},
      "sources": [{"name": "Publication", "url": "https://..."}]
    }
  ],
  "watch": [
    {"when": "Thu, 12:30 AM IST", "text": "What is happening."}
  ]
}
```

| Field | Rules |
| --- | --- |
| `date` | Same as the file name. |
| `covers` | The news period, e.g. `8 Dec 2026` or `6–8 Dec 2026`. |
| `updated` | When the edition was written, with the `+05:30` offset. |
| `brief` | Exactly 5 lines: the Top 5 strip. Each `story` must be an `id` in `stories`. |
| `markets` | Optional. `dir` is `up`, `down` or `flat` (colour and arrow). `v` may be empty if only a change is known. |
| `stories` | 12–16 stories (8–20 allowed), most important first for an Indian reader. `id`: lowercase letters, digits, hyphens; unique in the file. Titles under 90 characters. No em dashes anywhere. |
| `stat` | The story's key number, shown as its picture: `n` up to 10 characters (`₹15,000 cr`, `7–5`, `44`, `−8%`), `l` a label up to 36 characters. Use a confirmed figure; for a story with no clear number, use a short word such as a place name. |
| `cat` | One of `india`, `world`, `markets`, `business`, `economy`, `tech`, `science`, `sports`. |
| `exam` | Only stable, checkable facts (capitals, organisations and their HQs, exercise names, records). Leave the field out when there is nothing useful. |
| `sources` | At least one, normally two or three; `https://` links to the actual articles or official pages. |
| `watch` | Optional upcoming events, times in IST. |

Run `node scripts/check.js` after any edit; it must print `All checks passed.`
