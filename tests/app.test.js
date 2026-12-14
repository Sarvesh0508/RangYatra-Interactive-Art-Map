const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const rootDir = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(rootDir, 'styles.css'), 'utf8');
const app = fs.readFileSync(path.join(rootDir, 'app.js'), 'utf8');

function createHarness(options = {}) {
  const listeners = { document: {}, window: {} };
  const rafQueue = [];

  function makeClassList(initial = []) {
    const set = new Set(initial);
    return {
      add: (...cls) => cls.forEach(c => set.add(c)),
      remove: (...cls) => cls.forEach(c => set.delete(c)),
      toggle: (c, force) => {
        if (force === undefined) {
          if (set.has(c)) { set.delete(c); return false; }
          set.add(c); return true;
        }
        if (force) { set.add(c); return true; }
        set.delete(c); return false;
      },
      contains: c => set.has(c)
    };
  }

  function makeElement(tagName, attrs = {}, initialClasses = []) {
    const el = {
      tagName: tagName.toUpperCase(),
      attributes: { ...attrs },
      children: [],
      style: {},
      classList: makeClassList(initialClasses),
      value: attrs.value || '',
      title: attrs.title || '',
      textContent: '',
      _innerHTML: '',
      isConnected: true,
      _events: {},
      dataset: {},
      get className() { return Array.from(this._classes || []); },
      set className(val) {
        this._classes = String(val).split(/\s+/).filter(Boolean);
        this.classList = makeClassList(this._classes);
      },
      get innerHTML() { return this._innerHTML; },
      set innerHTML(val) {
        this._innerHTML = String(val);
        if (val === '') this.children = [];
        if (val.includes('class="name"')) {
          this._nameEl = makeElement('span', {}, ['name']);
          this._artEl = makeElement('span', {}, ['art']);
          this._stateEl = makeElement('span', {}, ['state']);
        }
      },
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attributes, k) ? this.attributes[k] : null; },
      appendChild(child) { this.children.push(child); return child; },
      addEventListener(type, fn) { (this._events[type] ||= []).push(fn); },
      dispatchEvent(type, eventObj = {}) {
        (this._events[type] || []).forEach(fn => fn({ target: this, preventDefault() {}, ...eventObj }));
      },
      click() { this.dispatchEvent('click'); },
      focus() { doc.activeElement = this; },
      getBoundingClientRect() {
        return { height: this.classList.contains('collapsed') ? 58 : 250, width: 1200, top: 0, left: 0 };
      },
      querySelector(sel) {
        if (sel === '.name') return this._nameEl || null;
        if (sel === '.art') return this._artEl || null;
        if (sel === '.state') return this._stateEl || null;
        return null;
      },
      scrollIntoView() {}
    };
    return el;
  }

  const filterNames = ['All', 'Painting', 'Sculpture', 'Architecture', 'Folk', 'Craft'];
  const filterBtns = filterNames.map((name, idx) => {
    const b = makeElement('button', { 'data-filter': name, 'aria-pressed': idx === 0 ? 'true' : 'false' }, idx === 0 ? ['filter', 'active'] : ['filter']);
    b.textContent = name;
    return b;
  });

  const ids = {
    siteHeader: makeElement('header', { id: 'siteHeader' }, ['collapsed']),
    headerToggle: makeElement('button', { id: 'headerToggle', 'aria-expanded': 'false', title: 'Expand header' }, ['header-toggle']),
    search: makeElement('input', { id: 'search', type: 'search' }, ['search']),
    filters: makeElement('div', { id: 'filters' }, ['filters']),
    resetMapBtn: makeElement('button', { id: 'resetMapBtn' }, ['reset-map']),
    count: makeElement('b', { id: 'count' }),
    stateCount: makeElement('b', { id: 'stateCount' }),
    featuredChips: makeElement('div', { id: 'featuredChips' }, ['featured-chips']),
    resultsStatus: makeElement('div', { id: 'resultsStatus' }, ['results-status']),
    locationList: makeElement('div', { id: 'locationList' }, ['location-list']),
    map: makeElement('main', { id: 'map' })
  };
  ids.headerToggle.textContent = '▼';

  const doc = {
    activeElement: null,
    documentElement: { style: { setProperty() {} } },
    body: makeElement('body'),
    getElementById: id => ids[id] || null,
    createElement: tag => makeElement(tag),
    querySelector: sel => {
      if (sel === '.filter[data-filter="All"]') return filterBtns[0];
      return null;
    },
    querySelectorAll: sel => {
      if (sel === '.filter' || sel === '.filter[data-filter]') return filterBtns;
      if (sel === '.rangyatra-cluster') return [];
      return [];
    },
    addEventListener(type, fn) { (listeners.document[type] ||= []).push(fn); }
  };
  doc.activeElement = doc.body;

  const addedMarkers = [];
  const mapEvents = {};
  let popupOpen = false;
  let lastView = null;
  const fetchCalls = [];
  let fetchImpl = async url => {
    fetchCalls.push(url);
    return { ok: false, json: async () => ({}) };
  };

  const mapStub = {
    _zoom: 5,
    _popup: null,
    setView(center, zoom) { this._zoom = zoom; lastView = { center, zoom, type: 'setView' }; return this; },
    flyTo(center, zoom) {
      this._zoom = zoom;
      lastView = { center, zoom, type: 'flyTo' };
      const handlers = (mapEvents.moveend || []).splice(0);
      handlers.forEach(fn => fn());
      return this;
    },
    getZoom() { return this._zoom; },
    invalidateSize() {},
    on(ev, fn) { (mapEvents[ev] ||= []).push(fn); },
    once(ev, fn) { (mapEvents[ev] ||= []).push(fn); },
    off(ev, fn) { mapEvents[ev] = (mapEvents[ev] || []).filter(f => f !== fn); },
    hasLayer(layer) { return Boolean(layer && popupOpen && layer === this._popup); },
    closePopup() {
      if (popupOpen) {
        const closing = this._popup;
        popupOpen = false;
        this._popup = null;
        if (closing) closing._map = null;
        (mapEvents.popupclose || []).forEach(fn => fn({}));
      }
    }
  };

  const clusterGroup = {
    layers: [],
    addTo() { return this; },
    clearLayers() { this.layers = []; },
    addLayer(m) { this.layers.push(m); },
    hasLayer(m) { return this.layers.includes(m); },
    zoomToShowLayer(m, cb) { cb(); },
    on() {}
  };

  const LStub = {
    map: () => mapStub,
    control: Object.assign(
      () => ({ onAdd: () => {}, addTo() { return this; } }),
      { zoom: () => ({ addTo() { return this; } }) }
    ),
    tileLayer: () => ({ addTo() { return this; } }),
    markerClusterGroup: () => clusterGroup,
    layerGroup: () => clusterGroup,
    divIcon: opts => opts,
    DomUtil: { create: (tag, cls) => makeElement(tag, {}, [cls]) },
    marker(coords, opts) {
      const markerEl = makeElement('div', { tabindex: '0', role: 'button' }, ['leaflet-marker-icon']);
      const popupObj = {
        options: {},
        _source: null,
        _map: null,
        _adjustPanCalls: 0,
        _el: null,
        getElement: () => popupObj._el,
        isOpen: () => Boolean(popupOpen && mapStub._popup === popupObj),
        _adjustPan() {
          if (!this._map) {
            throw new TypeError("Cannot read properties of null (reading '_panAnim')");
          }
          popupObj._adjustPanCalls += 1;
        }
      };
      const m = {
        coords,
        opts,
        _popupContent: '',
        bindPopup(content) { this._popupContent = content; return this; },
        setPopupContent(content) { this._popupContent = content; },
        getPopup() { return popupObj; },
        isPopupOpen() { return popupOpen && mapStub._popup === popupObj; },
        openPopup() {
          if (mapStub._popup && mapStub._popup !== popupObj) {
            mapStub.closePopup();
          }
          popupOpen = true;
          popupObj._source = m;
          popupObj._map = mapStub;
          mapStub._popup = popupObj;
          return this;
        },
        getElement: () => markerEl,
        on() {}
      };
      addedMarkers.push(m);
      return m;
    }
  };

  const scheduleRaf = fn => {
    if (options.deferRaf) {
      rafQueue.push(fn);
      return rafQueue.length;
    }
    return fn();
  };

  const win = {
    innerWidth: 1366,
    innerHeight: 768,
    scrollY: 0,
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame: scheduleRaf,
    addEventListener(type, fn) { (listeners.window[type] ||= []).push(fn); }
  };

  let nowMs = 1000;
  const FakeDate = Object.assign(function (...args) { return new Date(...args); }, Date, {
    now: () => nowMs
  });

  const sandbox = {
    window: win,
    document: doc,
    L: LStub,
    fetch: url => fetchImpl(url),
    Set,
    Map,
    URL,
    Date: FakeDate,
    Math,
    String,
    Object,
    Array,
    Promise,
    setTimeout: fn => { fn(); return 1; },
    requestAnimationFrame: scheduleRaf,
    console
  };
  vm.createContext(sandbox);
  vm.runInContext(app, sandbox);

  return {
    sandbox,
    ids,
    filterBtns,
    doc,
    win,
    clusterGroup,
    mapStub,
    addedMarkers,
    fetchCalls,
    flushRaf: () => {
      while (rafQueue.length > 0) {
        const fn = rafQueue.shift();
        fn();
      }
    },
    setFetchImpl: fn => {
      fetchImpl = async url => {
        fetchCalls.push(url);
        return fn(url);
      };
    },
    triggerPopupOpen: (marker, popupEl) => {
      const popupObj = marker.getPopup();
      popupObj._source = marker;
      popupObj._el = popupEl || null;
      (mapEvents.popupopen || []).forEach(fn => fn({ popup: popupObj }));
    },
    advanceTime: ms => { nowMs += ms; },
    getLastView: () => lastView,
    isPopupOpen: () => popupOpen,
    triggerDocKey: key => (listeners.document.keydown || []).forEach(fn => fn({ key })),
    triggerWindowScroll: y => {
      win.scrollY = y;
      (listeners.window.scroll || []).forEach(fn => fn());
    }
  };
}

test('separated app assets, deferred scripts, and no inline event handlers', () => {
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="https:\/\/unpkg\.com\/leaflet@1\.9\.4\/dist\/leaflet\.js" defer/);
  assert.match(html, /src="https:\/\/unpkg\.com\/leaflet\.markercluster@1\.5\.3\/dist\/leaflet\.markercluster\.js" defer/);
  assert.match(html, /src="app\.js" defer/);
  assert.doesNotMatch(html, /<style\b/i);
  assert.doesNotMatch(html, /\son(click|input|change|error)=/i);
  assert.doesNotMatch(app, /\sonerror=/i);
});

test('no recognizable API credentials in app source', () => {
  assert.doesNotMatch(html + app, /AIza[0-9A-Za-z_-]{30,}|gh[pousr]_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,}/);
});

test('all 16 locations have valid metadata, Indian coordinates, and distinct categories', () => {
  const { sandbox } = createHarness();
  const places = vm.runInContext('places', sandbox);
  assert.equal(places.length, 16);
  const validCategories = new Set(['Painting', 'Sculpture', 'Architecture', 'Folk', 'Craft']);
  const names = new Set();
  for (const p of places) {
    assert.ok(p.name && !names.has(p.name), `Duplicate or missing name: ${p.name}`);
    names.add(p.name);
    assert.ok(validCategories.has(p.category), `Invalid category on ${p.name}: ${p.category}`);
    assert.ok(p.lat >= 6 && p.lat <= 38, `Latitude out of India bounds on ${p.name}: ${p.lat}`);
    assert.ok(p.lng >= 68 && p.lng <= 98, `Longitude out of India bounds on ${p.name}: ${p.lng}`);
    assert.ok(p.state && p.art && p.era && p.wiki && p.icon && p.desc.length > 80, `Incomplete record: ${p.name}`);
  }
  const srinagar = places.find(p => p.name === 'Srinagar');
  assert.equal(srinagar.wiki, 'Kashmir_papier-mâché');
});

test('search handles exact, case-insensitive, trimmed, empty, and invalid queries in sync', () => {
  const { ids, clusterGroup } = createHarness();

  const cases = [
    ['Ajanta', 1, 1, 'Ajanta Caves'],
    ['Ellora', 1, 1, 'Ellora Caves'],
    ['Tamil Nadu', 1, 1, 'Thanjavur'],
    ['Rajasthan', 1, 1, 'Jaipur'],
    ['  Ajanta  ', 1, 1, 'Ajanta Caves'],
    ['TAMIL NADU', 1, 1, 'Thanjavur'],
    ['rajasthan', 1, 1, 'Jaipur'],
    ['', 16, 11, null]
  ];

  for (const [query, expectedCount, expectedStates, expectedName] of cases) {
    ids.search.value = query;
    ids.search.dispatchEvent('input');
    assert.equal(clusterGroup.layers.length, expectedCount, `Markers mismatch for "${query}"`);
    assert.equal(ids.count.textContent, String(expectedCount), `Count mismatch for "${query}"`);
    assert.equal(ids.stateCount.textContent, String(expectedStates), `State count mismatch for "${query}"`);
    const cards = ids.locationList.children.filter(c => c.classList.contains('place'));
    assert.equal(cards.length, expectedCount, `Cards mismatch for "${query}"`);
    if (expectedName) {
      assert.ok(cards[0].querySelector('.name').textContent.includes(expectedName));
    }
  }

  // Invalid search renders helpful empty-state message + reset button
  ids.search.value = 'AtlantisXYZ';
  ids.search.dispatchEvent('input');
  assert.equal(clusterGroup.layers.length, 0);
  assert.equal(ids.count.textContent, '0');
  assert.equal(ids.stateCount.textContent, '0');
  const emptyBox = ids.locationList.children.find(c => c.classList.contains('empty-state'));
  assert.ok(emptyBox, 'Empty state element should render');
  assert.match(ids.resultsStatus.textContent, /No locations match/i);

  // Clicking empty-state reset button restores all 16 locations
  const resetBtn = emptyBox.children.find(c => c.classList.contains('empty-reset'));
  assert.ok(resetBtn, 'Reset button inside empty state should exist');
  resetBtn.click();
  assert.equal(ids.search.value, '');
  assert.equal(clusterGroup.layers.length, 16);
  assert.equal(ids.count.textContent, '16');
  assert.equal(ids.stateCount.textContent, '11');
});

test('category filters and mixed search + category filters work accurately across repeated switches', () => {
  const { ids, filterBtns, clusterGroup } = createHarness();
  const expectedByCategory = {
    All: [16, 11],
    Painting: [5, 5],
    Sculpture: [3, 2],
    Architecture: [3, 3],
    Folk: [3, 3],
    Craft: [2, 2]
  };

  for (const btn of filterBtns) {
    const cat = btn.getAttribute('data-filter');
    btn.click();
    const [expCount, expStates] = expectedByCategory[cat];
    assert.equal(clusterGroup.layers.length, expCount, `Markers for ${cat}`);
    assert.equal(ids.count.textContent, String(expCount), `Count for ${cat}`);
    assert.equal(ids.stateCount.textContent, String(expStates), `States for ${cat}`);
    for (const other of filterBtns) {
      assert.equal(other.getAttribute('aria-pressed'), other === btn ? 'true' : 'false');
    }
  }

  // Mixed search + category
  ids.search.value = 'Ajanta';
  filterBtns.find(b => b.getAttribute('data-filter') === 'Painting').click();
  assert.equal(clusterGroup.layers.length, 1);
  assert.equal(ids.count.textContent, '1');

  filterBtns.find(b => b.getAttribute('data-filter') === 'Craft').click();
  assert.equal(clusterGroup.layers.length, 0);
  assert.equal(ids.count.textContent, '0');
  assert.equal(ids.stateCount.textContent, '0');
  assert.ok(ids.locationList.children.some(c => c.classList.contains('empty-state')));

  // Reset back to All
  ids.search.value = '';
  filterBtns[0].click();
  assert.equal(clusterGroup.layers.length, 16);
});

test('clicking featured chips and cards focuses unclustered zoom >= 8 and opens popup; Escape closes popup', () => {
  const { ids, getLastView, isPopupOpen, triggerDocKey } = createHarness();
  const featuredBtns = ids.featuredChips.children;
  assert.equal(featuredBtns.length, 5);
  featuredBtns[0].click(); // Ajanta Caves
  assert.ok(getLastView().zoom >= 8, `Expected zoom >= 8 so clustered pairs open, got ${getLastView().zoom}`);
  assert.equal(isPopupOpen(), true);

  triggerDocKey('Escape');
  assert.equal(isPopupOpen(), false);
});

test('header toggle, scroll collapse, scroll back to top, and scrolled toggle work consistently', () => {
  const { ids, triggerWindowScroll, advanceTime } = createHarness();
  assert.equal(ids.siteHeader.classList.contains('collapsed'), true);
  assert.equal(ids.headerToggle.getAttribute('aria-expanded'), 'false');
  assert.equal(ids.headerToggle.textContent, '▼');

  // Expand at top
  ids.headerToggle.click();
  assert.equal(ids.siteHeader.classList.contains('collapsed'), false);
  assert.equal(ids.headerToggle.getAttribute('aria-expanded'), 'true');
  assert.equal(ids.headerToggle.textContent, '▲');

  // Scroll event right after toggle (within 450ms layout-shift guard) should not collapse header
  triggerWindowScroll(90);
  assert.equal(ids.siteHeader.classList.contains('collapsed'), false);

  // Scroll down after guard expires -> auto-collapse
  advanceTime(500);
  triggerWindowScroll(180);
  assert.equal(ids.siteHeader.classList.contains('collapsed'), true);
  assert.equal(ids.headerToggle.getAttribute('aria-expanded'), 'false');
  assert.equal(ids.headerToggle.textContent, '▼');

  // Scroll back to top -> restores expanded header when auto-collapsed by scroll
  triggerWindowScroll(0);
  assert.equal(ids.siteHeader.classList.contains('collapsed'), false);
  assert.equal(ids.headerToggle.getAttribute('aria-expanded'), 'true');

  // Scroll down again, then toggle manually while scrolled down
  triggerWindowScroll(180);
  assert.equal(ids.siteHeader.classList.contains('collapsed'), true);
  ids.headerToggle.click();
  assert.equal(ids.siteHeader.classList.contains('collapsed'), false);
  assert.equal(ids.headerToggle.getAttribute('aria-expanded'), 'true');
});

test('HTML escaping and URL sanitization prevent XSS in popup rendering', () => {
  const { sandbox } = createHarness();
  const rendered = sandbox.popup({
    name: '<script>alert(1)</script>',
    category: 'Painting',
    state: 'Test',
    art: 'Test',
    desc: '<img src=x onerror=alert(1)>',
    era: 'Now',
    icon: '☸',
    image: 'https://example.com/a.jpg" onclick="alert(1)',
    imageCredit: '<b>Credit</b>'
  });
  assert.doesNotMatch(rendered, /<script>/i);
  assert.doesNotMatch(rendered, /" onclick="/i);
  assert.match(rendered, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);

  const unsafeProto = sandbox.popup({
    name: 'Test',
    category: 'Painting',
    state: 'Test',
    art: 'Test',
    desc: 'Desc',
    era: 'Now',
    icon: '☸',
    image: 'javascript:alert(1)',
    imageCredit: ''
  });
  assert.doesNotMatch(unsafeProto, /javascript:/i);
  assert.match(unsafeProto, /photo-fallback/);
});

test('accessibility structural requirements in HTML and CSS', () => {
  assert.match(html, /<label[^>]+for="search"/);
  const filterButtons = html.match(/<button\b[^>]*class="filter[^"]*"[^>]*>/g) || [];
  assert.equal(filterButtons.length, 6);
  for (const btn of filterButtons) {
    assert.match(btn, /aria-pressed="(true|false)"/, `Missing aria-pressed on ${btn}`);
  }
  assert.match(html, /<main id="map" aria-label="[^"]+"/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\.rangyatra-cluster/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(css, /\.tag\.featured-tag\{[^}]*background:\s*var\(--gold\)/);
  assert.doesNotMatch(css, /\.credit\{[^}]*color:\s*#88776b/);
  assert.match(app, /Architecture:\s*"#875812"/);
  assert.match(css, /\.pin-architecture,\.legend-dot-architecture\{background:#875812\}/);
});

test('security hardening: SRI hashes on unpkg assets and vercel.json security headers', () => {
  const unpkgTags = html.match(/<(link|script)\b[^>]*https:\/\/unpkg\.com\/[^>]*>/g) || [];
  assert.equal(unpkgTags.length, 5);
  for (const tag of unpkgTags) {
    assert.match(tag, /\bintegrity="sha384-[A-Za-z0-9+/=]+"/, `Missing SHA-384 SRI on ${tag}`);
    assert.match(tag, /\bcrossorigin="anonymous"/, `Missing crossorigin="anonymous" on ${tag}`);
  }

  const vercelConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
  const globalRule = vercelConfig.headers.find(h => h.source === '/(.*)');
  assert.ok(globalRule, 'Missing global /(.*) header rule in vercel.json');
  const headerMap = Object.fromEntries(globalRule.headers.map(h => [h.key.toLowerCase(), h.value]));
  assert.match(headerMap['content-security-policy'], /default-src 'self'/);
  assert.match(headerMap['content-security-policy'], /frame-ancestors 'none'/);
  assert.match(headerMap['content-security-policy'], /object-src 'none'/);
  assert.equal(headerMap['x-content-type-options'], 'nosniff');
  assert.equal(headerMap['x-frame-options'], 'DENY');
  assert.ok(headerMap['referrer-policy']);
  assert.ok(headerMap['permissions-policy']);
});

test('keyboard Space activation on markers and cluster button semantics', () => {
  const { sandbox, addedMarkers } = createHarness();
  const marker = addedMarkers[0];
  let firedClick = false;
  marker.fire = ev => { if (ev === 'click') firedClick = true; };

  // Trigger marker 'add' event by capturing registered listeners via harness or testing labelClusterMarkers
  const clusterEl = {
    textContent: '2',
    attributes: {},
    dataset: {},
    _events: {},
    setAttribute(k, v) { this.attributes[k] = String(v); },
    hasAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attributes, k); },
    addEventListener(type, fn) { (this._events[type] ||= []).push(fn); },
    click() { this._clicked = true; }
  };
  const origQsa = sandbox.document.querySelectorAll;
  sandbox.document.querySelectorAll = sel => (sel === '.rangyatra-cluster' ? [clusterEl] : origQsa(sel));
  sandbox.labelClusterMarkers();
  assert.equal(clusterEl.attributes.role, 'button');
  assert.equal(clusterEl.attributes.tabindex, '0');
  assert.match(clusterEl.attributes['aria-label'], /2 art locations/);
  let prevented = false;
  clusterEl._events.keydown.forEach(fn => fn({ key: ' ', preventDefault() { prevented = true; } }));
  assert.equal(prevented, true);
  assert.equal(clusterEl._clicked, true);
  assert.equal(firedClick, false);
});

test('image URL selection prefers thumbnails, uses 500px Commons thumbs, and fixes 5 art-tradition slugs', () => {
  const { sandbox } = createHarness();
  const places = vm.runInContext('places', sandbox);

  const expectedSlugs = {
    Jaipur: 'Rajput_painting',
    Kutch: 'Rogan_painting',
    Kolkata: 'Bengal_School_of_Art',
    Mysuru: 'Mysore_painting',
    Puri: 'Pattachitra',
    Srinagar: 'Kashmir_papier-mâché'
  };
  for (const [name, expectedWiki] of Object.entries(expectedSlugs)) {
    const place = places.find(p => p.name === name);
    assert.ok(place, `Missing place ${name}`);
    assert.equal(place.wiki, expectedWiki, `Unexpected wiki slug for ${name}`);
  }

  // Thumbnail preferred over originalimage
  assert.equal(
    sandbox.selectSummaryImage({
      thumbnail: { source: 'https://thumb.wikimedia.org/330px-test.jpg', width: 330, height: 240 },
      originalimage: { source: 'https://upload.wikimedia.org/full-test.jpg', width: 4000, height: 3000 }
    }),
    'https://thumb.wikimedia.org/330px-test.jpg'
  );
  // Multi-megabyte/oversized originalimage without thumbnail is rejected safely (returns "")
  assert.equal(
    sandbox.selectSummaryImage({
      originalimage: { source: 'https://upload.wikimedia.org/huge-only.jpg', width: 2848, height: 4288 }
    }),
    ''
  );
  // Originalimage without known dimensions is also rejected safely
  assert.equal(
    sandbox.selectSummaryImage({
      originalimage: { source: 'https://upload.wikimedia.org/unknown-size.jpg' }
    }),
    ''
  );
  // Small originalimage (<= 800x800) is accepted if thumbnail is absent
  assert.equal(
    sandbox.selectSummaryImage({
      originalimage: { source: 'https://upload.wikimedia.org/small-only.jpg', width: 500, height: 400 }
    }),
    'https://upload.wikimedia.org/small-only.jpg'
  );
  assert.equal(sandbox.selectSummaryImage({}), '');

  // Popup img includes loading="lazy"
  const rendered = sandbox.popup({
    name: 'Jaipur',
    category: 'Painting',
    state: 'Rajasthan',
    art: 'Rajasthani miniature painting',
    desc: 'Desc',
    era: 'Medieval',
    icon: '❈',
    image: 'https://thumb.wikimedia.org/330px-Shahadin_001.jpg',
    imageCredit: 'Wikipedia — Rajput painting'
  });
  assert.match(rendered, /loading="lazy"/);
});

test('lazy loading defers photo fetches until popupopen, deduplicates in-flight calls, and updates open popup', async () => {
  const { sandbox, mapStub, addedMarkers, fetchCalls, setFetchImpl, triggerPopupOpen } = createHarness();

  // Startup must not trigger any photo fetches
  assert.equal(fetchCalls.length, 0);

  let resolveFetch;
  setFetchImpl(url => new Promise(resolve => {
    resolveFetch = () => resolve({
      ok: true,
      json: async () => ({
        title: 'Rajput painting',
        thumbnail: { source: 'https://thumb.wikimedia.org/330px-Shahadin_001.jpg' },
        originalimage: { source: 'https://upload.wikimedia.org/Shahadin_001.jpg' }
      })
    });
  }));

  const jaipurMarker = addedMarkers.find(m => m._place.name === 'Jaipur');
  assert.ok(jaipurMarker);

  function makePopupDom(marker, imgComplete = false, imgNaturalWidth = 0) {
    const imgEl = {
      complete: imgComplete,
      naturalWidth: imgNaturalWidth,
      dataset: {},
      _events: {},
      addEventListener(type, fn) { (this._events[type] ||= []).push(fn); },
      removeEventListener(type, fn) {
        this._events[type] = (this._events[type] || []).filter(f => f !== fn);
      },
      dispatchEvent(type) { (this._events[type] || []).forEach(fn => fn()); }
    };
    const photoContainer = {
      classList: {
        _set: new Set(['popup-photo']),
        add(c) { this._set.add(c); },
        contains(c) { return this._set.has(c); }
      },
      innerHTML: ''
    };
    const creditEl = { textContent: 'Text: original' };
    const popupRoot = { getAttribute: attr => (attr === 'data-place-name' ? marker._place.name : null) };
    return {
      imgEl,
      photoContainer,
      creditEl,
      querySelector(sel) {
        if (sel === '.popup') return popupRoot;
        if (sel === '.popup-photo') return photoContainer;
        if (sel === '.popup-photo img') return marker._place.image ? imgEl : null;
        if (sel === '.popup-credit') return creditEl;
        if (sel === '.leaflet-popup-close-button') return null;
        return null;
      }
    };
  }

  let setContentCalls = 0;
  const origSetPopupContent = jaipurMarker.setPopupContent.bind(jaipurMarker);
  jaipurMarker.setPopupContent = content => {
    setContentCalls += 1;
    return origSetPopupContent(content);
  };

  jaipurMarker.openPopup();
  const popupDom = makePopupDom(jaipurMarker);
  triggerPopupOpen(jaipurMarker, popupDom);

  // Close and reopen while fetch is still in-flight -> must not duplicate fetch or setPopupContent
  jaipurMarker.getPopup()._el = null;
  mapStub.closePopup();
  jaipurMarker.openPopup();
  triggerPopupOpen(jaipurMarker, popupDom);
  assert.equal(fetchCalls.length, 1);
  assert.match(fetchCalls[0], /Rajput_painting$/);

  resolveFetch();
  await new Promise(r => setTimeout(r, 0));

  assert.equal(setContentCalls, 1);
  assert.equal(jaipurMarker._place.image, 'https://thumb.wikimedia.org/330px-Shahadin_001.jpg');
  assert.match(jaipurMarker._popupContent, /330px-Shahadin_001\.jpg/);
  assert.equal(popupDom.imgEl.dataset.boundPhotoHandlers, 'true');

  // Triggering img load adjusts popup pan and cleans up listeners
  const panBefore = jaipurMarker.getPopup()._adjustPanCalls;
  popupDom.imgEl.dispatchEvent('load');
  assert.equal(jaipurMarker.getPopup()._adjustPanCalls, panBefore + 1);
  assert.equal((popupDom.imgEl._events.load || []).length, 0);
  assert.equal((popupDom.imgEl._events.error || []).length, 0);

  // Reopening cached marker must not fetch again
  triggerPopupOpen(jaipurMarker, popupDom);
  assert.equal(fetchCalls.length, 1);

  // Ellora uses Commons 500px thumbnail request only when opened
  setFetchImpl(async url => ({
    ok: true,
    json: async () => ({
      query: {
        pages: {
          1: {
            title: 'File:Ellora Caves, India, Pillars at Kailasa Temple.jpg',
            imageinfo: [{
              thumburl: 'https://thumb.wikimedia.org/500px-Ellora.jpg',
              url: 'https://upload.wikimedia.org/Ellora-full.jpg'
            }]
          }
        }
      }
    })
  }));
  const elloraMarker = addedMarkers.find(m => m._place.name === 'Ellora Caves');
  elloraMarker.openPopup();
  const elloraDom = makePopupDom(elloraMarker);
  triggerPopupOpen(elloraMarker, elloraDom);
  await new Promise(r => setTimeout(r, 0));
  assert.equal(fetchCalls.length, 2);
  assert.match(fetchCalls[1], /iiurlwidth=500/);
  assert.equal(elloraMarker._place.image, 'https://thumb.wikimedia.org/500px-Ellora.jpg');
});

test('image fetch failures and img load errors fall back gracefully and sync popup state', async () => {
  const { addedMarkers, fetchCalls, setFetchImpl, triggerPopupOpen } = createHarness();

  // Case 1: Network/API failure keeps fallback and allows retry later
  setFetchImpl(async () => { throw new Error('Network offline'); });
  const puriMarker = addedMarkers.find(m => m._place.name === 'Puri');
  puriMarker.openPopup();
  triggerPopupOpen(puriMarker, {
    querySelector: sel => (sel === '.popup' ? { getAttribute: () => 'Puri' } : null)
  });
  await new Promise(r => setTimeout(r, 0));
  assert.equal(puriMarker._place.image, undefined);
  assert.equal(puriMarker._place._photoStatus, 'error');
  assert.match(puriMarker._popupContent, /photo-fallback/);

  // Retry succeeds once network recovers
  setFetchImpl(async () => ({
    ok: true,
    json: async () => ({
      title: 'Pattachitra',
      thumbnail: { source: 'https://thumb.wikimedia.org/330px-Pattachitra.jpg' }
    })
  }));
  triggerPopupOpen(puriMarker, {
    querySelector: sel => (sel === '.popup' ? { getAttribute: () => 'Puri' } : null)
  });
  await new Promise(r => setTimeout(r, 0));
  assert.equal(fetchCalls.length, 2);
  assert.equal(puriMarker._place.image, 'https://thumb.wikimedia.org/330px-Pattachitra.jpg');

  // Case 2: <img> fails to load after metadata succeeded -> switches open popup & cached content to fallback
  const imgEl = {
    complete: false,
    naturalWidth: 0,
    dataset: {},
    _events: {},
    addEventListener(type, fn) { (this._events[type] ||= []).push(fn); },
    dispatchEvent(type) { (this._events[type] || []).forEach(fn => fn()); }
  };
  const photoContainer = {
    classList: {
      _set: new Set(['popup-photo']),
      add(c) { this._set.add(c); },
      contains(c) { return this._set.has(c); }
    },
    innerHTML: '<img src="broken">'
  };
  const creditEl = { textContent: 'Photo & text: Wikipedia — Pattachitra' };
  const openDom = {
    querySelector(sel) {
      if (sel === '.popup') return { getAttribute: () => 'Puri' };
      if (sel === '.popup-photo') return photoContainer;
      if (sel === '.popup-photo img') return imgEl;
      if (sel === '.popup-credit') return creditEl;
      return null;
    }
  };
  triggerPopupOpen(puriMarker, openDom);
  imgEl.dispatchEvent('error');

  assert.equal(photoContainer.classList.contains('photo-fallback'), true);
  assert.match(photoContainer.innerHTML, /aria-hidden="true"/);
  assert.equal(creditEl.textContent, 'Text: original');
  assert.equal(puriMarker._place.image, '');
  assert.equal(puriMarker._place._photoStatus, 'failed');
  assert.match(puriMarker._popupContent, /photo-fallback/);
  assert.doesNotMatch(puriMarker._popupContent, /<img\b/i);
});

test('popup lifecycle guards _adjustPan when popup closes before rAF or image load executes', async () => {
  const { mapStub, addedMarkers, fetchCalls, setFetchImpl, triggerPopupOpen, flushRaf } = createHarness({ deferRaf: true });

  let resolveFetch;
  setFetchImpl(() => new Promise(resolve => {
    resolveFetch = () => resolve({
      ok: true,
      json: async () => ({
        title: 'Khajuraho Group of Monuments',
        thumbnail: { source: 'https://thumb.wikimedia.org/330px-Khajuraho.jpg', width: 330, height: 230 }
      })
    });
  }));

  function makePopupDom(marker) {
    const imgEl = {
      complete: false,
      naturalWidth: 0,
      dataset: {},
      _events: {},
      addEventListener(type, fn) { (this._events[type] ||= []).push(fn); },
      removeEventListener(type, fn) {
        this._events[type] = (this._events[type] || []).filter(f => f !== fn);
      },
      dispatchEvent(type) { (this._events[type] || []).forEach(fn => fn()); }
    };
    const popupRoot = { getAttribute: attr => (attr === 'data-place-name' ? marker._place.name : null) };
    return {
      imgEl,
      querySelector(sel) {
        if (sel === '.popup') return popupRoot;
        if (sel === '.popup-photo img') return marker._place.image ? imgEl : null;
        if (sel === '.leaflet-popup-close-button') return null;
        return null;
      }
    };
  }

  const khajurahoMarker = addedMarkers.find(m => m._place.name === 'Khajuraho');
  let setContentCalls = 0;
  const origSetPopupContent = khajurahoMarker.setPopupContent.bind(khajurahoMarker);
  khajurahoMarker.setPopupContent = content => {
    setContentCalls += 1;
    return origSetPopupContent(content);
  };

  // 1. Popup closes BEFORE popupopen rAF executes -> must not call _adjustPan or throw _panAnim TypeError
  khajurahoMarker.openPopup();
  const dom1 = makePopupDom(khajurahoMarker);
  triggerPopupOpen(khajurahoMarker, dom1);
  mapStub.closePopup();
  assert.doesNotThrow(() => flushRaf());
  assert.equal(khajurahoMarker.getPopup()._adjustPanCalls, 0);

  // 2. Popup reopens while in-flight, resolves, then closes BEFORE ensureMarkerPhoto rAF and img load fire
  khajurahoMarker.openPopup();
  const dom2 = makePopupDom(khajurahoMarker);
  triggerPopupOpen(khajurahoMarker, dom2);
  assert.equal(fetchCalls.length, 1);
  resolveFetch();
  await new Promise(r => setTimeout(r, 0));
  assert.equal(setContentCalls, 1);

  // Close popup while ensureMarkerPhoto rAF and img load are pending
  mapStub.closePopup();
  assert.doesNotThrow(() => flushRaf());
  assert.doesNotThrow(() => dom2.imgEl.dispatchEvent('load'));
  assert.equal(khajurahoMarker.getPopup()._adjustPanCalls, 0);

  // 3. Popup remains open and image loads normally -> _adjustPan executes cleanly
  khajurahoMarker.openPopup();
  const dom3 = makePopupDom(khajurahoMarker);
  triggerPopupOpen(khajurahoMarker, dom3);
  flushRaf();
  const panBeforeLoad = khajurahoMarker.getPopup()._adjustPanCalls;
  assert.ok(panBeforeLoad >= 1);
  dom3.imgEl.dispatchEvent('load');
  assert.equal(khajurahoMarker.getPopup()._adjustPanCalls, panBeforeLoad + 1);
});
