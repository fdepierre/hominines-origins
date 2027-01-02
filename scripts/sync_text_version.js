#!/usr/bin/env node
/**
 * Write app/text.html, the text version of the catalogue: a light page in plain English HTML, without JavaScript.
 *
 * Why: the cards are drawn by JavaScript. Many AI assistants and search tools read a page without running it, so in
 * index.html they find no species and no milestone. The menu, the top of index.html and the sitemap link to this page.
 *
 * Sources of the science, nothing else: app/data/species.json, app/data/events.json, and the texts that live in app/index.html
 * (REGIONAL_LANES, SAPIENS_PERIODS, COMMON_SAPIENS_CARD, REGION_CARDS, TRANSLATIONS). No sentence about the science is
 * written here. Homo sapiens is told as in the app: one common card and one card per region, all built in the same way.
 *
 * These tools often quote one sentence alone. So the sentences built here (dates, sizes, colours, levels of debate) name
 * their species, region or milestone, and a reservation never stands without the name of what it is about.
 *
 * Usage:
 *   node scripts/sync_text_version.js          # write app/text.html
 *   node scripts/sync_text_version.js --check  # exit 0 if up to date, 1 if not (never writes)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const INDEX_HTML = path.join(ROOT, 'app', 'index.html');
const TEXT_HTML = path.join(ROOT, 'app', 'text.html');
const SITE = 'https://ho.lookingforanswers.eu/';
const APP_CONSTS = ['REGIONAL_LANES', 'SAPIENS_PERIODS', 'COMMON_SAPIENS_CARD', 'REGION_CARDS', 'TRANSLATIONS'];

function readItems(name) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'app', 'data', name), 'utf8')).itemListElement;
}

/** The literal of `const NAME = …;`, which ends at the first line that closes it at the margin. */
function readConst(html, name) {
  const found = [...html.matchAll(new RegExp(`^const ${name} = ([\\s\\S]*?^[\\]}]);`, 'gm'))];
  if (found.length !== 1) throw new Error(`const ${name} missing or not unique in app/index.html`);
  // Colours named in REGIONAL_LANES: not written in the text
  return vm.runInNewContext(`(${found[0][1]})`, { REGION_SKIN_DARK: null, REGION_SKIN_MEDIUM: null });
}

function build(html) {
  const app = Object.fromEntries(APP_CONSTS.map((name) => [name, readConst(html, name)]));
  const ui = app.TRANSLATIONS.en.translation ? app.TRANSLATIONS.en.translation.ui : app.TRANSLATIONS.en.ui;
  const T = (key) => {
    if (!ui[key]) throw new Error(`TRANSLATIONS.en has no "${key}"`);
    return ui[key];
  };
  const en = (v) => (v && typeof v === 'object' ? v.en : v) || '';
  const E = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const p = (text) => (text ? `<p>${E(text)}</p>` : '');
  const h = (level, text) => `<h${level}>${E(text)}</h${level}>`;
  const ul = (items) => (items.length ? `<ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>` : '');
  const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // Same wording as plainYears(), movementDateText() and certaintyDebateLevelLabel() in the app
  const years = (t) => {
    const y = Math.abs(t);
    return y >= 1e6
      ? T(y < 1.95e6 ? 'plainMillionYearsOne' : 'plainMillionYears').replace('{n}', (Math.round(y / 1e5) / 10).toLocaleString('en-GB'))
      : T('plainYears').replace('{n}', y.toLocaleString('en-GB'));
  };
  const between = (a, b) => {
    const unit = (t) => years(t).replace(/^[\d.,]+/, '');
    const from = unit(a) === unit(b) ? years(a).slice(0, -unit(a).length) : years(a).replace(/ years$/, '');
    return `between about ${from} and ${years(b)} ago`;
  };
  const moveDate = (m) => {
    const all = [...new Set([m['hominin:dateFrom'], m['hominin:dateTo']].map(Math.abs))];
    const million = Math.min(...all) >= 1e6;
    return T(million ? 'movementMillionYears' : 'movementYears')
      .replace('{n}', all.map((y) => (million ? y / 1e6 : y).toLocaleString('en-GB')).join('–'));
  };
  const LEVELS = {
    STRONG_CONSENSUS: 'certaintyLegendStrong', MODERATE_CONSENSUS: 'certaintyLegendModerate',
    ACTIVE_DEBATE: 'certaintyLegendDebate', SPECULATIVE_HYPOTHESIS: 'certaintyLegendSpeculative',
  };
  const sure = (level, evidence, about) => {
    const of = about ? ` (${about})` : '';
    if (level === 'UNASSESSED') return `${T('cardNotAssessed')}${of}.`;
    if (!LEVELS[level]) throw new Error(`Unknown debate level ${level}`);
    const type = evidence === 'UNASSESSED' ? T('uncertaintyEvid_UNASSESSED') : T('certaintyEvidShort_' + evidence) + '.';
    return `${T('evidenceDebate')}${of}: ${T(LEVELS[level])}. ${T('evidenceType')}: ${type}`;
  };
  const articles = (list, about) => (list.length ? p(T('evidenceSources') + (about ? ` (${about})` : '') + ':') + ul(list.map((src) => {
    const m = /\b10\.\d{4,9}\/\S+/.exec(src);
    if (!m) return E(src);
    return `${E(src.replace(m[0], '').trim())} <a href="https://doi.org/${E(m[0])}" translate="no">${E(m[0])}</a>`;
  })) : '');
  const site = (x) => E(en(x.name) + (en(x.note) ? ' — ' + en(x.note) : ''));
  const movement = (who) => (m) => h(5, en(m.label)) + p(`Movement of ${who}, ${en(m.label)}: ${moveDate(m)}. ${en(m.note)}`) +
    p(sure(m['hominin:debateLevel'], m['hominin:evidenceType'], `${who}, ${en(m.label)}`)) + articles(m['hominin:sources'] || []);
  const facts = (list) => ul(list.map((f) => p(`${en(f)} (${sure(f.level, f.evidence)})`) + articles(f.sources)));

  const species = readItems('species.json');
  const events = readItems('events.json');
  const isSapiens = (s) => s['@id'].startsWith('sapiens-');

  /** Without its sign, and only when it says more than the type of evidence. */
  const certLabel = (s) => {
    const label = en(s['hominin:pigmentationCertLabel']).replace(/^[^\p{L}]+/u, '');
    return label.toLowerCase() === T('certaintyEvidShort_' + s['hominin:pigmentationEvidenceType']) ? '' : label;
  };
  const speciesText = (s) => {
    const get = (key) => s['hominin:' + key];
    const refs = get('references') || [];
    const name = s['taxon:scientificName'];
    const assumed = get('pigmentationEvidenceType') === 'EVOLUTIONARY_INFERENCE' ? ' ' + T('plainAssumed') : '';
    const note = (label, text) => (text ? p(`${label} of ${name}: ${text}`) : '');
    const topics = { pigmentation: 'Skin, eyes and hair', taxonomy: 'Name and classification', behavior: 'Way of life' };
    const body = {
      pigmentation: note('Colours', certLabel(s)) + ul([
        ['certaintySkin', 'skinDesc'], ['certaintyEyes', 'eyesDesc'], ['certaintyHair', 'hairDesc'],
      ].map(([label, key]) => E(`${T(label)} of ${name}${assumed}: ${en(get(key))}`))),
      taxonomy: note('Classification', en(get('taxonomyUncertaintyNote'))) +
        p(`${T('certaintySites')} of ${name}:`) + ul((get('fossilSites') || []).map(site)),
      behavior: note('Way of life', en(get('behaviorUncertaintyNote'))) +
        p(`Tools and behaviour of ${name}:`) + ul((get('tools') || []).map((x) => E(en(x)))),
    };
    const genetic = get('pigmentationEvidenceType') === 'INDIRECT_DATA' && get('pigmentationCertainty') === 'genetic';
    const sizes = [
      ['heightM', 'heightM'], ['heightF', 'heightF'], [get('weightF') === undefined ? 'weightBoth' : 'weightM', 'weightM'],
      ['weightF', 'weightF'], ['brainVol', 'brain'],
    ].filter(([, key]) => get(key) !== undefined);
    return `<article id="${s['@id']}"><h3><span translate="no">${E(s['taxon:scientificName'])}</span>: ${E(en(s.name))}</h3>` +
      p(`${name} lived ${between(get('periodStart'), get('periodEnd'))}.`) +
      p(en(get('plainText'))) + p(`What is still unsettled about ${name}: ${en(get('plainOpen'))}`) +
      ul(sizes.map(([label, key]) => E(`${T(label)} of ${name}: ${en(get(key))}`))) +
      Object.keys(topics).map((t) => h(4, `${topics[t]} of ${name}`) +
        p(sure(get(t + 'DebateLevel'), t === 'pigmentation' && genetic ? 'GENETIC' : get(t + 'EvidenceType'), `${name}, ${topics[t].toLowerCase()}`)) + body[t] +
        articles(refs.filter((r) => r['hominin:supports'] === t).map((r) => r.name))).join('') +
      h(4, `Documented movements of ${name}`) + ((get('migrations') || []).map(movement(name)).join('') || p(`${name}: ${T('movementsNone')}`)) +
      (en(get('debate')) ? h(4, T('debateSection')) + p(`${T('debateSection')} about ${name}: ${en(get('debate'))}`) : '') +
      articles(refs.filter((r) => !topics[r['hominin:supports']]).map((r) => r.name)) + '</article>';
  };

  const periodFrom = (period) => T('periodFrom').replace('{a}', years(period.start)) + '.';
  const commonText = () => `<article id="homo-sapiens"><h3>${E(T('commonCardSub'))}</h3>` + app.SAPIENS_PERIODS.map((period) => {
    const card = app.COMMON_SAPIENS_CARD[period.id];
    return h(4, en(period.name)) + p(`“${en(period.name)}”: this period of Homo sapiens b${periodFrom(period).slice(1)}`) + p(en(period.story)) +
      p(`${T('skinLabel')} of Homo sapiens in the period “${en(period.name)}”: ${en(card.skin)}`) + facts(card.facts);
  }).join('') + p(T('periodOverlap')) + '</article>';

  /** As regionLifeText() in the app: the scenes of the region, then what its card adds or says instead. */
  const lifeText = (id, period) => {
    const own = app.REGION_CARDS[id].life[period.id];
    if (own && !own.more) return en(own);
    return period.scenes.filter((x) => x.region === id).map(en).concat(own ? [en(own.more)] : []).join(' ');
  };
  const lanes = app.REGIONAL_LANES.slice().sort((a, b) => en(a.laneLabel).localeCompare(en(b.laneLabel), 'en'));
  const regionText = (lane) => {
    const card = app.REGION_CARDS[lane.id];
    return `<article id="${lane.id}"><h3>${E(en(lane.laneLabel))}</h3>` + p(en(card.places)) +
      h(4, T('cardFirst')) + p(en(card.first)) +
      h(4, T('cardLife')) + ul(app.SAPIENS_PERIODS.map((period) => E(`${en(lane.laneLabel)}, “${en(period.name)}”: ${lifeText(lane.id, period)}`))) +
      h(4, T('cardFacts')) + facts(card.facts) + h(4, `${T('cardMissing')} about ${en(lane.laneLabel)}`) + p(en(card.missing)) + '</article>';
  };
  const sapiensMoves = species.filter(isSapiens).flatMap((s) => s['hominin:migrations'] || [])
    .sort((a, b) => a['hominin:dateFrom'] - b['hominin:dateFrom']);

  const regionNames = Object.fromEntries(app.REGIONAL_LANES.map((lane) => [lane.id, en(lane.laneLabel)]));
  const eventText = (ev) => {
    const get = (key) => ev['hominin:' + key];
    const category = get('category');
    const level = get('debateLevel');
    const title = en(get('plainTitle'));
    return `<article id="milestone-${ev['@id']}">${h(3, title)}` +
      p(`“${title}”: ${T('plainAbout').replace('{t}', years(get('dateYearsBP'))).replace(/^A/, 'a')}, ` +
        [ev.location.name, regionNames[get('region')], T('cat' + capital(category))].filter(Boolean).join('. ') + '.') +
      p(en(get('plainText'))) + p(`Debate on “${title}”: ${T('plainAgree_' + level)} ${en(get('plainOpen'))}`) +
      p(`${en(ev.name)}. ${en(ev.description)}`) +
      (en(get('uncertaintyNote')) ? p(`Reservation about “${title}”: ${en(get('uncertaintyNote'))}`) : '') +
      p(sure(level, get('evidenceType'), title)) + articles(get('dateReference').split(/;\s*/)) + '</article>';
  };

  const others = species.filter((s) => !isSapiens(s)).sort((a, b) => a['hominin:periodStart'] - b['hominin:periodStart']);
  const links = (list) => ul(list.map(([id, name]) => `<a href="#${id}">${E(name)}</a>`));
  const part = (id, title, toc, inner) => `<section id="${id}">\n<h2>${E(title)}</h2>\n${toc}\n${inner.join('\n')}\n</section>`;
  const description = 'The hominin species, the story of Homo sapiens region by region, and the milestones of human evolution, as plain text, with their doubts and their published articles.';
  return `<!DOCTYPE html>
<!-- Written by scripts/sync_text_version.js. Do not edit by hand. -->
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hominines Origins: text version</title>
<meta name="description" content="${E(description)}">
<link rel="canonical" href="${SITE}text.html">
<style>
:root { color-scheme: light dark; --bg: #ffffff; --text: #0a1720; --line: #71879a; --link: #005f7d; }
@media (prefers-color-scheme: dark) { :root { --bg: #04090d; --text: #ffffff; --line: #a9c3d0; --link: #7fd4f0; } }
body { max-width: 44rem; margin: 0 auto; padding: 1.5rem 1rem 4rem; background: var(--bg); color: var(--text); font: 1.0625rem/1.55 system-ui, sans-serif; overflow-wrap: anywhere; }
a { color: var(--link); }
h1, h2, h3, h4, h5 { line-height: 1.3; }
h2 { margin-top: 3rem; padding-top: 1rem; border-top: 3px solid var(--line); }
h3 { margin-top: 2.5rem; padding-top: 1rem; border-top: 1px solid var(--line); font-size: 1.25rem; }
h4, h5 { margin-bottom: 0.25rem; font-size: 1.0625rem; }
p, ul { margin: 0.5rem 0; }
</style>
</head>
<body>
<main>
<h1><span translate="no">Hominines Origins</span>: text version</h1>
<p>${E(description)}</p>
<p><a href="./">Open the interactive map and timeline</a></p>
<p>${E(T('criticsIntro'))}. ${E(T('aboutAppBody'))}</p>
${links([['species', 'The other hominin species'], ['sapiens', 'We, Homo sapiens, region by region'], ['milestones', 'The milestones, from the oldest to the most recent']])}
${[
    part('species', 'The other hominin species', links(others.map((s) => [s['@id'], s['taxon:scientificName']])), others.map(speciesText)),
    part('sapiens', 'We, Homo sapiens, region by region',
      links(lanes.map((lane) => [lane.id, en(lane.laneLabel)]).concat([['movements', 'Documented movements']])),
      [commonText()].concat(lanes.map(regionText),
        `<article id="movements">${h(3, 'Documented movements of Homo sapiens')}${sapiensMoves.map(movement('Homo sapiens')).join('')}</article>`)),
    part('milestones', 'The milestones, from the oldest to the most recent', '',
      events.slice().sort((a, b) => a['hominin:dateYearsBP'] - b['hominin:dateYearsBP']).map(eventText)),
  ].join('\n')}
</main>
</body>
</html>
`;
}

function main() {
  const next = build(fs.readFileSync(INDEX_HTML, 'utf8'));
  const current = fs.existsSync(TEXT_HTML) ? fs.readFileSync(TEXT_HTML, 'utf8').replace(/\r\n/g, '\n') : '';
  if (next === current) {
    console.log('OK — app/text.html matches the catalogue.');
  } else if (process.argv.includes('--check')) {
    console.error('DIVERGE: app/text.html is out of date.\nRun `node scripts/sync_text_version.js` to rewrite it.');
    process.exitCode = 1;
  } else {
    fs.writeFileSync(TEXT_HTML, next);
    console.log('OK — app/text.html rewritten.');
  }
}

main();
