#!/usr/bin/env node
// The tree library: JSON files in library/trees feed the Builder's and Optimiser's notable weights.
//   node library/library.js check
//   node library/library.js add <link or .json file> --name "..." --strategy "Legion,Abyss" [--use progression] [--author x] [--source x] [--force]
//   node library/library.js build            (writes the new weights into index.html and README.md)
//   node library/library.js score [--save] [--baseline]
// No packages needed. See library/README.md.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), TREES = path.join(__dirname, 'trees'), CARD = path.join(__dirname, 'scorecard.json');
const INDEX = path.join(ROOT, 'index.html'), README = path.join(ROOT, 'README.md');
const stop = msg => { console.error(msg); process.exit(1); };

/* ----- the tool itself: tree data, link readers and the search engine come straight from index.html ----- */
const html = fs.readFileSync(INDEX, 'utf8');
const slice = (from, to) => { const a = html.indexOf(from), b = html.indexOf(to, a + from.length); if (a < 0 || b < 0) stop(`index.html no longer contains “${from.slice(0, 40)}”`); return html.slice(a, b); };
const data = JSON.parse(html.match(/<script type="application\/json" id="data">(.*?)<\/script>/s)[1]);
const N = data.nodes, START = data.start;
const adj = N.map(() => []); data.links.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
const idx = new Map(N.map((n, i) => [n.id, i]));
const cleanName = s => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 60);
const {plannerLink, officialLink} = new Function('cleanName', slice('const PAP_FX', '/* ---------- screenshot import') + '; return {plannerLink, officialLink};')(cleanName);
const makeOptimiser = new Function(slice('function makeOptimiser(', '/* ---------- optimiser: panel ----------') + '; return makeOptimiser;')();
const groupName = new Map(N.filter(n => n.t === 'M').map(n => [n.g, n.name]));
const MECHANICS = [...new Set(groupName.values())].sort();
const isPrize = i => N[i].t === 'N' || N[i].t === 'K';

/* ----- the library ----- */
function load() {
  return fs.readdirSync(TREES).filter(f => f.endsWith('.json')).sort().map(file => {
    let t; try { t = JSON.parse(fs.readFileSync(path.join(TREES, file), 'utf8')); } catch (e) { stop(`${file}: not valid JSON (${e.message})`); }
    return Object.assign(t, {file, ids: new Set((t.nodes || []).map(n => n.id))});
  });
}
function problems(t) {                        // why a tree can't be used; [] if it can
  const out = [];
  if (t.format !== 'poe-atlas-layout') out.push('not a layout from this tool');
  if (t.game !== '3.30') out.push(`made for ${t.game || 'an unknown version'}, the tool has 3.30`);
  const unknown = [...t.ids].filter(id => !idx.has(id) || N[idx.get(id)].t === 'M' || idx.get(id) === START);
  if (unknown.length) out.push(`${unknown.length} nodes are not on the 3.30 tree`);
  const set = new Set([...t.ids].map(id => idx.get(id))), seen = new Set([START]), stack = [START];
  while (stack.length) for (const j of adj[stack.pop()]) if (set.has(j) && !seen.has(j)) { seen.add(j); stack.push(j); }
  if (!unknown.length && seen.size - 1 !== set.size) out.push(`${set.size - seen.size + 1} nodes are not connected to the start`);
  if (set.size < 20 || set.size > 170) out.push(`${set.size} points is not a plausible tree`);
  if (!['farming', 'progression'].includes(t.use)) out.push('“use” must be farming or progression');
  if (!Array.isArray(t.strategy) || t.strategy.some(m => !MECHANICS.includes(m))) out.push('“strategy” must list mechanic names: ' + MECHANICS.join(', '));
  else if (t.use === 'farming' && !t.strategy.length) out.push('a farming tree needs at least one strategy');
  return out;
}
const overlap = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / Math.max(a.size, b.size); };

/* ----- weights: for each notable, [% of farming trees built around something else that take it, % of all farming trees] ----- */
const round = x => { const f = Math.floor(x), d = x - f; return d > .5 || (d === .5 && f % 2) ? f + 1 : f; };
function weigh(trees) {
  const farm = trees.filter(t => t.use === 'farming'), out = [];
  N.forEach((n, i) => {
    if (!isPrize(i)) return;
    const mech = groupName.get(n.g), users = farm.filter(t => t.ids.has(n.id)); if (!users.length) return;
    const others = farm.filter(t => !mech || !t.strategy.includes(mech));
    const outside = others.length ? users.filter(t => others.includes(t)).length / others.length : 0;
    out.push([n.id, [round(outside * 100), round(100 * users.length / farm.length)]]);
  });
  return out;
}

/* ----- commands ----- */
function check(trees = load()) {
  let bad = 0;
  for (const t of trees) { const p = problems(t); if (p.length) { bad++; console.log(`${t.file}: ${p.join('; ')}`); } }
  trees.forEach((a, k) => trees.slice(k + 1).forEach(b => { if (overlap(a.ids, b.ids) > .97) console.log(`note: ${a.file} and ${b.file} are nearly the same tree`); }));
  const farm = trees.filter(t => t.use === 'farming');
  console.log(`${trees.length} trees (${farm.length} farming, ${trees.length - farm.length} progression), ${bad} with problems`);
  return !bad;
}

function add(args) {
  const opt = {}, rest = [];
  for (let i = 0; i < args.length; i++) { const a = args[i]; if (a === '--force') opt.force = true; else if (a.startsWith('--')) opt[a.slice(2)] = args[++i]; else rest.push(a); }
  const input = rest.join(' ').trim(); if (!input) stop('Give a link or a layout file.');
  let got, url = '';
  if (fs.existsSync(input)) {
    const j = JSON.parse(fs.readFileSync(input, 'utf8').replace(/^﻿/, ''));
    if (j.format !== 'poe-atlas-layout') stop('That file isn’t a layout from this tool.');
    if (j.game !== '3.30') stop(`That layout is for ${j.game || 'an unknown version'}.`);
    const list = (j.nodes || []).map(n => typeof n === 'number' ? {id: n} : n);
    got = {name: j.name, ids: list.map(n => n.id), choices: new Map(list.filter(n => n.choice !== undefined).map(n => [n.id, n.choice]))};
  } else if (/[#&]a=\d|^a=\d/.test(input)) {
    const p = new URLSearchParams(input.slice(input.indexOf('#') + 1));
    got = {name: '', ids: p.get('a').split('.').filter(Boolean).map(Number), choices: new Map((p.get('v') || '').split('.').filter(Boolean).map(s => s.split(':').map(Number)))};
  } else {
    try { got = officialLink(input) || plannerLink(input); } catch (e) { stop(String(e)); }
    if (!got) stop('Not a link this script can read. It takes this tool’s links and layout files, and pathofexile.com and PoE Atlas Planner links.');
    url = input.startsWith('http') ? input : '';
  }
  const name = cleanName(opt.name || got.name); if (!name) stop('Add --name "..."');
  if (!opt.force && /(^Built –| – (Tightened|Boosted|Upgraded|Reworked|Added|Swapped|Trimmed)$)/.test(name)) stop('This looks like a tree made by the tool itself, which would teach it its own suggestions. Use --force only if someone has changed and tested it.');
  const ids = [...new Set(got.ids)].filter(id => idx.get(id) !== START);
  const counts = {}; ids.forEach(id => { const i = idx.get(id); if (i !== undefined && isPrize(i) && groupName.has(N[i].g)) counts[groupName.get(N[i].g)] = (counts[groupName.get(N[i].g)] || 0) + 1; });
  if (opt.strategy === undefined && (opt.use || 'farming') === 'farming')
    stop('Add --strategy. Notables taken per mechanic: ' + (Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([m, c]) => `${m} ${c}`).join(', ') || 'none'));
  const nodes = ids.map(id => {
    const n = N[idx.get(id)], o = {id, name: n ? n.name : '?'};
    if (n && n.vr && got.choices.has(id) && n.vr[got.choices.get(id)]) { o.choice = got.choices.get(id); o.choiceText = n.vr[o.choice].join(', '); }
    return o;
  });
  const tree = {format: 'poe-atlas-layout', version: 1, game: '3.30', name, strategy: (opt.strategy || '').split(',').map(s => s.trim()).filter(Boolean),
    use: opt.use || 'farming', source: opt.source || '', author: opt.author || '', url, added: opt.date || new Date().toISOString().slice(0, 10), points: nodes.length, nodes};
  const t = Object.assign({}, tree, {ids: new Set(ids)}), p = problems(t); if (p.length) stop('Not added: ' + p.join('; '));
  const twin = load().find(o => overlap(o.ids, t.ids) > .95);
  if (twin && !opt.force) stop(`Not added: nearly the same tree as ${twin.file}. Use --force to add it anyway.`);
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'tree';
  let file = base + '.json'; for (let k = 2; fs.existsSync(path.join(TREES, file)); k++) file = `${base}-${k}.json`;
  save(path.join(TREES, file), tree);
  console.log(`Added library/trees/${file}: ${nodes.length} points, ${tree.use}, ${tree.strategy.join(' + ') || 'no strategy'}`);
}
function save(file, tree) {                   // readable JSON with one node per line, like the tool's own exports
  const {nodes, ids, file: _, ...rest} = tree, head = JSON.stringify(rest, null, 2).slice(0, -2);
  fs.writeFileSync(file, head + ',\n  "nodes": [' + nodes.map(n => '\n    ' + JSON.stringify(n)).join(',') + '\n  ]\n}\n');
}

function build() {
  const trees = load(); if (!check(trees)) stop('Fix the problems above first. Nothing was changed.');
  const farm = trees.filter(t => t.use === 'farming'), latest = farm.map(t => t.added).sort().pop();
  const when = new Date(latest + 'T00:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
  const swap = (text, re, to, what) => { if (!re.test(text)) stop(`Couldn’t find ${what}. Nothing was changed.`); return text.replace(re, () => to); };
  let page = swap(html, /const OPT_POP = \{.*?\};/, 'const OPT_POP = {' + weigh(trees).map(([id, v]) => `"${id}":[${v}]`).join(',') + '};', 'the weights in index.html');
  page = swap(page, /\/\/ From \d+ .*farming trees.*/, `// From ${farm.length} farming trees in library/trees, latest added ${when}. Written by library/library.js: don't edit by hand.`, 'the note above the weights');
  const readme = swap(fs.readFileSync(README, 'utf8'), /appeared in \d+ farming trees [^.]*?, early in/, `appeared in ${farm.length} farming trees in the [tree library](library) (latest added ${when}), early in`, 'the tree count in README.md');
  fs.writeFileSync(INDEX, page); fs.writeFileSync(README, readme);
  console.log(`Weights rebuilt from ${farm.length} farming trees.`);
}

/* ----- scorecard: hide one tree, give Builder three of its notables, see how many of the rest it suggests ----- */
function score(args) {
  const trees = load(); if (!check(trees)) stop('Fix the problems above first.');
  const farm = trees.filter(t => t.use === 'farming');
  const last = fs.existsSync(CARD) ? JSON.parse(fs.readFileSync(CARD, 'utf8')) : null;
  const sets = [{label: 'this library', trees: farm}];
  const changed = last && (last.trees.length !== farm.length || farm.some(t => !last.trees.includes(t.file)));
  if (changed) sets.push({label: 'last saved library', trees: farm.filter(t => last.trees.includes(t.file))});
  if (args.includes('--baseline')) sets.push({label: 'no tree data', trees: []});
  const rng = seed => () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const sums = sets.map(() => ({found: 0, right: 0, made: 0, n: 0}));
  farm.forEach(held => {
    const notables = [...held.ids].map(id => idx.get(id)).filter(isPrize).sort((a, b) => a - b);
    if (notables.length < 8) return;
    // trees by the same author, or close copies, would give the answer away
    const unseen = list => list.filter(t => t !== held && !(held.author && t.author === held.author) && overlap(t.ids, held.ids) <= .8);
    const engines = sets.map(s => makeOptimiser(N, adj, START, Object.fromEntries(weigh(unseen(s.trees)))));
    for (let sample = 0; sample < 2; sample++) {
      let h = sample + 1; for (const c of held.file) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0;
      const R = rng(h), order = notables.map(i => [R() - (held.strategy.includes(groupName.get(N[i].g)) ? 1 : 0), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      const marks = order.slice(0, 3), hidden = new Set(order.slice(3));
      const results = engines.map(OPT => {
        const s = OPT.search({must: marks, want: [], mechs: [], altar: '', ore: null, bis: false, down: false, only: false, rank: [], turn: []}, 'popular', held.ids.size, null, 600);
        if (s.error) return null;
        while (!s.step(200)) {}
        return [...s.result().set].filter(i => isPrize(i) && !marks.includes(i));
      });
      if (results.some(r => !r)) continue;
      results.forEach((r, k) => { const hit = r.filter(i => hidden.has(i)).length; sums[k].found += hit / hidden.size; sums[k].right += r.length ? hit / r.length : 0; sums[k].made += r.length; sums[k].n++; });
    }
    process.stdout.write('.');
  });
  console.log('');
  const pct = x => Math.round(x * 1000) / 10;
  const rows = sets.map((s, k) => ({label: s.label, trees: s.trees.length, found: pct(sums[k].found / sums[k].n), right: pct(sums[k].right / sums[k].n), made: Math.round(sums[k].made / sums[k].n * 10) / 10}));
  console.log(`Tested on ${sums[0].n} builds from ${sums[0].n / 2} held-out trees.`);
  console.log('found = share of the hidden notables that Builder suggested; right = share of its suggestions the player also took.');
  console.log('weights from'.padEnd(22) + 'trees   found   right   notables suggested per build');
  rows.forEach(r => console.log(r.label.padEnd(22) + String(r.trees).padStart(5) + `${r.found}%`.padStart(8) + `${r.right}%`.padStart(8) + String(r.made).padStart(8)));
  const old = rows.find(r => r.label === 'last saved library');
  if (old) console.log(rows[0].found < old.found - 2 || rows[0].right < old.right - 2
    ? 'WORSE than the last saved library. Check the new trees before publishing.' : 'Holds up against the last saved library.');
  if (args.includes('--save')) {
    fs.writeFileSync(CARD, JSON.stringify({date: new Date().toISOString().slice(0, 10), found: rows[0].found, right: rows[0].right, trees: farm.map(t => t.file)}, null, 1) + '\n');
    console.log('Saved to library/scorecard.json');
  }
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'check') process.exit(check() ? 0 : 1);
else if (cmd === 'add') add(args);
else if (cmd === 'build') build();
else if (cmd === 'score') score(args);
else stop('Commands: check, add, build, score. See library/README.md.');
