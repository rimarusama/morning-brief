#!/usr/bin/env node
// Checks every edition before it goes live. Run from the repository root:  node scripts/check.js
// Prints "All checks passed." or a list of problems (and exits with code 1).
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dataDir = path.join(root, 'data');
const CATS = ['india', 'world', 'markets', 'business', 'economy', 'tech', 'science', 'sports'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const problems = [];
const bad = (where, msg) => problems.push(where + ': ' + msg);

function readJSON(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (e) { bad(path.relative(root, file), 'not valid JSON (' + e.message + ')'); return null; }
}
const isStr = (v, min = 1) => typeof v === 'string' && v.trim().length >= min;
const words = (v) => (isStr(v) ? v.trim().split(/\s+/).length : 0);

// ---- manifest ----
const manifest = readJSON(path.join(dataDir, 'editions.json'));
const files = fs.readdirSync(dataDir).filter((f) => DATE.test(f.replace(/\.json$/, '')) && f.endsWith('.json'));
if (manifest) {
  const eds = manifest.editions;
  if (!Array.isArray(eds) || !eds.length) bad('editions.json', '"editions" must be a non-empty array');
  else {
    const seen = new Set();
    eds.forEach((e, i) => {
      const w = 'editions.json[' + i + ']';
      if (!DATE.test(e.date || '')) bad(w, 'date must look like YYYY-MM-DD');
      if (seen.has(e.date)) bad(w, 'duplicate date ' + e.date);
      seen.add(e.date);
      if (i > 0 && e.date >= eds[i - 1].date) bad(w, 'editions must be newest first');
      if (!files.includes(e.date + '.json')) bad(w, 'no file data/' + e.date + '.json');
      if (!isStr(e.lead, 10)) bad(w, '"lead" (headline of the top story) is missing');
      if (typeof e.count !== 'number') bad(w, '"count" must be a number');
    });
    files.forEach((f) => { if (!seen.has(f.replace(/\.json$/, ''))) bad('data/' + f, 'not listed in editions.json'); });
  }
}

// ---- editions ----
files.forEach((f) => {
  const where = 'data/' + f;
  const ed = readJSON(path.join(dataDir, f));
  if (!ed) return;
  if (ed.date !== f.replace(/\.json$/, '')) bad(where, '"date" must match the file name');
  if (!isStr(ed.covers)) bad(where, '"covers" is missing (e.g. "8 Dec 2026")');
  if (isNaN(new Date(ed.updated))) bad(where, '"updated" must be an ISO time like 2026-12-09T06:05:00+05:30');
  const stories = Array.isArray(ed.stories) ? ed.stories : [];
  if (stories.length < 8) bad(where, 'needs at least 8 stories (has ' + stories.length + ')');
  if (stories.length > 20) bad(where, 'more than 20 stories: keep it brief');
  const ids = new Set();
  const titles = new Set();
  stories.forEach((s, i) => {
    const w = where + ' story ' + (i + 1) + (s && s.id ? ' (' + s.id + ')' : '');
    if (!/^[a-z0-9-]{2,40}$/.test(s.id || '')) bad(w, 'id must be 2–40 lowercase letters, digits or hyphens');
    if (ids.has(s.id)) bad(w, 'duplicate id');
    ids.add(s.id);
    if (!CATS.includes(s.cat)) bad(w, 'cat must be one of ' + CATS.join(', '));
    if (!isStr(s.title, 15)) bad(w, 'title is missing or too short');
    else if (s.title.length > 90) bad(w, 'title is longer than 90 characters');
    if (titles.has((s.title || '').toLowerCase())) bad(w, 'duplicate title');
    titles.add((s.title || '').toLowerCase());
    if (words(s.summary) < 25) bad(w, 'summary is under 25 words');
    if (words(s.summary) > 60) bad(w, 'summary is ' + words(s.summary) + ' words; the limit is 60');
    if (s.why !== undefined && !isStr(s.why, 10)) bad(w, '"why" is empty');
    if (words(s.why) > 22) bad(w, '"why" is over 22 words');
    if (words(s.exam) > 25) bad(w, '"exam" is over 25 words');
    if (!s.stat || !isStr(s.stat.n) || !isStr(s.stat.l)) bad(w, 'needs "stat": {"n": key number, "l": short label}');
    else {
      if (s.stat.n.length > 10) bad(w, 'stat.n is over 10 characters');
      if (s.stat.l.length > 36) bad(w, 'stat.l is over 36 characters');
    }
    [s.title, s.summary, s.why, s.exam].forEach((t) => { if (typeof t === 'string' && t.includes('\u2014')) bad(w, 'uses an em dash (\u2014); use a comma, colon or full stop'); });
    if (s.exam !== undefined && !isStr(s.exam, 10)) bad(w, '"exam" is empty — remove the field instead');
    const src = Array.isArray(s.sources) ? s.sources : [];
    if (!src.length) bad(w, 'needs at least one source');
    src.forEach((x, j) => {
      if (!isStr(x.name)) bad(w, 'source ' + (j + 1) + ' has no name');
      if (!/^https:\/\/[^\s"<>]+$/.test(x.url || '')) bad(w, 'source ' + (j + 1) + ' url must start with https://');
    });
  });
  const brief = Array.isArray(ed.brief) ? ed.brief : [];
  if (brief.length !== 5) bad(where, 'brief (Top 5) needs exactly 5 lines (has ' + brief.length + ')');
  brief.forEach((b, i) => {
    if (!isStr(b.text, 20)) bad(where + ' brief ' + (i + 1), 'text is missing or too short');
    else if (words(b.text) > 22) bad(where + ' brief ' + (i + 1), 'over 22 words');
    if (!ids.has(b.story)) bad(where + ' brief ' + (i + 1), 'points to story "' + b.story + '", which does not exist');
  });
  if (ed.markets) {
    const items = Array.isArray(ed.markets.items) ? ed.markets.items : [];
    items.forEach((m, i) => {
      if (!isStr(m.k)) bad(where + ' market ' + (i + 1), 'label "k" is missing');
      if (!isStr(m.c)) bad(where + ' market ' + (i + 1), 'change "c" is missing');
      if (!['up', 'down', 'flat'].includes(m.dir)) bad(where + ' market ' + (i + 1), 'dir must be up, down or flat');
    });
    if (items.length && !isStr(ed.markets.asof)) bad(where, 'markets.asof is missing (e.g. "Indian close, Tue 8 Dec")');
  }
  (Array.isArray(ed.watch) ? ed.watch : []).forEach((x, i) => {
    if (!isStr(x.when) || !isStr(x.text, 10)) bad(where + ' watch ' + (i + 1), 'needs "when" and "text"');
  });
  if (manifest && Array.isArray(manifest.editions)) {
    const m = manifest.editions.find((e) => e.date === ed.date);
    if (m && m.count !== stories.length) bad('editions.json (' + ed.date + ')', 'count is ' + m.count + ' but the edition has ' + stories.length + ' stories');
  }
});

if (problems.length) {
  console.log(problems.length + ' problem' + (problems.length === 1 ? '' : 's') + ' found:');
  problems.forEach((p) => console.log(' - ' + p));
  process.exit(1);
}
console.log('All checks passed. (' + files.length + ' edition' + (files.length === 1 ? '' : 's') + ')');
