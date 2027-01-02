/**
 * UNIT TESTS — hominines app
 * Tests purely in-browser JS logic, without visual rendering.
 * Fast to run (~5 sec). No snapshots needed.
 *
 * Run: node tests/unit.test.js
 */

'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { launch, loadApp, setTime, assert, assertSoft, getStats, resetStats,
        BOLD, CYAN, GREEN, RED, RESET } = require('./utils/harness');

const SPECIES_JSON_PATH = path.resolve(__dirname, '..', 'app', 'data', 'species.json');
const EVENTS_JSON_PATH = path.resolve(__dirname, '..', 'app', 'data', 'events.json');

const SPECIES_CERTAINTY_KEYS = [
  'hominin:taxonomyDebateLevel',
  'hominin:taxonomyEvidenceType',
  'hominin:behaviorDebateLevel',
  'hominin:behaviorEvidenceType',
  'hominin:pigmentationDebateLevel',
  'hominin:pigmentationEvidenceType',
];
const EVENT_CERTAINTY_KEYS = ['hominin:debateLevel', 'hominin:evidenceType'];

async function runUnitTests() {
  const { browser, page } = await launch();
  await loadApp(page);
  const errors = [];

  // ─── helper to wrap each test block ────────────────────────────────────────
  async function test(name, fn) {
    process.stdout.write(`\n  ${CYAN}${name}${RESET}\n`);
    try {
      await fn();
    } catch (e) {
      errors.push({ name, error: e.message });
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // 1. DATA INTEGRITY — SPECIES_DATA
  // ═══════════════════════════════════════════════════════════════════════════
  console.log(`\n${BOLD}◆ DATA INTEGRITY${RESET}`);

  await test('SPECIES_DATA loads every species declared in species.json', async () => {
    const expected = JSON.parse(fs.readFileSync(SPECIES_JSON_PATH, 'utf8')).itemListElement.length;
    const count = await page.evaluate(() => SPECIES_DATA?.length);
    assert(expected > 0, `species.json is not empty (got ${expected} items)`);
    assert(count === expected, `SPECIES_DATA.length === ${expected} from species.json (got ${count})`);
  });

  // The app loads these from a CDN, so package.json is only how Dependabot sees
  // them. This keeps the two in step: a bump on one side alone fails here.
  await test('CDN library versions and MapLibre SRI hashes match package.json', async () => {
    const root = path.resolve(__dirname, '..');
    const html = fs.readFileSync(path.join(root, 'app', 'index.html'), 'utf8');
    const declared = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).devDependencies;
    for (const lib of ['maplibre-gl', 'prismjs']) {
      const used = [...new Set([...html.matchAll(new RegExp(`/${lib}@([^/]+)/`, 'g'))].map((m) => m[1]))];
      assert(used.length === 1 && used[0] === declared[lib],
        `${lib}: app/index.html loads ${used.join(', ') || 'none'}, package.json declares ${declared[lib]}`);
    }
    const cdn = await page.evaluate(() => MAPLIBRE_CDN);
    for (const [file, integrity] of [['maplibre-gl.mjs', cdn.jsIntegrity], ['maplibre-gl-worker.mjs', cdn.workerIntegrity], ['maplibre-gl.css', cdn.cssIntegrity]]) {
      const bytes = fs.readFileSync(path.join(root, 'node_modules', 'maplibre-gl', 'dist', file));
      const expected = `sha384-${crypto.createHash('sha384').update(bytes).digest('base64')}`;
      assert(integrity === expected, `${file}: SRI hash in app/index.html matches the npm package (${expected})`);
    }
  });

  await test('Text version: up to date, readable without JavaScript, and linked', async () => {
    const root = path.resolve(__dirname, '..');
    const check = spawnSync(process.execPath, [path.join(root, 'scripts', 'sync_text_version.js'), '--check'], { encoding: 'utf8' });
    assert(check.status === 0, `scripts/sync_text_version.js --check passes (${(check.stderr || check.stdout).trim()})`);

    const read = (file) => fs.readFileSync(path.join(root, 'app', file), 'utf8');
    const text = read('text.html');
    const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const items = (file) => JSON.parse(fs.readFileSync(file, 'utf8')).itemListElement;
    const expected = items(EVENTS_JSON_PATH)
      .concat(items(SPECIES_JSON_PATH).filter((s) => !s['@id'].startsWith('sapiens-')));
    const missing = expected.filter((x) => !text.includes(escape(x['hominin:plainText'].en)) || !text.includes(escape(x['hominin:plainOpen'].en)));
    assert(missing.length === 0, `Every milestone and species is in text.html (missing: ${missing.map((x) => x['@id']).join(', ') || 'none'})`);
    const regions = await page.evaluate(() => REGIONAL_LANES.map((r) => r.id));
    const untold = regions.filter((id) => !text.includes(`<article id="${id}">`));
    assert(untold.length === 0, `Every region is in text.html (missing: ${untold.join(', ') || 'none'})`);
    const unnamed = items(SPECIES_JSON_PATH).filter((s) => !s['@id'].startsWith('sapiens-')).map((s) => s['taxon:scientificName'])
      .filter((name) => !text.includes(`<p>${name} lived between about `) || !text.includes(`<p>What is still unsettled about ${name}: `));
    assert(unnamed.length === 0, `Dates and reservations name their species (missing: ${unnamed.join(', ') || 'none'})`);
    const ids = [...text.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert(new Set(ids).size === ids.length, 'Every id of text.html is unique');

    const html = read('index.html');
    assert(/<noscript>.*href="text\.html"/.test(html) && /id="text-version-link"[^>]*href="text\.html"/.test(html),
      'The served index.html links to text.html, at its top and in the menu');
    assert(read('sitemap.xml').includes('/text.html</loc>'), 'The sitemap lists text.html');
  });

  await test('Stable data-testid hooks exist for automation', async () => {
    const testids = ['map', 'burger-menu-button', 'side-panel', 'timeline', 'play-toggle',
      'burger-translate-hint', 'catalogue-lang-select', 'timeline-needle-row'];
    const missing = await page.evaluate((ids) =>
      ids.filter((t) => !document.querySelector(`[data-testid="${t}"]`)), testids);
    assert(missing.length === 0, `data-testid hooks present (missing: ${missing.join(', ') || 'none'})`);
  });

  await test('Every species has required fields', async () => {
    const issues = await page.evaluate(() => {
      const required = ['id','name','common','start','end','color','regions','sites','pigmentation','biometrics','tools','migrations'];
      return SPECIES_DATA.flatMap(sp =>
        required.filter(k => sp[k] === undefined || sp[k] === null)
          .map(k => `${sp.id} missing: ${k}`)
      );
    });
    assert(issues.length === 0, `All species have required fields (issues: ${issues.join(', ') || 'none'})`);
  });

  await test('Species panel keeps scientific names stable and common names translatable', async () => {
    async function panelState(lang) {
      return page.evaluate(async (lng) => {
        if (typeof setCatalogueLang === 'function') setCatalogueLang(lng);
        const species = SPECIES_DATA.find(sp => sp.id === 'erectus') || SPECIES_DATA[0];
        renderPanel(species);
        const scientific = document.querySelector('.species-name');
        const common = document.querySelector('.species-name-common');
        const panel = document.getElementById('panel-content');
        const root = document.querySelector('#panel-content .animate-in');
        return {
          panelTranslate: panel ? panel.getAttribute('translate') : '',
          panelLang: panel ? panel.getAttribute('lang') : '',
          rootTranslate: root ? root.getAttribute('translate') : '',
          rootLang: root ? root.getAttribute('lang') : '',
          scientificTranslate: scientific ? scientific.getAttribute('translate') : '',
          commonTranslate: common ? common.getAttribute('translate') : '',
          commonLang: common ? common.getAttribute('lang') : '',
          commonText: common ? common.textContent.trim() : '',
        };
      }, lang);
    }

    const enState = await panelState('en');
    assert(enState.panelTranslate === 'yes', 'Species panel content is browser-translatable');
    assert(enState.panelLang === 'en', `English-first panel exposes source language (got "${enState.panelLang}")`);
    assert(enState.rootTranslate === 'yes', 'Rendered species block is browser-translatable');
    assert(enState.rootLang === 'en', `English-first block exposes source language (got "${enState.rootLang}")`);
    assert(enState.scientificTranslate === 'no', 'Scientific taxon name is protected from browser translation');
    assert(enState.commonTranslate === 'yes', 'Common/descriptive species name is browser-translatable');
    assert(enState.commonLang === 'en', `English common name exposes source language (got "${enState.commonLang}")`);
    assert(/human who stands upright/i.test(enState.commonText), `English common name rendered as source (got "${enState.commonText}")`);

    const frState = await panelState('fr');
    assert(frState.panelLang === 'fr', `French catalogue exposes lang=fr (got "${frState.panelLang}")`);
    assert(frState.panelTranslate === 'no', 'Bundled French catalogue is protected from re-translation');
    assert(frState.rootLang === 'fr', `French block exposes lang=fr (got "${frState.rootLang}")`);
    assert(frState.rootTranslate === 'no', 'French narrative is not re-translated');
    assert(frState.commonLang === 'fr', `French common name exposes lang=fr (got "${frState.commonLang}")`);
    assert(frState.scientificTranslate === 'no', 'Scientific taxon name stays protected in French catalogue');
    assert(/humain debout/i.test(frState.commonText), `French common name still rendered (got "${frState.commonText}")`);
    await page.evaluate(() => { if (typeof setCatalogueLang === 'function') setCatalogueLang('en'); });
  });

  await test('French browser auto-selects the French catalogue', async () => {
    const { browser: bFr, page: pFr } = await launch({ locale: 'fr-FR' });
    try {
      await loadApp(pFr);
      const state = await pFr.evaluate(() => {
        const species = SPECIES_DATA.find(sp => sp.id === 'sahelanthropus') || SPECIES_DATA[0];
        renderPanel(species);
        const common = document.querySelector('.species-name-common');
        const sel = document.getElementById('catalogue-lang-select');
        return {
          htmlLang: document.documentElement.lang,
          catalogueLang: typeof currentDataLang === 'function' ? currentDataLang() : '',
          selectorValue: sel ? sel.value : '',
          common: species.common,
          commonText: common ? common.textContent.trim() : '',
          panelLang: document.getElementById('panel-content') ? document.getElementById('panel-content').getAttribute('lang') : '',
        };
      });
      assert(state.htmlLang === 'fr', `French browser sets html lang=fr (got "${state.htmlLang}")`);
      assert(state.catalogueLang === 'fr', `Catalogue auto-selects fr (got "${state.catalogueLang}")`);
      assert(state.selectorValue === 'fr', `Catalogue selector is Français (got "${state.selectorValue}")`);
      assert(state.panelLang === 'fr', `Panel lang=fr (got "${state.panelLang}")`);
      assert(/plus ancien préhumain/i.test(state.common), `Catalogue defaults to French (got "${state.common}")`);
      assert(/plus ancien préhumain/i.test(state.commonText), `Panel renders French common name (got "${state.commonText}")`);
      await pFr.evaluate(() => {
        const species = SPECIES_DATA.find(sp => sp.id === 'habilis') || SPECIES_DATA[0];
        renderPanel(species);
        if (window.__mapLibreMap) {
          window.__mapLibreMap.jumpTo({ zoom: 1.6, center: [20, 20] });
          if (typeof updateMapLibreLabels === 'function') updateMapLibreLabels();
        }
      });
      await pFr.waitForTimeout(300);
      const chrome = await pFr.evaluate(() => {
        const africa = document.querySelector('.continent-label-marker[data-continent-code="africa"]');
        return {
          simple: (document.getElementById('timeline-view-mode-simple') || {}).textContent || '',
          detailed: (document.getElementById('timeline-view-mode-detailed') || {}).textContent || '',
          subtitle: (document.getElementById('tl-app-desc') || {}).textContent || '',
          events: (document.querySelector('#events-band .timeline-band-label') || {}).textContent || '',
          period: (document.querySelector('.period-label') || {}).textContent || '',
          height: (document.querySelector('.figure-bio-table th') || {}).textContent || '',
          pig: (document.querySelector('.pig-label') || {}).textContent || '',
          tools: (document.querySelector('.section-title') || {}).textContent || '',
          play: (document.querySelector('[data-testid="play-label-paused"]') || {}).textContent || '',
          africa: africa ? africa.textContent.trim() : '',
          i18n: (typeof i18next !== 'undefined' && i18next.isInitialized) ? i18next.language : '',
        };
      });
      assert(chrome.i18n === 'fr', `i18n language is fr (got "${chrome.i18n}")`);
      assert(/découverte/i.test(chrome.simple), `Discovery view is French (got "${chrome.simple}")`);
      assert(/hominines/i.test(chrome.detailed), `Hominins view is French (got "${chrome.detailed}")`);
      assert(/migrations humaines/i.test(chrome.subtitle), `Header subtitle is French (got "${chrome.subtitle}")`);
      assert(/repères/i.test(chrome.events), `Milestones band is French (got "${chrome.events}")`);
      assert(/\sà\s/i.test(chrome.period), `Period separator is « à » (got "${chrome.period}")`);
      assert(/taille/i.test(chrome.height), `Height label is French (got "${chrome.height}")`);
      assert(/peau/i.test(chrome.pig), `Pigmentation label is French (got "${chrome.pig}")`);
      assert(/techniques|comportements/i.test(chrome.tools), `Tools heading is French (got "${chrome.tools}")`);
      assert(/lecture/i.test(chrome.play), `Play label is French (got "${chrome.play}")`);
      assert(/afrique/i.test(chrome.africa), `Continent label is French (got "${chrome.africa}")`);
    } finally {
      await bFr.close();
    }
  });

  await test('Every species start < end (chronological order)', async () => {
    const bad = await page.evaluate(() =>
      SPECIES_DATA.filter(sp => sp.start >= sp.end).map(sp => sp.id)
    );
    assert(bad.length === 0, `All species have start < end (bad: ${bad.join(', ') || 'none'})`);
  });

  await test('Every species color is a valid hex string', async () => {
    const bad = await page.evaluate(() =>
      SPECIES_DATA.filter(sp => !/^#[0-9a-fA-F]{3,8}$/.test(sp.color)).map(sp => sp.id)
    );
    assert(bad.length === 0, `All species colors are valid hex (bad: ${bad.join(', ') || 'none'})`);
  });

  await test('Every species has at least one fossil site', async () => {
    const bad = await page.evaluate(() =>
      SPECIES_DATA.filter(sp => !sp.sites || sp.sites.length === 0).map(sp => sp.id)
    );
    assertSoft(bad.length === 0, `All species have at least one site (missing: ${bad.join(', ') || 'none'})`);
  });

  await test('Every species has hominin certainty fields (from species.json / adaptSpecies)', async () => {
    const keys = [
      'hominin:taxonomyDebateLevel',
      'hominin:taxonomyEvidenceType',
      'hominin:behaviorDebateLevel',
      'hominin:behaviorEvidenceType',
      'hominin:pigmentationDebateLevel',
      'hominin:pigmentationEvidenceType',
    ];
    const debateLevels = new Set(['STRONG_CONSENSUS', 'MODERATE_CONSENSUS', 'ACTIVE_DEBATE', 'SPECULATIVE_HYPOTHESIS']);
    const evidenceTypes = new Set(['DIRECT_DATA', 'INDIRECT_DATA', 'EVOLUTIONARY_INFERENCE', 'MEDIA_NARRATIVE']);
    const issues = await page.evaluate(({ keys: k, debateLevels: dl, evidenceTypes: et }) => {
      const bad = [];
      const dset = new Set(dl);
      const eset = new Set(et);
      (SPECIES_DATA || []).forEach((sp) => {
        k.forEach((key) => {
          if (sp[key] === undefined || sp[key] === null) bad.push(`${sp.id} missing ${key}`);
        });
        if (!dset.has(sp['hominin:taxonomyDebateLevel'])) bad.push(`${sp.id} bad taxonomyDebateLevel`);
        if (!dset.has(sp['hominin:behaviorDebateLevel'])) bad.push(`${sp.id} bad behaviorDebateLevel`);
        if (!dset.has(sp['hominin:pigmentationDebateLevel'])) bad.push(`${sp.id} bad pigmentationDebateLevel`);
        if (!eset.has(sp['hominin:taxonomyEvidenceType'])) bad.push(`${sp.id} bad taxonomyEvidenceType`);
        if (!eset.has(sp['hominin:behaviorEvidenceType'])) bad.push(`${sp.id} bad behaviorEvidenceType`);
        if (!eset.has(sp['hominin:pigmentationEvidenceType'])) bad.push(`${sp.id} bad pigmentationEvidenceType`);
      });
      return bad;
    }, { keys, debateLevels: [...debateLevels], evidenceTypes: [...evidenceTypes] });
    assert(issues.length === 0, `Hominin certainty fields valid (issues: ${issues.join('; ') || 'none'})`);
  });

  await test('Every species has hominin:references with a DOI', async () => {
    const issues = await page.evaluate(() => {
      const doi = /10\.\d{4,9}\/\S+/;
      return (window._RAW_SPECIES_JSON?.itemListElement || []).flatMap((s) => {
        const refs = s['hominin:references'];
        if (!Array.isArray(refs) || refs.length === 0) return [`${s['@id']} missing hominin:references`];
        const hasDoi = refs.some((r) => r && doi.test(String(r.identifier || r.name || '')));
        return hasDoi ? [] : [`${s['@id']} references have no DOI`];
      });
    });
    assert(issues.length === 0, `Species references present (issues: ${issues.join('; ') || 'none'})`);
  });

  await test('Migration paths: from/to are valid [lat,lng] pairs', async () => {
    const bad = await page.evaluate(() => {
      const issues = [];
      SPECIES_DATA.forEach(sp => {
        (sp.migrations || []).forEach((m, i) => {
          const ok = Array.isArray(m.from) && Array.isArray(m.to)
            && m.from.length === 2 && m.to.length === 2
            && m.from.every(n => typeof n === 'number')
            && m.to.every(n => typeof n === 'number');
          if (!ok) issues.push(`${sp.id}[${i}]`);
        });
      });
      return issues;
    });
    assert(bad.length === 0, `All migration paths are valid [lat,lng] pairs (bad: ${bad.join(', ') || 'none'})`);
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. DATA INTEGRITY — EVENTS_DATA
  // ═══════════════════════════════════════════════════════════════════════════
  console.log(`\n${BOLD}◆ EVENTS DATA${RESET}`);

  await test('EVENTS_DATA loads every milestone declared in events.json', async () => {
    const expected = JSON.parse(fs.readFileSync(EVENTS_JSON_PATH, 'utf8')).itemListElement.length;
    const count = await page.evaluate(() => EVENTS_DATA?.length);
    assert(expected > 0, `events.json is not empty (got ${expected} items)`);
    assert(count === expected, `EVENTS_DATA.length === ${expected} from events.json (got ${count})`);
  });

  await test('Embedded fallback matches JSON species/event IDs and certainty fields', async () => {
    const speciesFile = JSON.parse(fs.readFileSync(SPECIES_JSON_PATH, 'utf8'));
    const eventsFile = JSON.parse(fs.readFileSync(EVENTS_JSON_PATH, 'utf8'));
    const expectedSpeciesIds = speciesFile.itemListElement.map((s) => s['@id']).sort();
    const expectedEventIds = eventsFile.itemListElement.map((e) => e['@id']).sort();
    assert(expectedSpeciesIds.length > 0, `species.json has items (got ${expectedSpeciesIds.length})`);
    assert(expectedEventIds.length > 0, `events.json has items (got ${expectedEventIds.length})`);

    const expectedSpeciesCert = {};
    speciesFile.itemListElement.forEach((s) => {
      const row = {};
      SPECIES_CERTAINTY_KEYS.forEach((k) => {
        if (s[k] !== undefined && s[k] !== null) row[k] = s[k];
      });
      expectedSpeciesCert[s['@id']] = row;
    });
    const expectedEventCert = {};
    eventsFile.itemListElement.forEach((e) => {
      const row = {};
      EVENT_CERTAINTY_KEYS.forEach((k) => {
        if (e[k] !== undefined && e[k] !== null) row[k] = e[k];
      });
      expectedEventCert[e['@id']] = row;
    });

    const { browser: embBrowser, page: embPage } = await launch();
    try {
      await embPage.route('**/data/species.json**', (route) => route.abort('failed'));
      await embPage.route('**/data/events.json**', (route) => route.abort('failed'));
      await loadApp(embPage);

      const runtime = await embPage.evaluate(({ speciesKeys, eventKeys }) => {
        const speciesIds = (SPECIES_DATA || []).map((s) => s.id).sort();
        const eventIds = (EVENTS_DATA || []).map((e) => e.id).sort();
        const rawSpecies = window._RAW_SPECIES_JSON;
        const rawEvents = window._RAW_EVENTS_JSON;
        const speciesCert = {};
        (rawSpecies.itemListElement || []).forEach((s) => {
          const row = {};
          speciesKeys.forEach((k) => {
            if (s[k] !== undefined && s[k] !== null) row[k] = s[k];
          });
          speciesCert[s['@id']] = row;
        });
        const eventCert = {};
        (rawEvents.itemListElement || []).forEach((e) => {
          const row = {};
          eventKeys.forEach((k) => {
            if (e[k] !== undefined && e[k] !== null) row[k] = e[k];
          });
          eventCert[e['@id']] = row;
        });
        // Reference equality: loadData assigns the embedded consts on fetch failure.
        const usedEmbedded = rawSpecies === _EMBEDDED_SPECIES && rawEvents === _EMBEDDED_EVENTS;
        return { speciesIds, eventIds, speciesCert, eventCert, usedEmbedded };
      }, { speciesKeys: SPECIES_CERTAINTY_KEYS, eventKeys: EVENT_CERTAINTY_KEYS });

      assert(runtime.usedEmbedded, 'loadData used embedded fallback after fetch abort');
      assert(
        JSON.stringify(runtime.speciesIds) === JSON.stringify(expectedSpeciesIds),
        `Embedded species IDs match JSON (got ${runtime.speciesIds.length}, expected ${expectedSpeciesIds.length})`
      );
      assert(
        JSON.stringify(runtime.eventIds) === JSON.stringify(expectedEventIds),
        `Embedded event IDs match JSON (got ${runtime.eventIds.length}, expected ${expectedEventIds.length})`
      );
      assert(
        JSON.stringify(runtime.speciesCert) === JSON.stringify(expectedSpeciesCert),
        'Embedded species certainty fields match species.json where present'
      );
      assert(
        JSON.stringify(runtime.eventCert) === JSON.stringify(expectedEventCert),
        'Embedded event certainty fields match events.json'
      );
    } finally {
      await embBrowser.close();
    }
  });

  await test('Every event has hominin certainty fields on JSON and runtime', async () => {
    const debateLevels = new Set(['STRONG_CONSENSUS', 'MODERATE_CONSENSUS', 'ACTIVE_DEBATE', 'SPECULATIVE_HYPOTHESIS', 'UNASSESSED']);
    const evidenceTypes = new Set(['DIRECT_DATA', 'INDIRECT_DATA', 'EVOLUTIONARY_INFERENCE', 'MEDIA_NARRATIVE', 'UNASSESSED']);
    const file = JSON.parse(fs.readFileSync(EVENTS_JSON_PATH, 'utf8'));
    const fileIssues = [];
    file.itemListElement.forEach((e) => {
      EVENT_CERTAINTY_KEYS.forEach((k) => {
        if (e[k] === undefined || e[k] === null) fileIssues.push(`${e['@id']} missing ${k}`);
      });
      if (!debateLevels.has(e['hominin:debateLevel'])) fileIssues.push(`${e['@id']} bad debateLevel`);
      if (!evidenceTypes.has(e['hominin:evidenceType'])) fileIssues.push(`${e['@id']} bad evidenceType`);
    });
    assert(fileIssues.length === 0, `events.json certainty valid (issues: ${fileIssues.join('; ') || 'none'})`);

    const runtimeIssues = await page.evaluate(({ debateLevels: dl, evidenceTypes: et }) => {
      const bad = [];
      const dset = new Set(dl);
      const eset = new Set(et);
      (EVENTS_DATA || []).forEach((ev) => {
        if (!dset.has(ev['hominin:debateLevel'])) bad.push(`${ev.id} missing/bad debateLevel`);
        if (!eset.has(ev['hominin:evidenceType'])) bad.push(`${ev.id} missing/bad evidenceType`);
      });
      return bad;
    }, { debateLevels: [...debateLevels], evidenceTypes: [...evidenceTypes] });
    assert(runtimeIssues.length === 0, `EVENTS_DATA certainty copied (issues: ${runtimeIssues.join('; ') || 'none'})`);
  });

  await test('Every event has id, time, label, icon, lat, lng', async () => {
    const issues = await page.evaluate(() => {
      const required = ['id','time','label','icon','lat','lng'];
      return (EVENTS_DATA || []).flatMap(ev =>
        required.filter(k => ev[k] === undefined).map(k => `${ev.id} missing: ${k}`)
      );
    });
    assert(issues.length === 0, `All events have required fields (issues: ${issues.join(', ') || 'none'})`);
  });

  await test('Event times are negative (before present)', async () => {
    const bad = await page.evaluate(() =>
      (EVENTS_DATA || []).filter(ev => ev.time >= 0).map(ev => ev.id)
    );
    assert(bad.length === 0, `All event times are negative (bad: ${bad.join(', ') || 'none'})`);
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. TIMELINE MATHS
  // ═══════════════════════════════════════════════════════════════════════════
  console.log(`\n${BOLD}◆ TIMELINE MATHS${RESET}`);

  await test('linearToTime(0) ≈ TIMELINE_MIN', async () => {
    const result = await page.evaluate(() => {
      const v = linearToTime(0);
      return Math.abs(v - TIMELINE_MIN) < 1000;
    });
    assert(result, 'linearToTime(0) ≈ TIMELINE_MIN');
  });

  await test('linearToTime(1) ≈ TIMELINE_MAX', async () => {
    const result = await page.evaluate(() => {
      const v = linearToTime(1);
      return Math.abs(v - TIMELINE_MAX) < 1000;
    });
    assert(result, 'linearToTime(1) ≈ TIMELINE_MAX');
  });

  await test('timeToLinear(linearToTime(0.5)) ≈ 0.5 (round-trip)', async () => {
    const result = await page.evaluate(() => {
      const mid = linearToTime(0.5);
      const back = timeToLinear(mid);
      return Math.abs(back - 0.5) < 0.001;
    });
    assert(result, 'Round-trip linearToTime <-> timeToLinear is stable');
  });

  await test('timeToLinear(-7500000) ≈ 0 (timeline left bound)', async () => {
    const d = await page.evaluate(() => {
      const v = timeToLinear(-7500000);
      return Math.abs(v);
    });
    assert(d < 0.001, `timeToLinear(-7500000) ≈ 0 (got |v| = ${d})`);
  });

  await test('timeToLinear(-7200000) > 0 (Sahelanthropus window)', async () => {
    const v = await page.evaluate(() => timeToLinear(-7200000));
    assert(v > 0, `timeToLinear(-7200000) > 0 (got ${v})`);
  });

  await test('formatTime(-4100000) contains "4,1 Ma" or "4.1 Ma"', async () => {
    const formatted = await page.evaluate(() => formatTime(-4100000));
    assert(/4[,.]1\s*Ma/i.test(formatted), `formatTime(-4100000) = "${formatted}" contains "4,1 Ma"`);
  });

  await test('formatTime(-45000) contains "45 000" or "45000"', async () => {
    const formatted = await page.evaluate(() => formatTime(-45000));
    assert(/45[\s,]?000/.test(formatted), `formatTime(-45000) = "${formatted}" contains "45 000"`);
  });

  await test('A milestone card always says something under the two evidence headings', async () => {
    const bad = await page.evaluate(() => {
      const empty = [];
      for (const ev of EVENTS_DATA) {
        const box = document.createElement('div');
        box.innerHTML = eventEvidenceHtml(ev);
        box.querySelectorAll('h4').forEach(h => {
          if (!(h.nextElementSibling && h.nextElementSibling.textContent.trim())) empty.push(ev.id + ': ' + h.textContent);
        });
      }
      return empty;
    });
    assert(bad.length === 0, `No heading without text (got ${bad.length}: ${bad.slice(0, 3).join(', ')})`);
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. getBearing — ARROW DIRECTION
  // ═══════════════════════════════════════════════════════════════════════════
  console.log(`\n${BOLD}◆ MIGRATION ARROW BEARING${RESET}`);

  await test('getBearing: Africa → Asia is roughly East (45°–135°)', async () => {
    const bearing = await page.evaluate(() =>
      getBearing([5.0, 36.0], [41.33, 44.1])
    );
    // Africa (lng 36) to Caucasus (lng 44) — should be NE, roughly 20–80°
    assert(typeof bearing === 'number' && bearing >= 0 && bearing < 360,
      `getBearing returns a valid angle (got ${bearing}°)`);
    assertSoft(bearing > 10 && bearing < 120,
      `Africa→Caucasus bearing is North-East (got ${bearing}°, expected 10–120°)`);
  });

  await test('getBearing: Europe → Iberia is roughly SW (180°–280°)', async () => {
    const bearing = await page.evaluate(() =>
      getBearing([50.0, 14.0], [40.0, -3.7])
    );
    assertSoft(bearing > 180 && bearing < 290,
      `Europe→Iberia bearing is South-West (got ${bearing}°, expected 180–290°)`);
  });

  await test('getBearing: Siberia → Americas is roughly East (60°–120°)', async () => {
    const bearing = await page.evaluate(() =>
      getBearing([57.3, 69.0], [55.0, -120.0])
    );
    // Crosses the antimeridian: the raw longitude delta is -189°, so without
    // wrapping this reads as West (269°) and the arrow points across Europe.
    assert(bearing > 50 && bearing < 130,
      `Siberia→Americas bearing is East (got ${bearing}°, expected 50–130°)`);
  });

  await test('getBearing: Americas → Siberia is roughly West (antimeridian, reverse)', async () => {
    const bearing = await page.evaluate(() =>
      getBearing([55.0, -120.0], [57.3, 69.0])
    );
    // Guards against over-correcting the wrap: the return trip must stay West.
    assert(bearing > 230 && bearing < 310,
      `Americas→Siberia bearing is West (got ${bearing}°, expected 230–310°)`);
  });

  await test('getBearing: longitude wrapping does not disturb short hops', async () => {
    const bearings = await page.evaluate(() => ({
      east: getBearing([0, 10], [0, 20]),
      west: getBearing([0, 20], [0, 10]),
      atMeridian: getBearing([0, -5], [0, 5]),
    }));
    assert(Math.abs(bearings.east - 90) < 0.01,
      `Due-east hop is 90° (got ${bearings.east}°)`);
    assert(Math.abs(bearings.west - 270) < 0.01,
      `Due-west hop is 270° (got ${bearings.west}°)`);
    assert(Math.abs(bearings.atMeridian - 90) < 0.01,
      `Crossing the prime meridian eastward is 90° (got ${bearings.atMeridian}°)`);
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // 5. TIMELINE LANES (dynamic row order, no LANE_ASSIGNMENTS table)
  // ═══════════════════════════════════════════════════════════════════════════
  console.log(`\n${BOLD}◆ TIMELINE LANES${RESET}`);

  await test('Rendered species lane count matches buildTimelineLaneModels()', async () => {
    const { nLanes, nExpected } = await page.evaluate(() => ({
      nLanes: document.querySelectorAll('#timeline-lanes .species-lane').length,
      nExpected: typeof buildTimelineLaneModels === 'function' ? buildTimelineLaneModels().length : 0,
    }));
    assert(nLanes === nExpected, `Lane count ${nLanes} === buildTimelineLaneModels().length ${nExpected}`);
  });

  await test('Hominins view gives one lane per species, with a single one for Homo sapiens', async () => {
    await page.evaluate(() => {
      if (typeof setTimelineViewMode === 'function') setTimelineViewMode('detailed');
    });
    const { nLanes, nOthers, sapiens } = await page.evaluate(() => ({
      nLanes: document.querySelectorAll('#timeline-lanes .species-lane').length,
      nOthers: SPECIES_DATA.filter((s) => !/^sapiens-/.test(s.id)).length,
      sapiens: [...document.querySelectorAll('#timeline-lanes .species-lane')].map((l) => l.id).filter((id) => /sapiens/.test(id)),
    }));
    assert(sapiens.join() === 'lane-grp-sapiens', `One Homo sapiens lane (got ${sapiens.join(', ')})`);
    assert(nLanes === nOthers + 1, `Hominins view: lane count ${nLanes} === ${nOthers} other species + 1`);
  });

  await test('Simple mode exposes merged erectus and Asian-clade group lanes', async () => {
    await page.evaluate(() => {
      if (typeof setTimelineViewMode === 'function') setTimelineViewMode('simple');
    });
    const ok = await page.evaluate(() => ({
      erectus: !!document.getElementById('lane-grp-erectus-sl'),
      asian: !!document.getElementById('lane-grp-asian-clade'),
    }));
    assert(ok.erectus, 'Expected #lane-grp-erectus-sl in simple timeline mode');
    assert(ok.asian, 'Expected #lane-grp-asian-clade in simple timeline mode');
  });

  await test('Simple mode groups early hominins and keeps each member and its debate reachable', async () => {
    const r = await page.evaluate(() => {
      setTimelineViewMode('simple');
      const ids = ['sahelanthropus', 'ardipithecus', 'afarensis', 'stw573', 'australopithecus-ledi-geraru'];
      const members = ids.map((id) => speciesRecordByCatalogueId(id));
      const model = buildTimelineLaneModels().find((m) => m.id === 'grp-early-hominins');
      document.getElementById('lane-grp-early-hominins').click();
      const opened = ids.filter((id) => {
        document.querySelector('.panel-group-member[data-species-id="' + id + '"]').click();
        const debate = document.querySelector('#panel-content .debate-item');
        return selectedSpecies.id === id && debate && debate.textContent.trim().length > 0;
      });
      return {
        opened, n: ids.length,
        span: model.start === Math.min(...members.map((m) => m.start)) && model.end === Math.max(...members.map((m) => m.end)),
        habilis: !!document.getElementById('lane-habilis'),
        captions: members.every((m) => figureMapCaption(m).label === m.name),
      };
    });
    assert(r.opened.length === r.n, `Every member opens with its debate (${r.opened.join(', ')})`);
    assert(r.span, 'The bar spans exactly the catalogue dates of its members');
    assert(r.habilis, 'H. habilis keeps its own lane');
    assert(r.captions, 'Map captions keep each species name');
  });

  await test('2026 catalogue taxa have timeline lane elements', async () => {
    await page.evaluate(() => {
      if (typeof setTimelineViewMode === 'function') setTimelineViewMode('detailed');
    });
    const missing = await page.evaluate(() => {
      const ids = ['sahelanthropus', 'ardipithecus', 'georgicus', 'antecessor', 'stw573', 'australopithecus-ledi-geraru', 'longi'];
      return ids.filter((id) => !document.getElementById('lane-' + id));
    });
    assert(missing.length === 0, `Expected lane-* for 2026 additions (missing: ${missing.join(', ') || 'none'})`);
  });

  await test('Certainty sections show the JSON debate level of each domain (ACTIVE_DEBATE must remain visible)', async () => {
    const LEVELS = {
      STRONG_CONSENSUS: ['certainty-swatch--strong', 'Strong consensus'],
      MODERATE_CONSENSUS: ['certainty-swatch--moderate', 'Moderate consensus'],
      ACTIVE_DEBATE: ['certainty-swatch--active-debate', 'Active debate'],
      SPECULATIVE_HYPOTHESIS: ['certainty-swatch--speculative', 'Speculative hypothesis'],
    };
    const st = await page.evaluate((levels) => {
      const bad = [];
      SPECIES_DATA.forEach((sp) => {
        renderPanel(sp);
        const topics = [...document.querySelectorAll('#panel-content .evidence-topic')];
        const order = topics.map((t) => t.dataset.topic).join(',');
        if (order !== 'pigmentation,taxonomy,behavior') { bad.push(sp.id + ' sections: ' + order); return; }
        topics.forEach((t) => {
          const level = sp['hominin:' + t.dataset.topic + 'DebateLevel'];
          const [cls, label] = levels[level] || [];
          const row = t.querySelector('.evidence-level');
          if (!cls || !row.querySelector('.' + cls) || row.textContent.trim() !== label) {
            bad.push(sp.id + ' ' + t.dataset.topic + ' JSON ' + level + ', shown "' + row.textContent.trim() + '"');
          }
        });
      });
      return { bad, n: SPECIES_DATA.length, legend: document.querySelector('.evidence-legend').textContent };
    }, LEVELS);
    assert(st.n > 0 && st.bad.length === 0, `Sections match JSON (issues: ${st.bad.join('; ') || 'none'})`);
    assert(/active debate/i.test(st.legend) && /speculative/i.test(st.legend),
      `Colour key names active debate and speculative separately (got "${st.legend}")`);
    assert(!/active debate or fragile/i.test(st.legend), 'Colour key does not merge debate and speculative');
  });

  await test('Certainty sections explain each domain with catalogue facts, not only generic agreement', async () => {
    const st = await page.evaluate(() => {
      const sp = SPECIES_DATA.find((s) => s.id === 'sapiens-upper-paleo');
      renderPanel(sp);
      const text = (topic) => document.querySelector('.evidence-topic[data-topic="' + topic + '"]').textContent;
      return { pig: text('pigmentation'), tax: text('taxonomy'), beh: text('behavior'), skin: sp.pigmentation.skin.desc };
    });
    assert(/skin colour/i.test(st.pig), `Pigmentation domain is defined (got "${st.pig.slice(0, 180)}")`);
    assert(/how this group is named/i.test(st.tax), 'Taxonomy domain is defined');
    assert(/tools, burials/i.test(st.beh), 'Behaviour domain is defined');
    assert(st.skin && st.pig.includes(st.skin), `Pigmentation cites skin colour from the catalogue (got "${st.pig.slice(0, 240)}")`);
    assert(/ust/i.test(st.pig), `Pigmentation cites a genome site (got "${st.pig.slice(0, 280)}")`);
    assert(/direct dna/i.test(st.pig), `Pigmentation cites the DNA evidence label (got "${st.pig.slice(0, 280)}")`);
    assert(/Perretti/.test(st.pig), 'Pigmentation cites its article');
    assert(/aurignacian|gravettian|cave art/i.test(st.beh), `Behaviour cites material traces (got "${st.beh.slice(0, 240)}")`);
  });

  await test('Certainty sections are readable by scrolling, without hover or click', async () => {
    const st = await page.evaluate(async () => {
      const panel = document.getElementById('side-panel');
      renderPanel(SPECIES_DATA.find((s) => s.id === 'sapiens-upper-paleo'));
      await Promise.all(document.querySelector('#panel-content .animate-in').getAnimations().map((a) => a.finished));
      const box = panel.getBoundingClientRect();
      const hidden = [...document.querySelectorAll('#species-evidence .evidence-legend, #species-evidence .evidence-topic')].filter((el) => {
        el.scrollIntoView({ block: 'start' });
        const r = el.getBoundingClientRect();
        return !el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || r.height < 20 ||
          r.top >= box.bottom || r.bottom <= box.top || r.left < box.left - 1 || r.right > box.right + 1;
      }).map((el) => el.dataset.topic || 'legend');
      panel.scrollTop = 0;
      return { hidden, n: document.querySelectorAll('#species-evidence .evidence-topic').length };
    });
    assert(st.n === 3, `Three sections in the panel (got ${st.n})`);
    assert(st.hidden.length === 0, `Every section can be scrolled into view (hidden: ${st.hidden.join(', ') || 'none'})`);
  });

  await test('Certainty colours are far apart in hue (moderate vs active debate)', async () => {
    const st = await page.evaluate(() => {
      function hue(hex) {
        const h = String(hex || '').replace('#', '').trim();
        if (h.length < 6) return null;
        const r = parseInt(h.slice(0, 2), 16) / 255;
        const g = parseInt(h.slice(2, 4), 16) / 255;
        const b = parseInt(h.slice(4, 6), 16) / 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        if (max === min) return 0;
        const d = max - min;
        let deg = 0;
        if (max === r) deg = ((g - b) / d + (g < b ? 6 : 0)) * 60;
        else if (max === g) deg = ((b - r) / d + 2) * 60;
        else deg = ((r - g) / d + 4) * 60;
        return deg;
      }
      function hueDist(a, b) {
        const ha = hue(a);
        const hb = hue(b);
        if (ha == null || hb == null) return 0;
        const d = Math.abs(ha - hb);
        return Math.min(d, 360 - d);
      }
      const css = getComputedStyle(document.documentElement);
      const colors = {
        strong: css.getPropertyValue('--certainty-strong-consensus').trim(),
        moderate: css.getPropertyValue('--certainty-moderate-consensus').trim(),
        debate: css.getPropertyValue('--certainty-active-debate').trim(),
        speculative: css.getPropertyValue('--certainty-speculative').trim(),
      };
      const keys = Object.keys(colors);
      const pairs = [];
      for (let i = 0; i < keys.length; i++) {
        for (let j = i + 1; j < keys.length; j++) {
          pairs.push({
            a: keys[i],
            b: keys[j],
            dist: hueDist(colors[keys[i]], colors[keys[j]]),
          });
        }
      }
      return { colors, pairs };
    });
    const moderateDebate = st.pairs.find((p) => p.a === 'moderate' && p.b === 'debate');
    assert(moderateDebate && moderateDebate.dist >= 80,
      `moderate vs active-debate hue gap ≥ 80° (got ${moderateDebate ? moderateDebate.dist.toFixed(1) : 'missing'}°, colors ${st.colors.moderate} / ${st.colors.debate})`);
    const tooClose = st.pairs.filter((p) => p.dist < 50);
    assert(tooClose.length === 0,
      `every certainty pair ≥ 50° apart (close: ${tooClose.map((p) => p.a + '/' + p.b + ' ' + p.dist.toFixed(1) + '°').join(', ') || 'none'})`);
  });

  await test('Hot-case event certainty HTML carries the JSON debateLevel label', async () => {
    const ids = ['little-foot', 'naledi-burial', 'yunxian-longi', 'thomas-quarry'];
    const issues = await page.evaluate((eventIds) => {
      const bad = [];
      eventIds.forEach((id) => {
        const ev = EVENTS_DATA.find((e) => e.id === id);
        if (!ev) { bad.push(id + ' missing from EVENTS_DATA'); return; }
        const html = eventCertaintyHtml(ev);
        if (!html) { bad.push(id + ' eventCertaintyHtml is empty'); return; }
        const dl = ev['hominin:debateLevel'];
        const expected = (typeof i18next !== 'undefined' && i18next.isInitialized)
          ? i18next.t('ui.uncertaintyDebate_' + dl, { defaultValue: dl })
          : dl;
        if (!html.includes(expected) && html.indexOf(dl) === -1) {
          bad.push(id + ' JSON ' + dl + ' not in certainty HTML');
        }
      });
      return bad;
    }, ids);
    assert(issues.length === 0, `Event certainty visible (issues: ${issues.join('; ') || 'none'})`);
  });

  await test('Controversy red-list: hot cases must not flatten debates (en and fr JSON)', async () => {
    const speciesDoc = JSON.parse(fs.readFileSync(SPECIES_JSON_PATH, 'utf8'));
    const eventsDoc = JSON.parse(fs.readFileSync(EVENTS_JSON_PATH, 'utf8'));
    function stringsOfLang(node, lang) {
      const out = [];
      function walk(v, key) {
        if (v == null) return;
        if (typeof v === 'string') { out.push({ key, text: v }); return; }
        if (Array.isArray(v)) { v.forEach((x, i) => walk(x, key + '[' + i + ']')); return; }
        if (typeof v === 'object') {
          if (typeof v.en === 'string' || typeof v.fr === 'string') {
            if (v[lang]) out.push({ key, text: v[lang] });
            Object.keys(v).forEach((k) => {
              if (k !== 'en' && k !== 'fr') walk(v[k], key + '.' + k);
            });
            return;
          }
          Object.keys(v).forEach((k) => walk(v[k], key + '.' + k));
        }
      }
      walk(node, node['@id'] || '');
      return out;
    }
    function findItem(list, id) {
      return list.itemListElement.find((it) => it['@id'] === id);
    }
    const bad = [];
    ['longi', 'stw573', 'antecessor', 'naledi'].forEach((id) => {
      if (!findItem(speciesDoc, id)) bad.push(id + ' missing from species.json');
    });
    ['yunxian-longi', 'little-foot', 'thomas-quarry', 'naledi-burial'].forEach((id) => {
      if (!findItem(eventsDoc, id)) bad.push(id + ' missing from events.json');
    });
    if (bad.length) {
      assert(false, `Red-list missing items: ${bad.join('; ')}`);
      return;
    }
    function forbid(id, lang, strings, re, label) {
      strings.forEach(({ key, text }) => {
        if (re.test(text)) bad.push(`${id} ${lang} ${key} contains ${label}`);
      });
    }
    function forbidBareBurial(id, lang, strings) {
      const phrase = lang === 'fr'
        ? /enterrait(?:ent)? (?:leurs|ses) morts|enterraient (?:leurs|ses) morts|ont enterré (?:leurs|ses) morts/i
        : /\bbur(?:y|ied) their dead\b/i;
      const marker = lang === 'fr'
        ? /revendiqu|contest|débat|pas de consensus|non établ|proposent|prétend/i
        : /claim|contest|debat|no consensus|not established|propos|remain contested/i;
      strings.forEach(({ key, text }) => {
        if (phrase.test(text) && !marker.test(text)) {
          bad.push(`${id} ${lang} ${key} states burial in the indicative without a debate marker`);
        }
      });
    }

    ['en', 'fr'].forEach((lang) => {
      const longi = stringsOfLang(findItem(speciesDoc, 'longi'), lang);
      const yunxian = stringsOfLang(findItem(eventsDoc, 'yunxian-longi'), lang);
      const juluEn = /newly discovered species/i;
      const juluFr = /nouvelle espèce découverte/i;
      forbid('longi', lang, longi, lang === 'fr' ? juluFr : juluEn, 'juluensis-as-discovery');
      forbid('yunxian-longi', lang, yunxian, lang === 'fr' ? juluFr : juluEn, 'juluensis-as-discovery');

      const stw = stringsOfLang(findItem(speciesDoc, 'stw573'), lang);
      const littleFoot = stringsOfLang(findItem(eventsDoc, 'little-foot'), lang);
      const thirdEn = /third established species/i;
      const thirdFr = /troisième espèce établie/i;
      forbid('stw573', lang, stw, lang === 'fr' ? thirdFr : thirdEn, 'Little Foot as established species');
      forbid('little-foot', lang, littleFoot, lang === 'fr' ? thirdFr : thirdEn, 'Little Foot as established species');

      const ante = stringsOfLang(findItem(speciesDoc, 'antecessor'), lang);
      const tq = stringsOfLang(findItem(eventsDoc, 'thomas-quarry'), lang);
      const ancEn = /proves the common ancestor/i;
      const ancFr = /prouve l['’]ancêtre commun/i;
      forbid('antecessor', lang, ante, lang === 'fr' ? ancFr : ancEn, 'Thomas Quarry proves ancestor');
      forbid('thomas-quarry', lang, tq, lang === 'fr' ? ancFr : ancEn, 'Thomas Quarry proves ancestor');

      const naledi = stringsOfLang(findItem(speciesDoc, 'naledi'), lang);
      const burial = stringsOfLang(findItem(eventsDoc, 'naledi-burial'), lang);
      forbidBareBurial('naledi', lang, naledi);
      forbidBareBurial('naledi-burial', lang, burial);
    });
    assert(bad.length === 0, `Red-list clean (issues: ${bad.join('; ') || 'none'})`);
  });

  await test('Hot-case provenance fields survive adaptSpecies / adaptEvent and show in the UI', async () => {
    const issues = await page.evaluate(() => {
      const bad = [];
      // Review dates change with each data update: check presence and format, not a given day.
      const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d || '') && !isNaN(Date.parse(d));
      const speciesIds = ['stw573', 'longi', 'naledi', 'antecessor'];
      speciesIds.forEach((id) => {
        const sp = SPECIES_DATA.find((s) => s.id === id);
        if (!sp) { bad.push(id + ' missing'); return; }
        if (!isDate(sp['hominin:lastReviewed'])) {
          bad.push(id + ' lastReviewed=' + sp['hominin:lastReviewed']);
        }
      });
      const stw = SPECIES_DATA.find((s) => s.id === 'stw573');
      if (stw && !stw['hominin:taxonomyUncertaintyNote']) bad.push('stw573 missing taxonomyUncertaintyNote');
      const longi = SPECIES_DATA.find((s) => s.id === 'longi');
      if (longi && !longi['hominin:taxonomyUncertaintyNote']) bad.push('longi missing taxonomyUncertaintyNote');
      const naledi = SPECIES_DATA.find((s) => s.id === 'naledi');
      if (naledi && !naledi['hominin:behaviorUncertaintyNote']) bad.push('naledi missing behaviorUncertaintyNote');
      const ante = SPECIES_DATA.find((s) => s.id === 'antecessor');
      if (ante && !ante['hominin:taxonomyUncertaintyNote']) bad.push('antecessor missing taxonomyUncertaintyNote');

      if (stw) {
        renderPanel(stw);
        const notes = document.querySelector('.uncertainty-notes');
        const text = notes ? notes.textContent : '';
        if (!text) bad.push('stw573 panel missing uncertainty-notes');
        if (!text.includes('Last reviewed ' + stw['hominin:lastReviewed'])) bad.push('stw573 panel missing lastReviewed');
        if (stw.debate && text === stw.debate) bad.push('uncertainty notes replaced debate');
      }

      const eventIds = ['little-foot', 'yunxian-longi', 'thomas-quarry', 'naledi-burial'];
      eventIds.forEach((id) => {
        const ev = EVENTS_DATA.find((e) => e.id === id);
        if (!ev) { bad.push(id + ' event missing'); return; }
        if (!isDate(ev['hominin:lastReviewed'])) {
          bad.push(id + ' event lastReviewed=' + ev['hominin:lastReviewed']);
        }
        if (!ev['hominin:uncertaintyNote']) bad.push(id + ' missing uncertaintyNote');
        const html = eventCertaintyHtml(ev);
        if (!html || html.indexOf(ev['hominin:uncertaintyNote']) === -1) {
          bad.push(id + ' uncertaintyNote not in eventCertaintyHtml');
        }
      });
      return bad;
    });
    assert(issues.length === 0, `Provenance visible (issues: ${issues.join('; ') || 'none'})`);
  });

  await test('Artifact tooltip stays clear of the square events peek', async () => {
    const st = await page.evaluate(() => {
      const peek = document.getElementById('events-peek');
      const tip = document.getElementById('band-tooltip');
      const host = document.getElementById('events-peek-items');
      const ev = EVENTS_DATA.find((e) => e.id === 'art-sulawesi-old') || EVENTS_DATA[0];
      if (!peek || !tip || !host || !ev) return { missing: true };
      const prevPeek = {
        className: peek.className,
        left: peek.style.left,
        top: peek.style.top,
        width: peek.style.width,
        height: peek.style.height,
      };
      const prevHost = host.innerHTML;
      peek.classList.add('is-open');
      peek.style.left = '420px';
      peek.style.top = '620px';
      peek.style.width = '300px';
      peek.style.height = '80px';
      host.innerHTML = '<button type="button" class="events-peek-item" data-event-id="' + ev.id +
        '" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:28px;height:28px"></button>';
      const item = host.querySelector('.events-peek-item');
      tip.classList.remove('band-tooltip--skin', 'band-tooltip--species');
      tip.innerHTML = eventTooltipHtml(ev);
      tip.style.display = 'block';
      positionBandTipNearIcon(item);
      const pr = peek.getBoundingClientRect();
      const tr = tip.getBoundingClientRect();
      const overlap = tr.bottom > pr.top + 0.5 && tr.top < pr.bottom - 0.5 &&
        tr.left < pr.right - 0.5 && tr.right > pr.left + 0.5;
      const caretEl = tip.querySelector('.band-tooltip-caret');
      const caretShown = !!(caretEl && getComputedStyle(caretEl).display !== 'none');
      const peekClass = tip.classList.contains('band-tooltip--peek');
      const caretX = tip.style.getPropertyValue('--peek-caret-x');
      peek.className = prevPeek.className;
      peek.style.left = prevPeek.left;
      peek.style.top = prevPeek.top;
      peek.style.width = prevPeek.width;
      peek.style.height = prevPeek.height;
      host.innerHTML = prevHost;
      tip.style.display = 'none';
      tip.innerHTML = '';
      tip.classList.remove('band-tooltip--peek');
      return {
        missing: false,
        overlap: overlap,
        gap: pr.top - tr.bottom,
        tipH: tr.height,
        peekClass: peekClass,
        caretX: caretX,
        caretShown: caretShown,
      };
    });
    assert(!st.missing, 'peek, tooltip and Sulawesi art event are present');
    assert(!st.overlap, `tooltip must not cover the square loupe (gap ${st.gap}, tipH ${st.tipH})`);
    assert(st.gap >= 6 && st.gap <= 14, `tooltip sits just above the loupe for the linking caret (gap ${st.gap})`);
    assert(st.peekClass, 'tooltip has the peek caret class');
    assert(st.caretShown, 'downward caret is visible under the tooltip');
    assert(!!st.caretX, `caret is aligned to the hovered icon (--peek-caret-x ${st.caretX})`);
  });

  await test('Map pane overflow is hidden so hover popups cannot scroll the layout', async () => {
    const st = await page.evaluate(() => {
      const main = document.getElementById('main');
      const mapEl = document.getElementById('map');
      const wrap = document.querySelector('.map-container');
      const mainCs = main ? getComputedStyle(main) : null;
      const mapCs = mapEl ? getComputedStyle(mapEl) : null;
      const wrapCs = wrap ? getComputedStyle(wrap) : null;
      return {
        mainX: mainCs && mainCs.overflowX,
        mainY: mainCs && mainCs.overflowY,
        mapY: mapCs && mapCs.overflowY,
        wrapY: wrapCs && wrapCs.overflowY,
      };
    });
    assert(st.mainX === 'hidden' && st.mainY === 'hidden',
      `#main overflow is hidden on both axes (got ${st.mainX}/${st.mainY})`);
    assert(st.mapY === 'hidden', `#map overflow-y is hidden (got ${st.mapY})`);
    assert(st.wrapY === 'hidden', `.map-container overflow-y is hidden (got ${st.wrapY})`);
  });

  await test('Map event popup stays compact so neighbouring icons stay visible', async () => {
    const st = await page.evaluate(() => {
      const ev = (EVENTS_DATA || []).find((e) => e.id === 'little-foot');
      const html = typeof mapLibreEventPopupHtml === 'function' ? mapLibreEventPopupHtml(ev) : '';
      const note = ev && ev['hominin:uncertaintyNote'];
      const noteEn = note && typeof note === 'object' ? (note.en || note.fr || '') : String(note || '');
      const source = ev && (ev.source || ev['hominin:dateReference'] || '');
      return {
        hasLabel: /Little Foot|StW 573/i.test(html),
        hasNote: !!(noteEn && html.indexOf(noteEn.slice(0, 28)) !== -1),
        hasReviewed: html.indexOf('Last reviewed') !== -1,
        hasSource: !!(source && html.indexOf(String(source).slice(0, 18)) !== -1),
        hasLongDebate: html.indexOf('Multiple defended positions') !== -1,
      };
    });
    assert(st.hasLabel, 'compact popup still names Little Foot');
    assert(!st.hasNote, 'map popup omits the long uncertainty note');
    assert(!st.hasReviewed, 'map popup omits last-reviewed');
    assert(!st.hasSource, 'map popup omits the full citation');
    assert(!st.hasLongDebate, 'map popup uses the short certainty labels');
  });

  await test('Each site linked to a milestone points to a real one, in the same place', async () => {
    const r = await page.evaluate(() => {
      const linked = SPECIES_DATA.flatMap(s => s.sites).filter(s => s.milestone);
      const bad = linked.filter(s => {
        const ev = EVENTS_DATA.find(e => e.id === s.milestone);
        // Under one degree: the two catalogues do not always round a place in the same way
        return !ev || !ev.plainText || Math.abs(ev.lat - s.lat) >= 1 || Math.abs(ev.lng - s.lng) >= 1;
      }).map(s => s.name + ' → ' + s.milestone);
      return { n: linked.length, bad };
    });
    assert(r.n > 0, `Sites are linked to milestones (${r.n})`);
    assert(r.bad.length === 0, `Every link is valid (${r.bad.join(', ') || 'all'})`);
  });

  await test('Every milestone has a known category, and its colour', async () => {
    const st = await page.evaluate(() => EVENTS_DATA.filter((ev) => !CATEGORY_COLORS[ev.category] || ev.color !== CATEGORY_COLORS[ev.category] ||
      getCategoryLabel(ev.category) === ev.category).map((ev) => ev.id));
    assert(st.length === 0, `Milestones without a known category: ${st.join() || 'none'}`);
  });

  await test('Homo sapiens view: milestones stand on the row of their region', async () => {
    const st = await page.evaluate(async () => {
      const before = timelineViewMode;
      setTimelineViewMode('sapiens');
      await new Promise((r) => setTimeout(r, 100));
      await Promise.all(document.getAnimations().filter((a) => a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))); // the scale is animated
      const look = () => [...document.querySelectorAll('#events-band-track .event-marker')].map((el) => {
        const r = el.getBoundingClientRect();
        return { id: el.dataset.eventId, x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
      const items = look();
      const track = document.getElementById('events-band-track').getBoundingClientRect();
      const wrongRow = [], wrongDate = [];
      items.forEach((a) => {
        const ev = EVENTS_DATA.find((e) => e.id === a.id);
        const lane = document.getElementById('lane-' + ev.region).getBoundingClientRect();
        if (a.y - lane.bottom < 0 || a.y - lane.bottom > 20) wrongRow.push(a.id);
        if (Math.abs(track.left + timeToLinear(ev.time) * track.width - a.x) > 14) wrongDate.push(a.id); // moved only at the edges
      });
      const shown = items.map((a) => a.id).sort().join();
      const wanted = eventsInView().map((ev) => ev.id).sort().join();
      setTimelineViewMode('simple');
      const left = !!document.querySelector('#events-band > #events-band-track');
      setTimelineViewMode(before);
      return { wrongRow, wrongDate, all: shown === wanted, left };
    });
    assert(st.all, 'every milestone of the view is on a row');
    assert(!st.wrongRow.length, `each one is just under the bar of its region (${st.wrongRow.join() || 'ok'})`);
    assert(!st.wrongDate.length, `each one is at its date (${st.wrongDate.join() || 'ok'})`);
    assert(st.left, 'the other views get their band back');
  });

  await test('Homo sapiens view: regions follow the alphabetical order of the language', async () => {
    const st = await page.evaluate(async () => {
      const before = { view: timelineViewMode, lang: currentDataLang() };
      setTimelineViewMode('sapiens');
      const out = {};
      for (const lang of ['fr', 'en']) {
        setCatalogueLang(lang);
        await new Promise((r) => setTimeout(r, 100));
        await Promise.all(document.getAnimations().filter((a) => a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {})));
        const names = REGIONAL_LANES.map(groupLaneTimelineLabel);
        const rowTop = (id) => document.getElementById('lane-' + id).getBoundingClientRect().top;
        const rowBottom = (id) => document.getElementById('lane-' + id).getBoundingClientRect().bottom;
        const rows = [...REGIONAL_LANES].sort((a, b) => rowTop(a.id) - rowTop(b.id)).map(groupLaneTimelineLabel);
        const astray = [...document.querySelectorAll('#events-band-track .event-marker')].filter((el) => {
          const r = el.getBoundingClientRect();
          const gap = r.top + r.height / 2 - rowBottom(EVENTS_DATA.find((e) => e.id === el.dataset.eventId).region);
          return gap < 0 || gap > 20;
        }).length;
        out[lang] = { rows: rows.join(), wanted: names.sort((a, b) => a.localeCompare(b, lang)).join(), astray };
      }
      setCatalogueLang(before.lang);
      setTimelineViewMode(before.view);
      return out;
    });
    for (const lang of ['fr', 'en']) {
      assert(st[lang].rows === st[lang].wanted, `rows from top to bottom in ${lang} (${st[lang].rows})`);
      assert(!st[lang].astray, `milestones follow their region in ${lang} (${st[lang].astray} astray)`);
    }
  });

  await test('Homo sapiens view: the peek spreads the milestones of one region', async () => {
    await page.evaluate(() => { window._viewBefore = timelineViewMode; setTimelineViewMode('sapiens'); });
    // Wait for the states themselves, not for a fixed time: a slow machine needs longer. A state that
    // never comes is reported by the assertions below.
    const settled = (sel) => page.evaluate((s) => Promise.all([...document.querySelectorAll(s)]
      .flatMap((el) => el.getAnimations({ subtree: true })).map((a) => a.finished.catch(() => {}))).then(() => {}), sel);
    await settled('#events-band-track'); // the scale is animated
    const at = await page.evaluate(() => {
      const r = document.querySelector('.event-marker[data-event-id="anzick"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    await page.mouse.move(at.x, at.y, { steps: 3 });
    await page.waitForFunction(() => document.querySelectorAll('#events-peek.is-open .events-peek-item').length
      && document.getElementById('band-tooltip').style.display === 'block', null, { timeout: 5000 }).catch(() => {});
    await settled('#events-peek');
    const st = await page.evaluate(() => {
      const icons = [...document.querySelectorAll('#events-peek.is-open .events-peek-item')];
      const xs = icons.map((el) => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; });
      return {
        regions: [...new Set(icons.map((el) => EVENTS_DATA.find((ev) => ev.id === el.dataset.eventId).region))].join(),
        gap: Math.min(...xs.slice(1).map((x, i) => x - xs[i])),
        count: icons.length,
        aboveRow: document.getElementById('events-peek').getBoundingClientRect().bottom,
        card: document.getElementById('band-tooltip').style.display,
      };
    });
    await page.mouse.move(5, 5);
    await page.waitForFunction(() => !document.querySelector('#events-peek.is-open'), null, { timeout: 5000 }).catch(() => {});
    const closed = await page.evaluate(() => {
      setTimelineViewMode(window._viewBefore);
      return !document.querySelector('#events-peek.is-open');
    });
    assert(st.count > 2 && st.regions === 'reg-americas', `only the row under the pointer (${st.count}, ${st.regions})`);
    assert(st.gap >= 40, `its drawings no longer overlap (${st.gap})`);
    assert(st.aboveRow <= at.y, 'the peek stands above the row');
    assert(st.card === 'block' && closed, 'the card shows, and the peek closes when the pointer leaves');
  });

  await test('Milestones filter: one kind at a time, in the three views', async () => {
    const st = await page.evaluate(async () => {
      const before = timelineViewMode;
      const btn = document.getElementById('category-filter');
      const menu = document.getElementById('category-menu');
      const item = (cat) => menu.querySelector(`[data-category="${cat}"]`);
      const ids = () => [...document.querySelectorAll('#events-band-track .event-marker')].map((el) => el.dataset.eventId).sort().join();
      const wanted = (cat) => eventsInView().filter((ev) => !cat || ev.category === cat).map((ev) => ev.id).sort().join();
      const bad = [];
      for (const mode of ['simple', 'detailed', 'sapiens']) {
        setTimelineViewMode(mode);
        for (const cat of [...Object.keys(CATEGORY_COLORS), '']) {
          btn.click();
          item(cat).click();
          if (ids() !== wanted(cat) || (mode !== 'simple' && !ids())) bad.push(mode + ':' + cat);
        }
      }
      btn.click();
      const opened = [menu.hidden, btn.getAttribute('aria-expanded'), document.activeElement.dataset.category].join();
      document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      const closed = [menu.hidden, btn.getAttribute('aria-expanded'), document.activeElement === btn].join();
      pickCategory('building');
      const on = [btn.classList.contains('is-on'), btn.textContent === getCategoryLabel('building')].join();
      focusEventOnMap(EVENTS_DATA.find((ev) => ev.category === 'art').id);
      const freed = _pickedCategory;
      setTimelineViewMode(before);
      return { bad, opened, closed, on, freed };
    });
    assert(!st.bad.length, `the timeline shows only the chosen kind (${st.bad.join() || 'ok'})`);
    assert(st.opened === 'false,true,', `the keyboard opens the menu on the current choice (${st.opened})`);
    assert(st.closed === 'true,false,true', `Escape closes it and gives the focus back (${st.closed})`);
    assert(st.on === 'true,true', `the button shows the active filter (${st.on})`);
    assert(st.freed === null, 'opening a milestone of another kind removes the filter');
  });

  await test('On a phone, the folded timeline shows no milestone in the Homo sapiens view', async () => {
    const { browser: phone, page: p } = await launch({ width: 390, height: 844 });
    try {
      await loadApp(p);
      const shown = await p.evaluate(() => {
        const count = () => [...document.querySelectorAll('#events-band-track .event-marker')].filter((el) => el.getClientRects().length).length;
        setMobileSheet('medium');
        setTimelineViewMode('sapiens');
        const open = count();
        setMobileSheet('folded');
        return { open, folded: count() };
      });
      assert(shown.open > 0 && shown.folded === 0, `milestones only when the sheet is open (${shown.open}, ${shown.folded})`);
    } finally {
      await phone.close();
    }
  });

  await test('Guided demo is wired to real Homo sapiens catalogue data', async () => {
    const st = await page.evaluate(() => {
      const sapiens = (SPECIES_DATA || []).filter((s) => /^sapiens-/i.test(String(s.id)));
      const ooa = sapiens
        .filter((s) => s.migrations && s.migrations.length)
        .sort((a, b) => a.start - b.start)[0];
      const t0 = sapiens.length ? Math.min.apply(null, sapiens.map((s) => s.start)) : null;
      const t1 = sapiens.length ? Math.max.apply(null, sapiens.map((s) => s.end)) : null;
      const other = /naledi|neanderthal|n[ée]andertal|floresiensis|erectus|denisov|heidelberg|rudolfensis|habilis|georgicus|longi|juluensis|australopith|paranthrop|sahelanthrop|orrorin|ardipith/i;
      const artifacts = (EVENTS_DATA || []).filter((ev) => {
        if (ev.time < t0 || ev.time > t1) return false;
        if (ev.category === 'phylo' || ev.category === 'migration') return false;
        const blob = String(ev.label || '') + ' ' + String(ev.desc || '');
        if (other.test(blob) && !/sapiens/i.test(blob)) return false;
        return true;
      }).sort((a, b) => a.time - b.time);
      return {
        hasController: !!(window.demoController && typeof window.demoController.start === 'function'),
        replay: !!document.getElementById('burger-replay-demo'),
        overlay: !!document.getElementById('demo-overlay'),
        sapiensAfrica: sapiens.some((s) => s.id === 'sapiens-africa'),
        sapiensStart: t0,
        ooaId: ooa && ooa.id,
        firstArtifacts: artifacts.slice(0, 2).map((e) => e.id),
      };
    });
    assert(st.hasController, 'demoController.start is available');
    assert(st.replay, '#burger-replay-demo exists in the burger menu');
    assert(st.overlay, '#demo-overlay exists');
    assert(st.sapiensAfrica, 'catalogue includes sapiens-africa');
    assert(st.sapiensStart === -315000, `Homo sapiens sequence starts at -315000 (got ${st.sapiensStart})`);
    assert(st.ooaId === 'sapiens-levant', `first sapiens migration row is sapiens-levant (got ${st.ooaId})`);
    assert(st.firstArtifacts.length >= 1, 'at least one sapiens artefact exists for the demo');
  });

  await test('Guided demo shows the card headphones, the circles, then each view with its own sentence and the filter', async () => {
    const st = await page.evaluate(async () => {
      const next = () => document.getElementById('demo-next-btn').click();
      const framed = () => [...document.querySelectorAll('.demo-btn-spotlight')].map((n) => n.id || n.dataset.tellEvent);
      const card = document.getElementById('band-tooltip');
      const out = { views: [] };
      demoController.start();
      for (let i = 0; i < 3; i++) next();
      out.card = card.style.display === 'block' && card.inert && framed().join() === 'blombos-beads';
      next();
      out.cardClosed = card.style.display === 'none' && !card.inert;
      await new Promise((done) => setTimeout(done, 1200)); // the map may still be moving
      out.arrows = document.querySelectorAll('#demo-svg-arrows line.demo-arrow').length;
      for (let i = 0; i < 3; i++) {
        next();
        const button = document.getElementById(framed()[0]);
        out.views.push([timelineViewMode, framed().join(), demoController.bubbleText().includes(button.textContent.trim())]);
      }
      const time = currentTime;
      next();
      const shown = [...document.querySelectorAll('.event-marker')].map((n) => EVENTS_DATA.find((ev) => ev.id === n.dataset.eventId));
      out.filter = framed().join() === 'category-filter' && shown.length > 1 && shown.every((ev) => ev.category === 'neolithic')
        && demoController.bubbleText().includes(getCategoryLabel('neolithic'));
      document.getElementById('demo-prev-btn').click();
      out.filterOff = timelineViewMode === 'sapiens' && _pickedCategory === null && currentTime === time && layerStates.sites;
      next();
      demoController.exit();
      out.filterLeft = _pickedCategory !== null || _demoEventAllow !== null || !layerStates.migrations;
      out.left = framed().length;
      return out;
    });
    assert(st.card, 'the card of the object is shown, out of reach, with its headphones framed');
    assert(st.cardClosed, 'the card closes at the next step');
    assert(st.arrows >= 2, `arrows to the panel and to the circles of the map (${st.arrows})`);
    ['simple', 'detailed', 'sapiens'].forEach((mode, i) => {
      const [view, button, named] = st.views[i];
      assert(view === mode && button === 'timeline-view-mode-' + mode && named, `${mode}: rows, framed button and sentence agree (${st.views[i]})`);
    });
    assert(st.filter, 'the filter button is framed and only the milestones about farming are shown');
    assert(st.filterOff, 'Previous shows every milestone again, at the same date');
    assert(!st.filterLeft, 'no filter stays after the introduction');
    assert(st.left === 0, 'nothing stays framed after the introduction');
  });

  await test('Homo sapiens view tells the same period for all regions', async () => {
    const st = await page.evaluate(() => {
      const ids = REGIONAL_LANES.map((l) => l.id);
      const title = () => (document.querySelector('.period-panel-title') || {}).textContent;
      const out = {
        ordered: SAPIENS_PERIODS.every((p, i, all) => p.at >= p.start && (!all[i + 1] || p.at < all[i + 1].start)),
        missing: SAPIENS_PERIODS.filter((p) => !p.elsewhere && ids.some((id) => !p.regions[id])).map((p) => p.id),
        unknown: SAPIENS_PERIODS.flatMap((p) => Object.keys(p.regions)).filter((id) => !ids.includes(id)),
      };
      setTimelineViewMode('sapiens');
      const farming = SAPIENS_PERIODS[2];
      document.querySelector('#period-band [data-period="' + farming.id + '"]').click();
      out.time = currentTime === farming.at;
      out.told = title() === pickLang(farming.name, '');
      out.regions = document.querySelectorAll('.period-regions li').length;
      zoomToRegion('reg-oceania');
      out.closedByRegion = !title();
      zoomToRegion(null);
      out.back = title() === pickLang(farming.name, '');
      setTimelineViewMode('simple');
      out.gone = !title() && document.getElementById('period-band').hidden;
      return out;
    });
    assert(st.ordered, 'each period is shown at a date before the next one begins');
    assert(!st.missing.length && !st.unknown.length, `every region has its text (${st.missing.concat(st.unknown)})`);
    assert(st.time && st.told && st.regions === 10, 'a click on a period moves the date and tells it for the ten regions');
    assert(st.closedByRegion && st.back, 'a region replaces the period, and the whole Earth brings it back');
    assert(st.gone, 'the periods stay in the Homo sapiens view');
  });

  await test('Every inhabited region has a figure in the three views, from a card or of its own', async () => {
    const st = await page.evaluate(() => {
      const own = () => REGIONAL_LANES.filter(regionNeedsFigure).map((l) => l.id);
      const standing = () => getVisibleSpecies().filter((s) => /^sapiens-/.test(s.id)).map(figureRestsAt).map(regionAtPoint).filter(Boolean).map((l) => l.id);
      const at = (t) => { moveNeedleTo(t); return own(); };
      const out = { birth: [], empty: [], twice: [], drawn: true, skins: true };
      ['simple', 'detailed', 'sapiens'].forEach((view) => {
        setTimelineViewMode(view);
        out.birth.push(...at(-300000));
        [-120000, -60000, -46000, -30000, -8000, -3000].forEach((t) => {
          const mine = at(t), cards = standing();
          REGIONAL_LANES.forEach((l) => {
            const inhabited = l.presence.some((x) => x.start <= t && x.end >= t);
            if (inhabited && !mine.includes(l.id) && !cards.includes(l.id)) out.empty.push(view + t + l.id);
            if (mine.includes(l.id) && cards.includes(l.id)) out.twice.push(view + t + l.id);
          });
          out.drawn = out.drawn && document.querySelectorAll('.region-figure').length === mine.length;
        });
      });
      REGIONAL_LANES.forEach((l) => l.presence.forEach((x) => [x.start, x.end].forEach((t) => {
        moveNeedleTo(t);
        if (regionNeedsFigure(l)) out.skins = out.skins && !!(regionCardNow(l) || (regionSkinNow(l) && regionSkinNow(l).source[1]));
      })));
      setTimelineViewMode('simple');
      moveNeedleTo(-60000);
      document.querySelector('.region-figure[data-region-id="reg-africa"]').click();
      out.common = usesCommonCard(selectedSpecies) && !_zoomedRegionId;
      setTimelineViewMode('sapiens');
      moveNeedleTo(-8000);
      zoomToRegion('reg-east-asia');
      out.basis = !!document.querySelector('#panel-content a[href*="doi.org/10.1093/molbev/msw003"]');
      out.panel = document.getElementById('panel-content').textContent.includes(pickLang(SAPIENS_PERIODS[2].regions['reg-east-asia'], ''));
      zoomToRegion(null);
      setTimelineViewMode('simple');
      return out;
    });
    assert(!st.birth.length, `no figure outside Africa at the beginning (${st.birth})`);
    assert(!st.empty.length && !st.twice.length, `one figure for each inhabited region (${st.empty.concat(st.twice)})`);
    assert(st.drawn && st.common, 'the figures are on the map, and open the common card outside the Homo sapiens view');
    assert(st.skins && st.basis, 'the skin colour of each figure rests on an article, named in the panel');
    assert(st.panel, 'a region without a card shows its text of the period');
  });

  await test('The story of the Homo sapiens view opens each period with the shared text, then tells its scenes', async () => {
    const st = await page.evaluate(() => {
      setNarration(false);
      setTimelineViewMode('sapiens');
      showSapiensPeriod(SAPIENS_PERIODS[1]);
      stepSpecies(1);
      const farming = SAPIENS_PERIODS[2];
      const silent = !_narration.busy;
      startPlay();
      const out = {
        silent,
        moved: currentTime === farming.at,
        common: _narration.period && _narration.period.period === 'farming' && _narration.period.region === null,
        spoken: periodSpokenText({ period: 'farming', region: 'reg-west-asia' }),
        shown: farming.regions['reg-west-asia'].en,
      };
      const scenes = SAPIENS_SCENES.filter((x) => x.period === 'farming');
      out.first = SAPIENS_SCENES[_sceneIndex] === scenes[0];
      out.regions = REGIONAL_LANES.every((l) => scenes.some((x) => x.region === l.id));
      clearNarration();
      beginScene(_sceneIndex + 1);
      out.marked = [...document.querySelectorAll('.period-regions .is-told')].map((el) => el.dataset.regionText).join();
      stopPlay();
      clearNarration();
      out.cleared = !document.querySelector('.is-told');
      setTimelineViewMode('simple');
      return out;
    });
    assert(st.silent, 'outside Play, Next shows the period without reading it');
    assert(st.moved && st.common && st.first && st.regions, 'Next goes to the next period: the common text, then scenes for every region');
    assert(st.shown.includes('(Israel,') && !st.spoken.includes('(Israel,') && st.spoken.includes('Syria'), 'the list of countries is shown, not spoken');
    assert(st.marked === 'reg-west-asia' && st.cleared, `the region being told is marked (${st.marked})`);
  });

  await test('In the Homo sapiens story, each arrow appears with the sentence that names it', async () => {
    const st = await page.evaluate(() => {
      setNarration(false);
      setTimelineViewMode('sapiens');
      stopPlay();
      const drawn = () => SPECIES_DATA.filter(isSapiensCard).flatMap((s) => movementsAtTime(s).map((m) => s.id + '/' + s.migrations.indexOf(m)));
      const out = {
        sorted: SAPIENS_SCENES.every((x, i, l) => !i || l[i - 1].at <= x.at),
        early: SAPIENS_SCENES.flatMap((x) => (x.arrows || []).filter((a) => !(speciesRecordByCatalogueId(a[0]).migrations[a[1]].dateFrom <= x.at))),
        regions: SAPIENS_PERIODS.slice(1).every((p) => REGIONAL_LANES.every((l) => p.regions[l.id])),
      };
      setTime(TIMELINE_MAX);
      startPlay();
      const go = (id, index) => { clearNarration(); beginScene(SAPIENS_SCENES.findIndex((x) => (x.arrows || []).some((a) => a[0] === id && a[1] === index))); };
      go('sapiens-upper-paleo', 1);
      out.europe = drawn();
      out.told = _narration.period && _narration.period.region;
      go('sapiens-upper-paleo', 0);
      out.siberia = drawn();
      out.past = isArrowOfPastScene(speciesRecordByCatalogueId('sapiens-upper-paleo'), 1);
      out.now = !isArrowOfPastScene(speciesRecordByCatalogueId('sapiens-upper-paleo'), 0);
      const at = _sceneIndex;
      stepSpecies(1);
      out.next = _sceneIndex === at + 1;
      stopPlay();
      clearNarration();
      setTimelineViewMode('simple');
      return out;
    });
    assert(st.sorted && !st.early.length, `scenes follow the dates, no arrow before its own date (${st.early})`);
    assert(st.regions, 'after Africa, every region has its text in every period');
    assert(st.told === 'reg-europe' && st.europe.includes('sapiens-upper-paleo/1') && !st.europe.includes('sapiens-upper-paleo/0'), `Europe: its arrow only, not the one of Siberia told next (${st.europe})`);
    assert(st.siberia.includes('sapiens-upper-paleo/0') && st.past && st.now, 'Siberia: its arrow appears, the one before becomes thin');
    assert(st.next, 'during Play, Next goes to the next scene');
  });

  await test('In the Hominins story, a species comes first, then its movement with its arrow', async () => {
    const st = await page.evaluate(() => {
      setNarration(false);
      setTimelineViewMode('detailed');
      stopPlay();
      const scenes = homininScenes();
      const species = scenes.filter((x) => x.movement === undefined);
      const moves = scenes.filter((x) => x.movement !== undefined);
      const out = {
        sorted: scenes.every((x, i, l) => !i || l[i - 1].at <= x.at),
        all: SPECIES_DATA.every((s) => species.filter((x) => x.id === s.id).length === 1),
        early: moves.filter((x) => speciesRecordByCatalogueId(x.id).migrations[x.movement].dateFrom > x.at
          || scenes.findIndex((y) => y.id === x.id) > scenes.indexOf(x)).length,
        silent: moves.filter((x) => !speciesRecordByCatalogueId(x.id).migrations[x.movement].spokenText).length,
        sapiens: moves.filter((x) => /^sapiens-/.test(x.id)).length,
      };
      const erectus = speciesRecordByCatalogueId('erectus');
      setTime(TIMELINE_MAX);
      startPlay();
      clearNarration();
      beginScene(scenes.findIndex((x) => x.id === 'erectus'));
      out.before = movementsAtTime(erectus).length;
      stepSpecies(1);
      out.after = movementsAtTime(erectus).length;
      out.told = _narration.id === 'erectus' && _narration.movement === 0;
      stopPlay();
      clearNarration();
      setTimelineViewMode('simple');
      return out;
    });
    assert(st.sorted && st.all && !st.early, `every species once, by date, before its movements (${JSON.stringify(st)})`);
    assert(!st.silent && st.sapiens === 7, `every movement scene has a text, seven for Homo sapiens (${JSON.stringify(st)})`);
    assert(st.before === 0 && st.after === 1 && st.told, `the arrow appears with its own text (${JSON.stringify(st)})`);
  });

  await test('Each story ends with the word of the author, told once and presented as an opinion', async () => {
    const st = await page.evaluate(() => {
      const wasOn = _narration.on;
      const out = {};
      setNarration(false);
      ['simple', 'detailed', 'sapiens'].forEach((view) => {
        setTimelineViewMode(view);
        setTime(timelineStart);
        startPlay();
        clearNarration();
        beginScene(storyScenes().length - 1);
        clearNarration();
        playScenes(1);
        const told = _narration.text;
        clearNarration();
        for (let i = 0; i < 3; i++) { _sceneTickAt = 0; playScenes(1); }
        out[view] = { told, again: _narration.text };
        stopPlay();
        cancelStoryEnd();
        clearNarration();
      });
      setNarration(wasOn);
      setTimelineViewMode('simple');
      return out;
    });
    Object.keys(st).forEach((view) => {
      assert(/word from the author.*opinion.*I hope/.test(st[view].told), `the ${view} story ends with the author's word (${JSON.stringify(st[view])})`);
      assert(!st[view].again, `it is told once in the ${view} story (${JSON.stringify(st[view])})`);
    });
  });

  await test('Previous and Next keep their place, and the text stays when Next is pressed several times', async () => {
    const st = await page.evaluate(() => {
      const real = Object.getOwnPropertyDescriptor(window, 'speechSynthesis');
      const realUtterance = window.SpeechSynthesisUtterance;
      // A voice that has not started yet, like an online voice during its first second.
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
        speaking: false, pending: false, speak() { this.pending = true; }, cancel() { this.pending = false; },
        resume() {}, pause() {}, addEventListener() {}, getVoices: () => [{ name: 'Test', lang: 'en-US', default: true }],
      } });
      window.SpeechSynthesisUtterance = function (text) { this.text = text; };
      const heard = _narration.heard;
      setNarration(false);
      setTimelineViewMode('detailed');
      setTime(timelineStart);
      startPlay();
      clearNarration();
      beginScene(4);
      _narration.on = true;
      _narration.heard = true;
      const next = document.getElementById('story-next');
      const place = () => { const b = next.getBoundingClientRect(); return b.left + ' ' + b.top; };
      const start = place();
      placeStorySteps();
      const middle = (...els) => { const b = els.map((e) => e.getBoundingClientRect()); return (b[0].left + b[b.length - 1].right) / 2; };
      const offCentre = () => Math.abs(middle(document.getElementById('story-prev'), next) - middle(document.getElementById('voice-subtitle')));
      const out = { offCentre: 0, visible: next.getBoundingClientRect().width > 0, inBar: !!next.closest('#tl-title-strip'), moved: 0, texts: [] };
      for (let i = 0; i < 4; i++) {
        next.click();
        if (place() !== start) out.moved++;
        out.texts.push(document.getElementById('voice-subtitle').textContent);
        out.offCentre = Math.max(out.offCentre, offCentre());
      }
      out.playing = isPlaying;
      stopPlay();
      clearNarration();
      _narration.on = false;
      _narration.heard = heard;
      window.SpeechSynthesisUtterance = realUtterance;
      if (real) Object.defineProperty(window, 'speechSynthesis', real); else delete window.speechSynthesis;
      setTimelineViewMode('simple');
      return out;
    });
    assert(st.visible && st.inBar && !st.moved, `the buttons stay in the bar of the views (${JSON.stringify(st)})`);
    assert(st.offCentre <= 1, `the buttons are centred under the text (${JSON.stringify(st)})`);
    assert(st.playing && new Set(st.texts.filter(Boolean)).size === 4, `each press shows its own text at once (${JSON.stringify(st)})`);
  });

  await test('A click on a species shows it in silence, and the card button reads that card only', async () => {
    const st = await page.evaluate(() => {
      stopStory();
      setTimelineViewMode('detailed');
      const sp = SPECIES_DATA.find((s) => s.id === 'neanderthal');
      document.querySelector('.species-lane[data-id="neanderthal"]').click();
      const out = { shown: selectedSpecies === sp, silent: !_narration.busy };
      const time = currentTime;
      const button = () => document.querySelector('[data-tell-story]');
      button().click();
      out.reads = _narration.busy && _narration.id === sp.id && !_narration.queue.length && !isPlaying;
      out.still = currentTime === time && button().dataset.telling === 'true';
      button().click();
      out.stopped = !_narration.busy && button().dataset.telling === 'false';
      setTimelineViewMode('simple');
      return out;
    });
    assert(st.shown && st.silent, 'the click shows the card and reads nothing');
    assert(st.reads && st.still && st.stopped, `the button reads the card, the date does not move, a second press stops it (${JSON.stringify(st)})`);
  });

  await test('The headphones of a milestone card read that card only, and stop when it closes', async () => {
    const st = await page.evaluate(() => {
      const real = Object.getOwnPropertyDescriptor(window, 'speechSynthesis');
      const realUtterance = window.SpeechSynthesisUtterance;
      // An English voice, whatever the voices of the computer that runs the test.
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
        speaking: false, pending: false, speak() { this.pending = true; }, cancel() { this.pending = false; },
        resume() {}, pause() {}, addEventListener() {}, getVoices: () => [{ name: 'Test', lang: 'en-US', default: true }],
      } });
      window.SpeechSynthesisUtterance = function (text) { this.text = text; };
      stopStory();
      const ev = EVENTS_DATA.find((e) => e.plainText);
      const sp = SPECIES_DATA.find((s) => s.id === 'neanderthal');
      const time = currentTime;
      const button = () => document.querySelector('#band-tooltip [data-tell-event]');
      const reads = () => _narration.busy && _narration.event === ev.id && _narration.text.includes(ev.plainText);
      const out = { everyMilestone: EVENTS_DATA.every((e) => eventTooltipHtml(e, true).includes('data-tell-event="' + e.id + '"')) };
      pinMilestoneCard(ev, { left: 100, top: 100, bottom: 300 }, { species: sp, name: 'Site' });
      out.silent = !_narration.busy;
      button().click();
      out.reads = reads() && !_narration.text.includes(ev.plainOpen) && button().dataset.telling === 'true';
      out.still = currentTime === time && !isPlaying;
      button().click();
      out.stopped = !_narration.busy && button().dataset.telling === 'false';
      document.querySelector('#band-tooltip .evidence-toggle').click();
      button().click();
      out.unsettled = reads() && _narration.text.includes(ev.plainOpen);
      closePinnedTip();
      out.closed = !_narration.busy && !_narration.solo;
      window.SpeechSynthesisUtterance = realUtterance;
      if (real) Object.defineProperty(window, 'speechSynthesis', real); else delete window.speechSynthesis;
      return out;
    });
    assert(Object.values(st).every(Boolean), `the button reads the card and a closed card is silent (${JSON.stringify(st)})`);
  });

  await test('Homo antecessor is shown in the Hominins view only', async () => {
    const st = await page.evaluate(() => {
      const row = () => !!document.querySelector('.species-lane[data-id="antecessor"]');
      const onMap = () => getVisibleSpecies().some((s) => s.id === 'antecessor');
      setTimelineViewMode('detailed');
      setTime(-900000);
      selectSpecies(SPECIES_DATA.find((s) => s.id === 'antecessor'));
      const out = { detailed: row() && onMap() };
      setTimelineViewMode('simple');
      out.simple = row() || onMap() || selectedSpecies.id === 'antecessor';
      return out;
    });
    assert(st.detailed && !st.simple, `row, map and card (${JSON.stringify(st)})`);
  });

  await test('The Discovery story draws an arrow with the scene that tells it, and not before', async () => {
    const st = await page.evaluate(() => {
      const scenes = DISCOVERY_SCENES;
      const out = {
        bad: scenes.filter((x, i) => {
          const s = speciesRecordByCatalogueId(x.id);
          return !s || s.start > x.at || s.end < x.at || (i && scenes[i - 1].at >= x.at) || !(x.text || s.storyText)
            || (x.arrows || []).some((a) => !s.migrations[a] || s.migrations[a].dateFrom > x.at);
        }).map((x) => x.id + ' ' + x.at),
      };
      const dispersal = speciesRecordByCatalogueId('sapiens-dispersal');
      const drawn = () => movementsAtTime(dispersal).map((m) => dispersal.migrations.indexOf(m)).join();
      stopStory();
      setNarration(false);
      setTimelineViewMode('simple');
      setTime(-60000);
      out.exploring = drawn();
      startPlay();
      out.first = drawn();
      out.told = _narration.brief && _narration.brief.at === -70000;
      stepSpecies(1);
      out.second = drawn();
      out.at = currentTime === -50000 && _narration.brief.at === -50000;
      out.thin = isArrowOfPastScene(dispersal, 0) && !isArrowOfPastScene(dispersal, 1);
      stopPlay();
      out.paused = drawn();
      moveNeedleTo(-60000);
      out.after = drawn();
      clearNarration();
      return out;
    });
    assert(!st.bad.length, `each scene has its species on stage, its text and dated arrows (${st.bad})`);
    assert(st.first === '0' && st.told, `Play tells the scene at the needle and draws only its arrow (${JSON.stringify(st)})`);
    assert(st.at && st.second === '0,1,2' && st.thin, 'the next scene adds its arrows, the earlier one becomes thin');
    assert(st.paused === st.second && st.exploring === '0,1,2,3' && st.after === st.exploring, 'a pause keeps them, moving the needle shows every arrow of the date');
  });

  // ─── close ────────────────────────────────────────────────────────────────
  await browser.close();
  return errors;
}

// ─── entry point ─────────────────────────────────────────────────────────────
if (require.main === module) {
  const { BOLD, CYAN, GREEN, RED, YELLOW, RESET } = require('./utils/harness');
  console.log(`\n${BOLD}${CYAN}══════════════════════════════════════${RESET}`);
  console.log(`${BOLD}  HOMININES — UNIT TESTS${RESET}`);
  console.log(`${BOLD}${CYAN}══════════════════════════════════════${RESET}`);

  runUnitTests().then(errors => {
    const { pass, fail, warn } = getStats();
    console.log(`\n${BOLD}${CYAN}══════════════════════════════════════${RESET}`);
    console.log(`  ${GREEN}✓ ${pass} passed${RESET}  ${warn ? `${YELLOW}⚠ ${warn} warnings  ` : ''}${fail ? `${RED}✗ ${fail} failed${RESET}` : ''}`);
    if (errors.length) {
      console.log(`\n${RED}Failed tests:${RESET}`);
      errors.forEach(e => console.log(`  ${RED}✗${RESET} ${e.name}: ${e.error}`));
    }
    console.log(`${BOLD}${CYAN}══════════════════════════════════════${RESET}\n`);
    process.exit(errors.length > 0 ? 1 : 0);
  }).catch(err => {
    console.error(`\n${RED}Fatal error: ${err.message}${RESET}`);
    process.exit(2);
  });
}

module.exports = { runUnitTests };
