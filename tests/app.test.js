const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const rootDir = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(rootDir, 'styles.css'), 'utf8');
const app = fs.readFileSync(path.join(rootDir, 'app.js'), 'utf8');

function createHarness() {
  const listeners = { document: {}, window: {} };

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
    hasLayer(layer) { return layer && popupOpen; },
    closePopup() {
      if (popupOpen) {
        popupOpen = false;
        this._popup = null;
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
      const popupObj = { options: {}, getElement: () => null, _adjustPan() {} };
      const m = {
        coords,
        opts,
        _popupContent: '',
        bindPopup(content) { this._popupContent = content; return this; },
        setPopupContent(content) { this._popupContent = content; },
        openPopup() {
          popupOpen = true;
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

  const win = {
    innerWidth: 1366,
    innerHeight: 768,
    scrollY: 0,
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame: fn => fn(),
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
    fetch: async () => ({ ok: false, json: async () => ({}) }),
    Set,
    URL,
    Date: FakeDate,
    Math,
    String,
    Object,
    Array,
    setTimeout: fn => { fn(); return 1; },
    requestAnimationFrame: fn => fn(),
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
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(css, /\.tag\.featured-tag\{[^}]*background:\s*var\(--gold\)/);
  assert.doesNotMatch(css, /\.credit\{[^}]*color:\s*#88776b/);
});
