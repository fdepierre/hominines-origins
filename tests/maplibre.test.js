/**
 * MAPLIBRE TESTS — default map engine checks.
 *
 * Run: node tests/maplibre.test.js
 */

'use strict';
const {
  launch, startAppHttpServer,
  assert, getStats, resetStats,
  BOLD, CYAN, GREEN, RED, YELLOW, RESET,
} = require('./utils/harness');

async function loadMapLibreApp(page) {
  const base = await startAppHttpServer();
  await page.goto(`${base}/index.html`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__mapLibreMap && window.__mapLibreMap.isStyleLoaded(), { timeout: 20000 });
  await page.waitForFunction(() => document.documentElement.getAttribute('data-map-ready') === '1', { timeout: 20000 });
  await page.waitForFunction(() => (
    typeof SPECIES_DATA !== 'undefined' &&
    typeof EVENTS_DATA !== 'undefined' &&
    typeof updateMapLibre === 'function'
  ), { timeout: 10000 });
  await page.evaluate(() => {
    const overlay = document.getElementById('welcome-modal-overlay');
    if (overlay) {
      overlay.style.display = 'none';
      overlay.classList.add('hidden');
    }
    try { localStorage.setItem('ho_welcomed_v3', '1'); } catch (e) { /* ignore */ }
  });
  await page.waitForTimeout(300);
}

async function runMapLibreTests() {
  const errors = [];

  async function test(name, fn) {
    process.stdout.write(`\n  ${CYAN}${name}${RESET}\n`);
    try { await fn(); }
    catch (e) { errors.push({ name, error: e.message }); }
  }

  console.log(`\n${BOLD}◆ MAPLIBRE ENGINE${RESET}`);
  const { browser, page } = await launch({ width: 1440, height: 900 });
  await loadMapLibreApp(page);

  await test('MapLibre initializes as the only map engine', async () => {
    const state = await page.evaluate(() => ({
      hasMapLibre: !!window.__mapLibreMap,
      mapClass: document.getElementById('map') ? document.getElementById('map').className : '',
      minZoom: window.__mapLibreMap ? window.__mapLibreMap.getMinZoom() : null,
      mapReady: document.documentElement.getAttribute('data-map-ready'),
    }));
    assert(state.hasMapLibre, 'MapLibre map instance is exposed for tests');
    assert(String(state.mapClass).includes('maplibregl-map'), 'Map container has MapLibre class');
    assert(state.minZoom <= 0.5, `MapLibre can zoom out to a full-world view (minZoom ${state.minZoom})`);
    assert(state.mapReady === '1', 'Map is revealed only after the neutral MapLibre style is applied');
  });

  await test('MapLibre play starts from a wide world view on desktop and mobile', async () => {
    const desktop = await page.evaluate(async () => {
      resetMapToWorldView();
      await new Promise(resolve => setTimeout(resolve, 520));
      return window.__mapLibreMap.getZoom();
    });
    assert(desktop <= 1.25, `Desktop world view is wide enough for intercontinental migrations (zoom ${desktop.toFixed(2)})`);

    const { browser: mobileBrowser, page: mobilePage } = await launch({ width: 390, height: 844 });
    try {
      await loadMapLibreApp(mobilePage);
      const mobile = await mobilePage.evaluate(async () => {
        startPlay();
        await new Promise(resolve => setTimeout(resolve, 620));
        setTime(-65000);
        await new Promise(resolve => setTimeout(resolve, 620));
        stopPlay();
        return window.__mapLibreMap.getZoom();
      });
      assert(mobile <= 0.6, `Mobile play world view stays wide after timeline changes (zoom ${mobile.toFixed(2)})`);
      const center = await mobilePage.evaluate(() => {
        const c = window.__mapLibreMap.getCenter();
        return { lng: c.lng, lat: c.lat };
      });
      assert(center.lng >= 35, `Mobile world view is shifted east so Asia stays in frame (lng ${center.lng.toFixed(1)})`);
    } finally {
      await mobileBrowser.close();
    }
  });

  await test('Returning visitors skip the welcome panel, find the menu open, and nothing plays by itself', async () => {
    const { browser: returningBrowser, page: returningPage } = await launch({ width: 1440, height: 900 });
    try {
      await returningPage.addInitScript(() => {
        localStorage.setItem('ho_welcomed_v3', '1');
      });
      const base = await startAppHttpServer();
      await returningPage.goto(`${base}/index.html`, { waitUntil: 'domcontentloaded' });
      const initial = await returningPage.evaluate(() => {
        const overlay = document.getElementById('welcome-modal-overlay');
        const shown = overlay && getComputedStyle(overlay).display !== 'none' && !overlay.classList.contains('hidden');
        return {
          shown: !!shown,
          returning: document.documentElement.getAttribute('data-returning'),
          mapFilter: getComputedStyle(document.getElementById('map')).filter,
          mapOpacity: getComputedStyle(document.getElementById('map')).opacity,
          mapReady: document.documentElement.getAttribute('data-map-ready'),
        };
      });
      assert(!initial.shown, 'Returning visitor does not see the welcome panel');
      assert(initial.returning === '1', 'Returning visit is marked before paint');
      assert(String(initial.mapFilter).includes('blur'), 'Map is blurred while the readable style is being prepared');
      assert(Number(initial.mapOpacity) === 0, 'Initial MapLibre colours are fully hidden while the readable style is being prepared');
      await returningPage.waitForFunction(() => document.documentElement.getAttribute('data-map-ready') === '1', null, { timeout: 20000 });
      await returningPage.waitForFunction(() => {
        const overlay = document.getElementById('welcome-modal-overlay');
        const map = document.getElementById('map');
        const filter = map ? getComputedStyle(map).filter : '';
        const overlayHidden = !overlay || overlay.classList.contains('hidden') || getComputedStyle(overlay).display === 'none';
        return overlayHidden
          && document.getElementById('burger-panel').classList.contains('open')
          && Number(getComputedStyle(map).opacity) === 1
          && (filter === 'none' || filter === '');
      }, null, { timeout: 8000 });
      const afterReady = await returningPage.evaluate(() => {
        const overlay = document.getElementById('welcome-modal-overlay');
        const map = document.getElementById('map');
        return {
          shown: !!(overlay && getComputedStyle(overlay).display !== 'none' && !overlay.classList.contains('hidden')),
          mapFilter: map ? getComputedStyle(map).filter : '',
          mapOpacity: map ? getComputedStyle(map).opacity : 0,
          playing: typeof isPlaying !== 'undefined' && isPlaying,
          time: typeof currentTime !== 'undefined' ? currentTime : 0,
        };
      });
      assert(!afterReady.shown, 'Welcome panel stays hidden after the map is ready');
      assert(!afterReady.playing, 'No story starts on its own for a returning visitor');
      await returningPage.mouse.click(900, 300);
      assert(await returningPage.evaluate(() => !document.getElementById('burger-panel').classList.contains('open') && !isPlaying),
        'A click on the map closes the menu and starts nothing');
      assert(!/blur\(/i.test(String(afterReady.mapFilter)), 'Map blur is removed after the readable style is ready');
      assert(Number(afterReady.mapOpacity) === 1, 'Map is visible after the readable style is ready');
    } finally {
      await returningBrowser.close();
    }
  });

  await test('A click stops the story, moving the needle or the map does not, and the card reads itself only', async () => {
    const { browser: storyBrowser, page: p } = await launch({ width: 1440, height: 900 });
    try {
      await loadMapLibreApp(p);
      const state = () => p.evaluate(() => ({ playing: isPlaying, told: _narration.id, time: currentTime }));
      const goTo = (time) => p.evaluate((t) => { stopPlay(); setNarration(false); setTimelineViewMode('simple'); moveNeedleTo(t); }, time);
      const play = async (time) => {
        await goTo(time);
        await p.click('#play-btn');
      };
      const drag = async (x, y, dx) => {
        await p.mouse.move(x, y);
        await p.mouse.down();
        await p.mouse.move(x + dx / 2, y, { steps: 4 });
        await p.mouse.move(x + dx, y, { steps: 4 });
        await p.mouse.up();
      };

      await goTo(-1500000);
      await p.click('[data-tell-story]');
      let s = await state();
      assert(!s.playing && s.time === -1500000 && s.told === 'erectus', `The card reads itself, without the story or the needle moving (${JSON.stringify(s)})`);

      await play(-1500000);
      s = await state();
      assert(s.playing && s.time >= -1500000, `Play tells the whole story from the needle (${JSON.stringify(s)})`);
      await drag(300, 480, 60);
      assert((await state()).playing, 'Moving the map does not stop the story');
      const knob = await p.locator('#timeline-scrubber').boundingBox();
      const x = await p.evaluate(() => {
        const r = document.getElementById('timeline-species-track').getBoundingClientRect();
        return r.left + timeToLinear(-200000) * r.width;
      });
      await drag(knob.x + knob.width / 2, knob.y + 6, x - knob.x - knob.width / 2);
      await p.waitForFunction(() => !!_narration.id, null, { timeout: 4000 });
      s = await state();
      assert(s.playing && s.time > -230000 && s.time < -150000, `Moving the needle keeps the story going from there (${JSON.stringify(s)})`);
      await p.mouse.click(300, 480);
      assert(!(await state()).playing, 'A click on the map stops the story');

      await play(-1500000);
      await p.locator('.tl-tick').nth(3).click();
      assert(!(await state()).playing, 'A click on the timeline stops the story');
    } finally {
      await storyBrowser.close();
    }
  });

  await test('MapLibre sources and layers receive app data', async () => {
    const data = await page.evaluate(async () => {
      setTime(-438000);
      updateMapLibre();
      const map = window.__mapLibreMap;
      function featureCount(sourceId) {
        const source = map.getSource(sourceId);
        const data = source && source._data && source._data.geojson;
        return data && Array.isArray(data.features)
          ? data.features.length
          : 0;
      }
      const start = Date.now();
      while (
        (
          featureCount('hominine-ranges') === 0 ||
          featureCount('hominine-migrations') === 0 ||
          featureCount('hominine-sites') === 0 ||
          featureCount('hominine-events') === 0
        ) &&
        Date.now() - start < 1800
      ) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      return {
        hasRangesLayer: !!map.getLayer('hominine-ranges-fill'),
        hasMigrationsLayer: !!map.getLayer('hominine-migrations'),
        hasSitesLayer: !!map.getLayer('hominine-sites'),
        hasEventsLayer: !!map.getLayer('hominine-events-halo'),
        rangeCount: featureCount('hominine-ranges'),
        migrationCount: featureCount('hominine-migrations'),
        siteCount: featureCount('hominine-sites'),
        eventCount: featureCount('hominine-events'),
        eventMarkerCount: document.querySelectorAll('.maplibre-event-marker').length,
        migrationCueCount: document.querySelectorAll('.maplibre-migration-cue').length,
        migrationArrowCount: document.querySelectorAll('.maplibre-migration-cue-arrow').length,
        migrationDotCount: document.querySelectorAll('.maplibre-migration-cue-dot').length,
      };
    });
    assert(data.hasRangesLayer, 'Species ranges layer exists');
    assert(data.hasMigrationsLayer, 'Migration paths layer exists');
    assert(data.hasSitesLayer, 'Fossil sites layer exists');
    assert(data.hasEventsLayer, 'Events halo layer exists');
    assert(data.rangeCount > 0, `Range source has features (${data.rangeCount})`);
    assert(data.migrationCount > 0, `Migration source has features (${data.migrationCount})`);
    assert(data.siteCount > 0, `Site source has features (${data.siteCount})`);
    assert(data.eventCount > 0, `Event source has features (${data.eventCount})`);
    assert(data.eventMarkerCount > 0, `Event HTML markers rendered (${data.eventMarkerCount})`);
    assert(data.migrationCueCount > 0, `Migration cue markers rendered (${data.migrationCueCount})`);
    assert(data.migrationArrowCount > 0, `Migration arrow markers rendered (${data.migrationArrowCount})`);
    assert(data.migrationDotCount > 0, `Migration endpoint markers rendered (${data.migrationDotCount})`);
  });

  await test('MapLibre neutral basemap hides geolines and native country labels', async () => {
    const paint = await page.evaluate(() => {
      const map = window.__mapLibreMap;
      return {
        geolinesOpacity: map.getPaintProperty('geolines', 'line-opacity'),
        geolinesLabelOpacity: map.getPaintProperty('geolines-label', 'text-opacity'),
        countriesLabelOpacity: map.getPaintProperty('countries-label', 'text-opacity'),
      };
    });
    assert(paint.geolinesOpacity === 0, 'Equator/tropic geolines are hidden');
    assert(paint.geolinesLabelOpacity === 0, 'Equator/tropic labels are hidden');
    assert(paint.countriesLabelOpacity === 0, 'Native country labels are hidden');
  });

  await test('MapLibre labels use app-managed continent and country names', async () => {
    const labels = await page.evaluate(async () => {
      const map = window.__mapLibreMap;
      map.jumpTo({ zoom: 1.6, center: [20, 20] });
      updateMapLibreLabels();
      await new Promise(resolve => setTimeout(resolve, 250));
      function domLabels(selector) {
        return [...document.querySelectorAll(selector)].map(el => ({
          text: el.textContent.trim(),
          lang: el.getAttribute('lang'),
          dir: el.getAttribute('dir'),
          translate: el.getAttribute('translate'),
        }));
      }
      const continentLabels = domLabels('.continent-label-marker');
      map.jumpTo({ zoom: 4, center: [90, 25] });
      updateMapLibreLabels();
      await new Promise(resolve => setTimeout(resolve, 50));
      const countryLabels = domLabels('.country-label-marker');
      return {
        hasNativeCountryLabels: !!map.getLayer('countries-label'),
        nativeCountryOpacity: map.getPaintProperty('countries-label', 'text-opacity'),
        hasMapLibreLabelSource: !!map.getSource('hominine-map-labels'),
        continentTexts: continentLabels.map(l => l.text),
        continentLangs: [...new Set(continentLabels.map(l => l.lang))],
        continentDirs: [...new Set(continentLabels.map(l => l.dir))],
        continentTranslate: [...new Set(continentLabels.map(l => l.translate))],
        countryCount: countryLabels.length,
      };
    });
    assert(labels.hasNativeCountryLabels, 'Native MapLibre country label layer exists');
    assert(labels.nativeCountryOpacity === 0, 'Native MapLibre country labels are hidden');
    assert(!labels.hasMapLibreLabelSource, 'App-managed MapLibre labels are DOM markers, not canvas text');
    assert(labels.continentTexts.includes('Asia'), 'English continent label is present');
    assert(labels.continentLangs.includes('en'), 'Continent labels expose lang=en for browser translation');
    assert(labels.continentTranslate.includes('yes'), 'Continent labels are browser-translatable');
    assert(labels.continentDirs.includes('auto'), 'Continent labels expose dir=auto');
    assert(labels.countryCount > 0, `Country labels render at closer zoom (got ${labels.countryCount})`);
  });

  await test('MapLibre play renders walking hominins on migration paths', async () => {
    const result = await page.evaluate(async () => {
      stopPlay();
      Object.keys(speciesFigures).forEach(id => {
        const entry = speciesFigures[id];
        if (entry && entry.raf) cancelAnimationFrame(entry.raf);
        if (entry && entry.marker) entry.marker.remove();
        delete speciesFigures[id];
      });
      mapLibreFigureMarkers.forEach(marker => marker.remove());
      mapLibreFigureMarkers.clear();
      setTime(-438000);
      startPlay();
      await new Promise(resolve => setTimeout(resolve, 900));
      const firstMarker = mapLibreFigureMarkers.values().next().value;
      const firstPos = firstMarker && firstMarker.getLngLat ? firstMarker.getLngLat() : null;
      await new Promise(resolve => setTimeout(resolve, 700));
      const secondPos = firstMarker && firstMarker.getLngLat ? firstMarker.getLngLat() : null;
      stopPlay();
      function captionState() {
        return [...document.querySelectorAll('.maplibre-walking-figure')].map(fig => {
          const id = fig.getAttribute('data-species-id');
          const lab = fig.querySelector('.maplibre-walking-figure-label');
          const sp = (SPECIES_DATA || []).find(s => s.id === id);
          const cap = sp && figureMapCaption(sp);
          const box = fig.getBoundingClientRect();
          const lb = lab ? lab.getBoundingClientRect() : null;
          const ctx = document.createElement('canvas').getContext('2d');
          function norm(c) { ctx.fillStyle = c || '#000'; return ctx.fillStyle; }
          const ink = lab ? norm(getComputedStyle(lab).color) : '';
          const edge = lab ? norm(getComputedStyle(lab).borderTopColor) : '';
          return {
            id,
            ok: !!(lab && cap && lab.textContent === cap.label && ink === norm('#1a1208') && edge === norm(cap.color)),
            above: !!(lb && lb.height > 0 && lb.bottom <= box.top + 2),
            text: lab ? lab.textContent : '',
          };
        });
      }
      const captions = captionState();
      const mode = timelineViewMode;
      setTimelineViewMode(mode === 'detailed' ? 'simple' : 'detailed');
      const switched = captionState();
      setTimelineViewMode(mode);
      return {
        figureCount: document.querySelectorAll('.maplibre-walking-figure').length,
        trackedCount: mapLibreFigureMarkers.size,
        moved: !!(firstPos && secondPos && (
          Math.abs(firstPos.lng - secondPos.lng) > 0.0001 ||
          Math.abs(firstPos.lat - secondPos.lat) > 0.0001
        )),
        captionsOk: captions.length > 0 && captions.every(c => c.ok && c.above),
        switchedOk: switched.length > 0 && switched.every(c => c.ok && c.above),
      };
    });
    assert(result.figureCount > 0, `MapLibre walking figures rendered (${result.figureCount})`);
    assert(result.trackedCount > 0, `MapLibre figure markers are tracked (${result.trackedCount})`);
    assert(result.moved, 'At least one MapLibre figure moves along a migration path during play');
    assert(result.captionsOk, 'Walking figures show a timeline-coloured label above the silhouette');
    assert(result.switchedOk, 'Figure labels follow the simple or detailed timeline name');
  });

  await test('Map figures use the colour of their card, and a hover shows their data outside Play', async () => {
    const r = await page.evaluate(async () => {
      const LEVELS = { STRONG_CONSENSUS: 'strong', MODERATE_CONSENSUS: 'moderate', ACTIVE_DEBATE: 'active-debate', SPECULATIVE_HYPOTHESIS: 'speculative' };
      const tip = document.getElementById('band-tooltip');
      const bad = [];
      stopPlay();
      const hover = (el, type) => el.querySelector('.maplibre-walking-figure-body').dispatchEvent(new MouseEvent(type));
      SPECIES_DATA.forEach(sp => {
        setTime(sp.start);
        const skin = sp.pigmentation.skin;
        const wanted = (skin.onMap || skin).color;
        const el = makeMapLibreFigureElement(sp);
        document.body.appendChild(el);
        if (!el.innerHTML.includes(wanted)) bad.push(sp.id + ' colour');
        const inferred = sp['hominin:pigmentationEvidenceType'] === 'EVOLUTIONARY_INFERENCE';
        hover(el, 'mouseenter');
        const level = tip.querySelector('.certainty-swatch--' + LEVELS[sp['hominin:pigmentationDebateLevel']]);
        if (tip.style.display !== 'block' || !level || tip.querySelectorAll('.figure-tip .pig-swatch').length !== 3
          || !tip.textContent.includes(sp.biometrics.brain)) bad.push(sp.id + ' card');
        const label = uiT(inferred ? 'figureSkinInferred' : 'skinLabel');
        if (tip.querySelector('.figure-tip .pig-label').textContent !== label) bad.push(sp.id + ' inferred');
        hover(el, 'mouseleave');
        if (tip.style.display !== 'none') bad.push(sp.id + ' stays open');
        el.remove();
      });
      const erectus = SPECIES_DATA.find(s => s.id === 'erectus');
      setTime(-1300000); const early = mapWalkingSkinColor(erectus);
      setTime(-1100000); const late = mapWalkingSkinColor(erectus);
      const el = makeMapLibreFigureElement(erectus);
      document.body.appendChild(el);
      startPlay();
      hover(el, 'mouseenter');
      const duringPlay = !!tip.querySelector('.figure-tip') && tip.style.display === 'block';
      stopPlay();
      el.remove();
      moveNeedleTo(-47000);
      const pair = [...document.querySelectorAll('.figure-meeting .maplibre-walking-figure')].map(f => f.dataset.speciesId);
      moveNeedleTo(-40000);
      const pairLater = document.querySelectorAll('.figure-meeting').length;
      stopPlay();
      clearAllWalkingFigures();
      return { bad, n: SPECIES_DATA.length, early, late, duringPlay, pair, pairLater, skin: erectus.pigmentation.skin };
    });
    assert(r.n > 0 && r.bad.length === 0, `Every figure matches its card (issues: ${r.bad.join('; ') || 'none'})`);
    assert(r.early === r.skin.color && r.late === r.skin.later.color, 'H. erectus turns dark at the date given in its card');
    assert(!r.duringPlay, 'No figure card during Play');
    assert(r.pair.join() === 'neanderthal,sapiens-dispersal' && r.pairLater === 0, `Neanderthal and H. sapiens stand side by side only at the dates of their mixing (${r.pair.join()})`);
  });

  await test('Map hover popup stays in the map and does not scroll the layout', async () => {
    const result = await page.evaluate(async () => {
      if (typeof setTime === 'function') setTime(-743000);
      if (typeof updateMap === 'function') updateMap();
      await new Promise(resolve => setTimeout(resolve, 250));
      const main = document.getElementById('main');
      const mapEl = document.getElementById('map');
      const timeline = document.getElementById('timeline');
      const ev = (EVENTS_DATA || []).find(e => e.id === 'little-foot') || (EVENTS_DATA || [])[0];
      const marker = ev && mapLibreEventMarkers.get(ev.id);
      const el = marker && marker.getElement && marker.getElement();
      if (!el || !main || !mapEl || !timeline) {
        return { hasMarker: !!el };
      }
      main.scrollTop = 0;
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await new Promise(resolve => setTimeout(resolve, 60));
      const popup = document.querySelector('.maplibregl-popup');
      const tip = popup ? popup.getBoundingClientRect() : null;
      const mapRect = mapEl.getBoundingClientRect();
      const tlRect = timeline.getBoundingClientRect();
      return {
        hasMarker: true,
        hasPopup: !!popup,
        focusAfterOpen: mapLibreEventPopup && mapLibreEventPopup.options
          ? mapLibreEventPopup.options.focusAfterOpen
          : null,
        mainScroll: main.scrollTop,
        pageScroll: document.documentElement.scrollTop || document.body.scrollTop || 0,
        tipBottom: tip ? Math.round(tip.bottom) : null,
        mapBottom: Math.round(mapRect.bottom),
        timelineTop: Math.round(tlRect.top),
        overlapsTimeline: !!(tip && tip.bottom > tlRect.top + 1 && tip.top < tlRect.bottom),
        pointerEvents: popup ? getComputedStyle(popup).pointerEvents : null,
        popupH: tip ? Math.round(tip.height) : null,
      };
    });
    assert(result.hasMarker, 'Little Foot map marker exists at −743 ka');
    assert(result.hasPopup, 'Hover opens a MapLibre popup');
    assert(result.focusAfterOpen === false, 'Popup must not steal focus (would scroll the map)');
    assert(result.mainScroll === 0, `hover must not scroll #main (scrollTop ${result.mainScroll})`);
    assert(result.pageScroll === 0, `hover must not scroll the page (scrollTop ${result.pageScroll})`);
    assert(!result.overlapsTimeline,
      `popup must not sit under the timeline (tipBottom ${result.tipBottom}, timelineTop ${result.timelineTop})`);
    assert(result.tipBottom <= result.mapBottom + 1,
      `popup stays in the map (tipBottom ${result.tipBottom}, mapBottom ${result.mapBottom})`);
    assert(result.pointerEvents === 'none', `popup must not steal the mouse (pointer-events ${result.pointerEvents})`);
    assert(result.popupH > 0 && result.popupH <= 240, `popup stays compact (height ${result.popupH}px)`);
  });

  await test('In the Homo sapiens story, the map shows the walks from Siberia to Patagonia, clear of the map key', async () => {
    const { browser: storyBrowser, page: p } = await launch({ width: 1420, height: 800 });
    try {
      await loadMapLibreApp(p);
      const scenes = await p.evaluate(() => {
        playStory('sapiens');
        clearInterval(playInterval); // the test goes from scene to scene itself
        const all = storyScenes();
        const walks = all.map((s, i) => i).filter((i) => (all[i].arrows || []).some((a) => a[0] === 'sapiens-americas'));
        const after = all.findIndex((s, i) => i > walks[0] && s.region !== 'reg-americas');
        return { walks, after };
      });
      assert(scenes.walks.length >= 3, `The story walks through the Americas (${JSON.stringify(scenes)})`);
      const view = async (index) => {
        await p.evaluate((i) => { clearNarration(); beginScene(i); }, index);
        await p.waitForTimeout(700); // the move of the map, before the figure walks
        return p.evaluate((i) => {
          const map = mapLibreMap.getContainer();
          const key = document.getElementById('map-key');
          const hidden = [];
          (storyScenes()[i].arrows || []).forEach((a) => {
            const path = movementPath(speciesRecordByCatalogueId(a[0]).migrations[a[1]]);
            const turn = 512 * 2 ** mapLibreMap.getZoom(); // once round the Earth, in pixels
            path.forEach((q) => {
              const at = mapLibreMap.project([q[1], q[0]]);
              at.x = ((at.x % turn) + turn) % turn;
              const underKey = at.x < key.offsetLeft + key.offsetWidth && at.y > key.offsetTop;
              if (underKey || at.x < 0 || at.y < 0 || at.x > map.clientWidth || at.y > map.clientHeight) hidden.push([a[1], Math.round(at.x), Math.round(at.y)]);
            });
          });
          return { hidden, lng: mapLibreMap.getCenter().lng };
        }, index);
      };
      for (const i of scenes.walks) {
        const v = await view(i);
        assert(!v.hidden.length, `Scene ${i}: every arrow is in the free part of the map (${JSON.stringify(v)})`);
      }
      const whole = await p.evaluate(() => {
        clearNarration();
        beginScene(storyScenes().findIndex((s) => (s.arrows || []).some((a) => a[0] === 'sapiens-americas' && a[1] === 0)));
        return new Promise((done) => setTimeout(() => {
          const path = movementPath(speciesRecordByCatalogueId('sapiens-americas').migrations[0]);
          const x = (q) => mapLibreMap.project(mapLibreMap.getCenter()).x
            + normaliseLngDelta(wrapLng(q[1]) - wrapLng(mapLibreMap.getCenter().lng)) / 360 * 512 * 2 ** mapLibreMap.getZoom();
          done({ siberia: Math.round(x(path[0])), alaska: Math.round(x(path[path.length - 1])) });
        }, 700));
      });
      assert(whole.siberia < whole.alaska, `Siberia is on the left of Alaska, in one piece (${JSON.stringify(whole)})`);
      const back = await view(scenes.after);
      assert(back.lng > -10, `The map comes back when the voice leaves the Americas (${JSON.stringify(back)})`);
    } finally {
      await storyBrowser.close();
    }
  });

  await test('Map cards open above the map key, and the figures stay below it', async () => {
    const r = await page.evaluate(() => {
      const key = document.getElementById('map-key');
      const k = key.getBoundingClientRect();
      const map = mapLibreMap.getContainer().getBoundingClientRect();
      const x = k.left + k.width / 2, y = k.top + k.height / 2;
      const at = mapLibreMap.unproject([x - map.left, y - map.top]);
      const onTop = () => document.elementFromPoint(x, y);
      const keyAlone = key.contains(onTop());
      const figure = document.createElement('div');
      figure.style.cssText = 'width:20px;height:20px';
      figure.style.setProperty('z-index', '1700', 'important'); // as the walking figures
      const marker = new maplibregl.Marker({ element: figure }).setLngLat(at).addTo(mapLibreMap);
      const keyOverFigure = key.contains(onTop());
      marker.remove();
      const popup = new maplibregl.Popup({ ...mapLibreHoverPopupOptions(0), anchor: 'center' }).setLngLat(at).setHTML('<p>Card</p>').addTo(mapLibreMap);
      // Hover cards let the mouse through: make this one solid, or elementFromPoint ignores it.
      const box = popup.getElement().querySelector('.maplibregl-popup-content');
      box.style.setProperty('pointer-events', 'auto', 'important');
      const cardOverKey = box.contains(onTop());
      popup.remove();
      return { keyAlone, keyOverFigure, cardOverKey };
    });
    assert(r.keyAlone, 'The key is visible on the map');
    assert(r.keyOverFigure, 'The key stays above the figures');
    assert(r.cardOverKey, 'A card opens above the key');
  });

  await test('Hovering a clustered event leaves the neighbouring icon reachable', async () => {
    const result = await page.evaluate(async () => {
      if (typeof setTime === 'function') setTime(-743000);
      if (typeof updateMap === 'function') updateMap();
      await new Promise(resolve => setTimeout(resolve, 250));
      const fire = mapLibreEventMarkers.get('fire-use');
      const bone = mapLibreEventMarkers.get('little-foot');
      const fireEl = fire && fire.getElement && fire.getElement();
      const boneEl = bone && bone.getElement && bone.getElement();
      if (!fireEl || !boneEl) return { hasPair: false };
      fireEl.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await new Promise(resolve => setTimeout(resolve, 60));
      const popup = document.querySelector('.maplibregl-popup');
      const boneRect = boneEl.getBoundingClientRect();
      const zPopup = popup ? Number(getComputedStyle(popup).zIndex) : 0;
      const zBone = Number(getComputedStyle(boneEl).zIndex);
      const zFire = Number(getComputedStyle(fireEl).zIndex);
      boneEl.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await new Promise(resolve => setTimeout(resolve, 60));
      const popup2 = document.querySelector('.maplibregl-popup');
      const html2 = popup2 ? popup2.innerText : '';
      return {
        hasPair: true,
        hasFirePopup: !!popup,
        popupAboveIcons: zPopup > zBone && zPopup > zFire,
        pointerEvents: popup2 ? getComputedStyle(popup2).pointerEvents : null,
        boneStillVisible: boneRect.width > 0 && boneRect.height > 0,
        switchedToLittleFoot: /Little Foot|StW 573/i.test(html2),
      };
    });
    assert(result.hasPair, 'Fire and Little Foot markers are both on the map');
    assert(result.hasFirePopup, 'Fire hover opens a popup');
    assert(result.popupAboveIcons, 'Popup paints above the neighbouring map icons');
    assert(result.pointerEvents === 'none', 'Popup must not block the mouse on the next icon');
    assert(result.boneStillVisible, 'Little Foot icon stays laid out during the fire popup');
    assert(result.switchedToLittleFoot, 'Moving to the bone shows the Little Foot popup');
  });

  await test('A click on a map site opens the milestone it is linked to, otherwise the species card', async () => {
    await page.evaluate(() => { stopPlay(); closePinnedTip(); setTime(-20000); updateMap(); });
    const clickSite = async (name) => {
      const at = await page.evaluate(async (name) => {
        const map = window.__mapLibreMap;
        const site = SPECIES_DATA.flatMap(s => s.sites).find(s => s.name.startsWith(name));
        map.jumpTo({ center: [site.lng, site.lat], zoom: 4 });
        await new Promise(resolve => map.once('idle', resolve));
        const r = map.getContainer().getBoundingClientRect(), p = map.project([site.lng, site.lat]);
        return [r.left + p.x, r.top + p.y];
      }, name);
      await page.mouse.click(at[0], at[1]);
      await page.waitForTimeout(200);
      return page.evaluate(() => ({
        pinned: isCardPinned(),
        text: document.getElementById('band-tooltip').textContent,
        doi: !!document.querySelector('#event-evidence a[href^="https://doi.org/"]'),
        species: selectedSpecies && selectedSpecies.id,
        time: currentTime,
      }));
    };
    const linked = await clickSite('Shum Laka');
    assert(linked.pinned && /Shum Laka \(Cameroon\)/.test(linked.text), 'Shum Laka opens its milestone card, with the name of the site');
    assert(linked.doi, 'The card holds the cited article');
    assert(linked.time === -20000, `The needle does not move (${linked.time})`);
    await page.click('#band-tooltip .tip-species-link');
    const card = await page.evaluate(() => ({ pinned: isCardPinned(), species: selectedSpecies && selectedSpecies.id }));
    assert(!card.pinned && card.species === 'sapiens-africa-later', `The button opens the species card (${card.species})`);
    await page.evaluate(() => { selectedSpecies = null; });
    const plain = await clickSite('Gobero');
    assert(!plain.pinned && plain.species === 'sapiens-africa-later', `A site without a milestone opens the species card (${plain.species})`);
  });

  await test('Timeline event click creates an immediately pulsing MapLibre marker', async () => {
    const result = await page.evaluate(async () => {
      mapLibreEventMarkers.forEach(marker => marker.remove());
      mapLibreEventMarkers.clear();
      const markers = [...document.querySelectorAll('#events-band-track .event-marker')];
      const target = markers[markers.length - 1];
      if (!target) return { hasTimelineMarker: false };
      target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: 10, clientY: 10 }));
      await new Promise(resolve => setTimeout(resolve, 120));
      const mapMarker = document.querySelector('.maplibre-event-marker.event-map-marker-pulse');
      const inner = mapMarker && mapMarker.querySelector('.maplibre-event-marker-inner');
      return {
        hasTimelineMarker: true,
        hasMapMarker: !!mapMarker,
        outerInlineTransform: mapMarker ? mapMarker.style.transform : '',
        innerAnimation: inner ? getComputedStyle(inner).animationName : '',
      };
    });
    assert(result.hasTimelineMarker, 'Timeline event marker exists');
    assert(result.hasMapMarker, 'MapLibre event marker exists shortly after click');
    assert(String(result.outerInlineTransform).includes('translate'), 'MapLibre keeps marker positioning transform');
    assert(result.innerAnimation === 'eventMapMarkerPulse', 'Pulse animation runs on the internal marker element');
  });

  await browser.close();
  return errors;
}

if (require.main === module) {
  resetStats();
  console.log(`\n${BOLD}${CYAN}══════════════════════════════════════${RESET}`);
  console.log(`${BOLD}  HOMININES — MAPLIBRE TESTS${RESET}`);
  console.log(`${BOLD}${CYAN}══════════════════════════════════════${RESET}`);

  runMapLibreTests().then(errors => {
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

module.exports = { runMapLibreTests };
