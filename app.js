const places = [
  {
    name:"Ajanta Caves", lat:20.552, lng:75.703, state:"Maharashtra",
    art:"Buddhist murals & cave art", category:"Painting",
    wiki:"Ajanta_Caves",
    icon:"☸", era:"c. 2nd century BCE – 6th century CE", featured:true,
    desc:"Carved into a horseshoe-shaped gorge above the Waghora river, Ajanta's 30 rock-cut caves were excavated in two main phases and later abandoned and forgotten until an 1819 British hunting party rediscovered them. The caves are celebrated for narrative murals depicting the Jataka tales of the Buddha's past lives, alongside sculpture and monastery architecture that together offer one of the richest surviving records of ancient Indian painting."
  },
  {
    name:"Ellora Caves", lat:20.026, lng:75.179, state:"Maharashtra",
    art:"Rock-cut architecture", category:"Architecture",
    wiki:"Ellora_Caves",
    icon:"◈", era:"c. 6th – 10th century CE", featured:true,
    desc:"Ellora's 34 caves were carved side by side along a 2 km basalt cliff face and, remarkably, bring Buddhist, Hindu and Jain monuments together at a single site — evidence of the religious tolerance of the ruling dynasties who sponsored them. Its centrepiece, the Kailasa Temple, was hewn top-down from a single rock outcrop and remains one of the largest monolithic structures on earth, showcasing the extraordinary range of India's rock-cut craftsmanship."
  },
  {
    name:"Thanjavur", lat:10.787, lng:79.137, state:"Tamil Nadu",
    art:"Chola bronze & temple art", category:"Sculpture",
    wiki:"Brihadeeswarar_Temple",
    icon:"ॐ", era:"Chola period and later traditions",
    desc:"Built by Raja Raja Chola I and completed around 1010 CE, the Brihadisvara Temple anchors Thanjavur as the capital of Chola temple culture. The city is equally famous for its lost-wax bronze sculptures — especially the dancing Nataraja form of Shiva — and later gave its name to Thanjavur painting, a richly gilded devotional style using gold foil and gemstone inlay."
  },
  {
    name:"Khajuraho", lat:24.831, lng:79.919, state:"Madhya Pradesh",
    art:"Temple sculpture", category:"Sculpture",
    wiki:"Khajuraho_Group_of_Monuments",
    icon:"✦", era:"c. 950 – 1050 CE", featured:true,
    desc:"Built by the Chandela dynasty, the Khajuraho group once numbered around 85 temples, of which about 25 survive today spread across three enclosures. The temples are known worldwide for richly carved surfaces depicting divine figures, celestial dancers, musicians and scenes of everyday and courtly life, executed with a fluid, almost sculptural sense of movement rare in stone."
  },
  {
    name:"Mithila", lat:26.35, lng:86.07, state:"Bihar",
    art:"Madhubani / Mithila painting", category:"Folk",
    wiki:"Madhubani_art",
    icon:"✺", era:"Traditional living art, revived after 1966",
    desc:"Traditionally painted by women on the mud walls of homes to mark festivals, weddings and rituals, Madhubani (or Mithila) painting is known for symbolic motifs, double-line borders and dense decorative patterns. A severe drought in 1966 led artists to shift the tradition onto paper and cloth for sale, which carried Mithila art from village walls to galleries worldwide."
  },
  {
    name:"Warli Region", lat:19.8, lng:73.0, state:"Maharashtra",
    art:"Warli painting", category:"Folk",
    wiki:"Warli_painting",
    icon:"△", era:"Indigenous living tradition, c. 2500 BCE roots",
    desc:"Practised by the Warli tribal community of the Sahyadri hills, this monochrome tradition uses only white rice-paste pigment on mud-red walls, built from basic geometric forms — circles, triangles and squares — to portray community life, agriculture, hunting, dance and ritual scenes, with roots that some scholars trace back thousands of years."
  },
  {
    name:"Puri", lat:19.813, lng:85.831, state:"Odisha",
    art:"Pattachitra painting", category:"Painting",
    wiki:"Pattachitra",
    icon:"◉", era:"Traditional Odisha art, c. 12th century onward",
    desc:"Centred on the Jagannath Temple, Puri is home to Pattachitra — cloth-based scroll painting made with natural pigments on canvas stiffened with tamarind-seed paste. Artists render religious narratives, especially the legends of Jagannath, Krishna and Radha, in bold outlines and flat, jewel-toned colour, a style closely tied to the temple's ritual and festival calendar."
  },
  {
    name:"Jaipur", lat:26.912, lng:75.787, state:"Rajasthan",
    art:"Rajasthani miniature painting", category:"Painting",
    wiki:"Rajput_painting",
    icon:"❈", era:"Medieval and early-modern courts, c. 16th – 19th century",
    desc:"Founded in 1727 by Sawai Jai Singh II, Jaipur became a major seat of Rajput court patronage, developing a miniature painting style distinct from neighbouring Mewar and Marwar schools. Artists depicted courtly ceremony, hunting expeditions, religious devotion and portraiture in fine detail, often on paper prepared with a burnished, ivory-smooth surface."
  },
  {
    name:"Kangra", lat:32.10, lng:76.27, state:"Himachal Pradesh",
    art:"Kangra miniature painting", category:"Painting",
    wiki:"Kangra_painting",
    icon:"❀", era:"18th – 19th century",
    desc:"Flourishing under the patronage of Raja Sansar Chand in the late 18th century, Kangra painting grew out of the Pahari schools of the Himalayan foothills. It is admired for delicate lines, cool naturalistic palettes and lyrical landscapes, most famously in poetic depictions of Krishna and Radha inspired by the Gita Govinda and Bhagavata Purana."
  },
  {
    name:"Kutch", lat:23.73, lng:69.86, state:"Gujarat",
    art:"Rogan & textile traditions", category:"Craft",
    wiki:"Rogan_painting",
    icon:"✹", era:"Living craft tradition, 300+ years old",
    desc:"Kutch is renowned for a cluster of distinctive textile and surface-art traditions kept alive by a handful of family workshops, most notably Rogan painting — a technique using thick, castor-oil-based paint drawn freehand or stamped onto cloth in elaborate floral and geometric designs, alongside the region's celebrated embroidery, bandhani tie-dye and block printing."
  },
  {
    name:"Srinagar", lat:34.0837, lng:74.7973, state:"Jammu & Kashmir",
    art:"Kashmiri decorative arts", category:"Craft",
    wiki:"Kashmir_papier-mâché",
    icon:"❉", era:"Long regional tradition, flourished under Sultanate patronage",
    desc:"Set beside Dal Lake, Srinagar carries a decorative-art heritage shaped by Persian and Central Asian influence introduced under 14th-century Sultanate rule. Its craftspeople are known for intricate papier-mâché with hand-painted floral motifs, fine walnut-wood carving, pashmina and silk weaving, and elaborate carpet and shawl embroidery."
  },
  {
    name:"Kolkata", lat:22.5726, lng:88.3639, state:"West Bengal",
    art:"Bengal folk & modern art movements", category:"Folk",
    wiki:"Bengal_School_of_Art",
    icon:"✎", era:"19th – 20th century onward",
    desc:"As capital of British India until 1911, Kolkata became the crucible of the Bengal School of Art in the early 20th century, led by figures such as Abanindranath Tagore who sought a modern Indian idiom distinct from colonial academic realism. The city's wider visual culture also includes the older folk tradition of Kalighat painting, made by local artists for pilgrims near the Kalighat temple."
  },
  {
    name:"Hampi", lat:15.335, lng:76.46, state:"Karnataka",
    art:"Vijayanagara temple architecture and sculpture", category:"Architecture",
    wiki:"Hampi",
    icon:"⛛", era:"c. 14th – 16th century CE", featured:true,
    desc:"Hampi was the fortified capital of the Vijayanagara Empire, one of medieval India's largest and wealthiest kingdoms, until its sack in 1565. Spread across a boulder-strewn landscape on the Tungabhadra river, its ruins include the towering gopurams of the Virupaksha Temple, the ornate Vittala Temple with its musical stone pillars and iconic stone chariot, royal enclosures and elaborate stepped tanks — a UNESCO World Heritage Site since 1986."
  },
  {
    name:"Bhubaneswar", lat:20.2383, lng:85.8336, state:"Odisha",
    art:"Kalinga temple architecture and sculpture", category:"Architecture",
    wiki:"Lingaraj_Temple",
    icon:"⛩", era:"c. 7th – 13th century CE",
    desc:"Often called the 'Temple City of India', Bhubaneswar once held an estimated several thousand temples, of which around a hundred survive. The 11th-century Lingaraj Temple, with its 55-metre curvilinear tower, exemplifies mature Kalinga architecture — a distinctive Odisha style marked by deul sanctuary towers and jagamohana porch halls covered in dense figural and decorative carving."
  },
  {
    name:"Sanchi", lat:23.4816, lng:77.7392, state:"Madhya Pradesh",
    art:"Buddhist stupas, gateways and sculpture", category:"Sculpture",
    wiki:"Sanchi",
    icon:"☸", era:"c. 3rd century BCE – 1st century CE", featured:true,
    desc:"Commissioned by Emperor Ashoka in the 3rd century BCE and expanded over the following centuries, the Great Stupa at Sanchi is one of the oldest surviving stone Buddhist monuments in India. Its four monumental toranas (gateways), added around the 1st century BCE, are carved with intricate relief panels narrating Jataka tales and events from the Buddha's life — rendered symbolically, since the Buddha himself is never shown in human form in this early phase of Buddhist art."
  },
  {
    name:"Mysuru", lat:12.3052, lng:76.6552, state:"Karnataka",
    art:"Mysore painting", category:"Painting",
    wiki:"Mysore_painting",
    icon:"❖", era:"18th century onward (Wodeyar patronage)",
    desc:"Nurtured under the patronage of the Wodeyar rulers of Mysore, this painting tradition is known for finely detailed devotional compositions of Hindu deities, delicate gesso relief work overlaid with gold leaf, and richly decorative borders. The style reached its peak in the 19th century and remains a living craft practised by artist families in Mysuru today, closely associated with the Mysore Palace itself."
  }
];

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[ch]);
}

function sanitizeImageUrl(url) {
  if (!url) return "";
  try {
    const parsed = new URL(String(url));
    return parsed.protocol === "https:" ? parsed.href : "";
  } catch (e) {
    return "";
  }
}

function prefersReducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let activeFilter = "All";
let lastPopupTrigger = null;
let focusMoveHandler = null;
let focusToken = 0;

const DEFAULT_MAP_VIEW = { center: [22.5, 79.5], zoom: 5 };
const MAP_BOUNDS = [[-15, 25], [58, 130]];
const map = L.map("map", {
  zoomControl: false,
  minZoom: 4,
  maxZoom: 16,
  maxBounds: MAP_BOUNDS,
  maxBoundsViscosity: 0.7,
  worldCopyJump: false
}).setView(DEFAULT_MAP_VIEW.center, DEFAULT_MAP_VIEW.zoom);

L.control.zoom({ position: "topright" }).addTo(map);
if (map.attributionControl && typeof map.attributionControl.setPrefix === "function") {
  map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
}

// Reliable, key-free tile source (Esri World Street Map) capped at native z=16
// (maxZoom: 17 allows detectRetina: true to keep tiles mounted at map z=16).
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
  minZoom: 4,
  maxZoom: 17,
  maxNativeZoom: 16,
  detectRetina: true,
  attribution: "© Esri, HERE, Garmin, FAO, NOAA, USGS | Map data © OpenStreetMap contributors"
}).addTo(map);

const markerLayer = typeof L.markerClusterGroup === "function"
  ? L.markerClusterGroup({
    showCoverageOnHover: false,
    spiderfyOnMaxZoom: true,
    zoomToBoundsOnClick: true,
    maxClusterRadius: 42,
    disableClusteringAtZoom: 8,
    iconCreateFunction: cluster => {
      const count = cluster.getChildCount();
      return L.divIcon({
        html: `<span aria-hidden="true">${count}</span>`,
        className: "rangyatra-cluster",
        iconSize: [38, 38]
      });
    }
  }).addTo(map)
  : L.layerGroup().addTo(map);

if (typeof markerLayer.on === "function") {
  markerLayer.on("animationend", labelClusterMarkers);
  map.on("zoomend", labelClusterMarkers);
}

function labelClusterMarkers() {
  document.querySelectorAll(".rangyatra-cluster").forEach(el => {
    const countText = el.textContent.trim();
    if (countText) {
      el.setAttribute("aria-label", `${countText} art locations in this area, click to zoom or expand`);
    }
    el.setAttribute("role", "button");
    if (!el.hasAttribute("tabindex")) {
      el.setAttribute("tabindex", "0");
    }
    if (el.dataset?.boundClusterKeyboard !== "true") {
      if (el.dataset) {
        el.dataset.boundClusterKeyboard = "true";
      }
      el.addEventListener("keydown", event => {
        if (event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          el.click();
        }
      });
    }
  });
}

// Category colour scheme — used for BOTH the pin markers and the legend,
// so what the legend promises is what the map actually shows.
const categoryColors = {
  Painting: "#9b3d27",
  Sculpture: "#6d3a22",
  Architecture: "#875812",
  Folk: "#4f6658",
  Craft: "#5b3d6e"
};

function categorySlug(category) {
  return String(category || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function categoryIcon(p) {
  const slug = categorySlug(p.category) || "painting";
  return L.divIcon({
    className: "",
    html: `<div class="pin-marker pin-${escapeHtml(slug)}" aria-hidden="true">
            <span class="pin-marker-glyph">${escapeHtml(p.icon)}</span>
          </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
}

function getPopupOptions() {
  const viewportWidth = document.documentElement?.clientWidth || window.innerWidth;
  const narrow = window.innerWidth <= 850;
  return {
    autoPan: true,
    keepInView: true,
    maxWidth: narrow ? Math.max(200, Math.min(280, viewportWidth - 68)) : 320,
    autoPanPaddingTopLeft: narrow ? [12, 16] : [18, 24],
    autoPanPaddingBottomRight: narrow ? [56, 48] : [56, 28]
  };
}

function popup(p) {
  const safeName = escapeHtml(p.name);
  const safeCategory = escapeHtml(p.category);
  const safeState = escapeHtml(p.state);
  const safeArt = escapeHtml(p.art);
  const safeDesc = escapeHtml(p.desc);
  const safeEra = escapeHtml(p.era);
  const safeIcon = escapeHtml(p.icon);
  const safeCredit = p.imageCredit ? `Photo &amp; text: ${escapeHtml(p.imageCredit)}` : "Text: original";
  const safeImage = sanitizeImageUrl(p.image);
  const photoInner = safeImage
    ? `<img src="${escapeHtml(safeImage)}" alt="${safeName} location photograph" loading="lazy" decoding="async">`
    : `<span class="photo-fallback-icon" aria-hidden="true">${safeIcon}</span>`;
  const photoClass = safeImage ? "popup-photo" : "popup-photo photo-fallback";
  return `
    <div class="popup" data-place-name="${safeName}">
      <div class="${photoClass}">${photoInner}</div>
      <span class="tag">${safeCategory}</span>${p.featured ? '<span class="tag featured-tag">★ Heritage Site</span>' : ""}
      <h2>${safeName}</h2>
      <div class="popup-subtitle">${safeState} • ${safeArt}</div>
      <p>${safeDesc}</p>
      <div class="fact"><b>Approximate era:</b> ${safeEra}</div>
      <div class="popup-credit">${safeCredit}</div>
    </div>`;
}

const markers = [];
places.forEach(p => {
  const marker = L.marker([p.lat, p.lng], {
    icon: categoryIcon(p),
    title: p.name,
    alt: p.name,
    keyboard: true,
    riseOnHover: true
  }).bindPopup(popup(p), getPopupOptions());
  marker._place = p;
  marker.on("add", () => {
    const el = marker.getElement();
    if (el) {
      el.setAttribute("aria-label", `${p.name} — ${p.art}, ${p.state}`);
      if (el.dataset?.boundMarkerKeyboard !== "true") {
        if (el.dataset) {
          el.dataset.boundMarkerKeyboard = "true";
        }
        el.addEventListener("keydown", event => {
          if (event.key === " " || event.key === "Spacebar") {
            event.preventDefault();
            lastPopupTrigger = el;
            if (typeof marker.fire === "function") {
              marker.fire("click");
            } else {
              marker.openPopup();
            }
          }
        });
      }
    }
  });
  marker.on("click", () => {
    const el = marker.getElement();
    if (el) lastPopupTrigger = el;
  });
  markers.push(marker);
});

const MAX_DIRECT_IMAGE_DIMENSION = 800;
const MAX_DIRECT_IMAGE_BYTES = 350 * 1024;

function isSmallDirectImage(width, height, bytes) {
  const w = Number(width);
  const h = Number(height);
  if (!(w > 0 && h > 0 && w <= MAX_DIRECT_IMAGE_DIMENSION && h <= MAX_DIRECT_IMAGE_DIMENSION)) {
    return false;
  }
  if (bytes !== undefined && bytes !== null) {
    const b = Number(bytes);
    if (!(b > 0 && b <= MAX_DIRECT_IMAGE_BYTES)) return false;
  }
  return true;
}

function selectSummaryImage(data) {
  if (data?.thumbnail && data.thumbnail.source) {
    const tw = Number(data.thumbnail.width);
    const th = Number(data.thumbnail.height);
    if (!tw || !th || (tw <= MAX_DIRECT_IMAGE_DIMENSION && th <= MAX_DIRECT_IMAGE_DIMENSION)) {
      return data.thumbnail.source;
    }
  }
  if (data?.originalimage && data.originalimage.source) {
    if (isSmallDirectImage(data.originalimage.width, data.originalimage.height)) {
      return data.originalimage.source;
    }
  }
  return "";
}

function applyPhotoFallback(popupEl, marker) {
  const container = popupEl.querySelector(".popup-photo");
  const placeName = popupEl.querySelector(".popup")?.getAttribute("data-place-name");
  const place = marker?._place || places.find(item => item.name === placeName);
  if (place) {
    place.image = "";
    place.imageCredit = "";
    place._photoStatus = "failed";
  }
  if (marker) {
    marker._syncedImage = "";
  }
  if (container && place) {
    container.classList.add("photo-fallback");
    container.innerHTML = `<span class="photo-fallback-icon" aria-hidden="true">${escapeHtml(place.icon)}</span>`;
  }
  const creditEl = popupEl.querySelector(".popup-credit");
  if (creditEl) {
    creditEl.textContent = "Text: original";
  }
  if (marker && place && typeof marker.setPopupContent === "function") {
    marker.setPopupContent(popup(place));
  }
}

function adjustPopupPan(popupObj) {
  if (
    popupObj &&
    popupObj._map === map &&
    map.hasLayer(popupObj) &&
    (typeof popupObj.isOpen !== "function" || popupObj.isOpen()) &&
    typeof popupObj._adjustPan === "function"
  ) {
    popupObj._adjustPan();
  }
}

function bindPopupMediaHandlers(popupEl, popupObj, marker) {
  const img = popupEl.querySelector(".popup-photo img");
  if (!img || img.dataset?.boundPhotoHandlers === "true") return;
  if (img.dataset) {
    img.dataset.boundPhotoHandlers = "true";
  }

  let onLoad;
  let onError;
  const cleanup = () => {
    if (typeof img.removeEventListener === "function") {
      img.removeEventListener("load", onLoad);
      img.removeEventListener("error", onError);
    }
  };

  onLoad = () => {
    cleanup();
    adjustPopupPan(popupObj);
  };
  onError = () => {
    cleanup();
    applyPhotoFallback(popupEl, marker);
  };

  if (img.complete) {
    if (img.naturalWidth > 0) {
      onLoad();
    } else {
      onError();
    }
    return;
  }

  img.addEventListener("load", onLoad, { once: true });
  img.addEventListener("error", onError, { once: true });
}

const photoRequests = new Map();

async function fetchCommonsThumbnail(query, titlePattern, limit = 10) {
  const endpoint =
    "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=" +
    encodeURIComponent(query) +
    `&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url|size&iiurlwidth=500&format=json&origin=*`;
  const response = await fetch(endpoint);
  if (!response.ok) return "";
  const data = await response.json();
  const pages = Object.values(data?.query?.pages || {});
  const match = pages.find(item => titlePattern.test(item.title || ""));
  const imageInfo = match?.imageinfo?.[0];
  if (imageInfo?.thumburl) return imageInfo.thumburl;
  if (imageInfo?.url && isSmallDirectImage(imageInfo.width, imageInfo.height, imageInfo.size)) {
    return imageInfo.url;
  }
  return "";
}

async function loadPlacePhoto(p) {
  if (!p) return p;
  if (p._photoStatus === "loaded" || p._photoStatus === "unavailable" || p._photoStatus === "failed") {
    return p;
  }
  if (photoRequests.has(p)) {
    return photoRequests.get(p);
  }

  p._photoStatus = "loading";
  const request = (async () => {
    try {
      if (p.name === "Ellora Caves") {
        const thumbUrl = await fetchCommonsThumbnail("filetype:bitmap Ellora caves Kailasa temple", /ellora|kailasa/i, 10);
        if (thumbUrl) {
          p.image = thumbUrl;
          p.imageCredit = "Wikimedia Commons — Ellora Caves";
          p._photoStatus = "loaded";
          return p;
        }
        p._photoStatus = "unavailable";
        return p;
      }

      const response = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(p.wiki));
      if (!response.ok) {
        p._photoStatus = "error";
        return p;
      }

      const data = await response.json();
      const source = selectSummaryImage(data);
      if (source) {
        p.image = source;
        p.imageCredit = "Wikipedia — " + (data.title || p.name);
        p._photoStatus = "loaded";
        return p;
      }

      if (p.name === "Srinagar") {
        const thumbUrl = await fetchCommonsThumbnail("filetype:bitmap Kashmir papier mache", /papier|mache|kashmir/i, 6);
        if (thumbUrl) {
          p.image = thumbUrl;
          p.imageCredit = "Wikimedia Commons — Kashmiri papier-mâché";
          p._photoStatus = "loaded";
          return p;
        }
      }

      p._photoStatus = "unavailable";
    } catch (error) {
      // Keep the designed fallback; a failed photo lookup must not break the map.
      p._photoStatus = "error";
    } finally {
      photoRequests.delete(p);
    }
    return p;
  })();

  photoRequests.set(p, request);
  return request;
}

function isMarkerPopupOpen(marker) {
  const activePopup = map._popup;
  if (!activePopup || !map.hasLayer(activePopup)) return false;
  const markerPopup = typeof marker?.getPopup === "function" ? marker.getPopup() : null;
  if (markerPopup && activePopup === markerPopup) return true;
  const activeName = activePopup.getElement?.()?.querySelector(".popup")?.getAttribute("data-place-name");
  return Boolean(activeName && activeName === marker?._place?.name);
}

async function ensureMarkerPhoto(marker) {
  if (!marker?._place) return;
  const hadImage = Boolean(marker._place.image);
  await loadPlacePhoto(marker._place);
  if (!marker._place.image || hadImage || marker._syncedImage === marker._place.image) return;
  marker._syncedImage = marker._place.image;

  if (typeof marker.setPopupContent === "function") {
    marker.setPopupContent(popup(marker._place));
  }
  if (isMarkerPopupOpen(marker)) {
    const activePopup = map._popup;
    const openEl = activePopup?.getElement?.();
    if (openEl) {
      bindPopupMediaHandlers(openEl, activePopup, marker);
    }
    requestAnimationFrame(() => adjustPopupPan(activePopup));
  }
}

map.on("popupopen", event => {
  const popupEl = event.popup.getElement();
  if (!popupEl) return;

  // Adjust options for current viewport size
  Object.assign(event.popup.options, getPopupOptions());
  requestAnimationFrame(() => adjustPopupPan(event.popup));

  const placeName = popupEl.querySelector(".popup")?.getAttribute("data-place-name");
  const marker = event.popup._source || markers.find(item => item._place.name === placeName);

  // Attach image load/error handlers safely without inline JS attributes
  bindPopupMediaHandlers(popupEl, event.popup, marker);

  if (marker) {
    ensureMarkerPhoto(marker);
  }

  const closeBtn = popupEl.querySelector(".leaflet-popup-close-button");
  if (closeBtn) {
    closeBtn.setAttribute("aria-label", "Close popup");
    if (lastPopupTrigger && document.activeElement !== document.body) {
      requestAnimationFrame(() => {
        if (closeBtn.isConnected && map.hasLayer(event.popup)) {
          closeBtn.focus({ preventScroll: true });
        }
      });
    }
  }
});

map.on("popupclose", () => {
  const trigger = lastPopupTrigger;
  lastPopupTrigger = null;
  if (trigger && trigger.isConnected && typeof trigger.focus === "function") {
    requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && map._popup && map.hasLayer(map._popup)) {
    map.closePopup();
  }
});

function getSearchQuery() {
  const input = document.getElementById("search");
  return input ? input.value.trim().toLowerCase() : "";
}

function getFilteredPlaces() {
  const q = getSearchQuery();
  return places.filter(p => {
    const categoryMatches = activeFilter === "All" || p.category === activeFilter;
    const searchMatches = !q || (p.name + " " + p.state + " " + p.art).toLowerCase().includes(q);
    return categoryMatches && searchMatches;
  });
}

function refreshMarkers() {
  markerLayer.clearLayers();
  const visible = getFilteredPlaces();
  const visibleSet = new Set(visible);
  markers.forEach(m => {
    if (visibleSet.has(m._place)) {
      markerLayer.addLayer(m);
    }
  });
  document.getElementById("count").textContent = String(visible.length);
  document.getElementById("stateCount").textContent = String(new Set(visible.map(p => p.state)).size);
  labelClusterMarkers();
  return visible;
}

function resetSearchAndFilters() {
  const search = document.getElementById("search");
  if (search) search.value = "";
  const allBtn = document.querySelector('.filter[data-filter="All"]');
  if (allBtn) {
    setFilter("All", allBtn);
  } else {
    activeFilter = "All";
    renderList();
  }
  if (search) search.focus();
}

function renderList() {
  const visible = refreshMarkers();
  const list = document.getElementById("locationList");
  list.innerHTML = "";
  visible.forEach(p => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "place";
    el.innerHTML = '<span class="name"></span><span class="art"></span><span class="state"></span>';
    el.querySelector(".name").textContent = p.icon + "  " + p.name + (p.featured ? " ★" : "");
    el.querySelector(".art").textContent = p.art;
    el.querySelector(".state").textContent = p.state;
    el.addEventListener("click", () => focusPlace(p, el));
    list.appendChild(el);
  });
  const status = document.getElementById("resultsStatus");
  status.textContent = visible.length === 0
    ? "No locations match your search. Try another place, state or art tradition."
    : visible.length + " " + (visible.length === 1 ? "location" : "locations") + " shown";
  if (visible.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const msg = document.createElement("p");
    msg.textContent = "No matching locations found. Clear the search or reset to All categories.";
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "empty-reset";
    resetBtn.textContent = "Reset search & filters";
    resetBtn.addEventListener("click", resetSearchAndFilters);
    empty.appendChild(msg);
    empty.appendChild(resetBtn);
    list.appendChild(empty);
  }
}

function focusPlace(p, triggerEl = null) {
  const marker = markers.find(x => x._place === p);
  if (!marker) return;

  if (triggerEl) {
    lastPopupTrigger = triggerEl;
  } else if (document.activeElement && document.activeElement !== document.body) {
    lastPopupTrigger = document.activeElement;
  }

  if (focusMoveHandler) {
    map.off("moveend", focusMoveHandler);
    focusMoveHandler = null;
  }
  const token = ++focusToken;

  if (window.innerWidth <= 850) {
    const mapEl = document.getElementById("map");
    if (mapEl && typeof mapEl.scrollIntoView === "function") {
      mapEl.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
    }
  }

  const openTargetPopup = () => {
    if (token !== focusToken) return;
    if (!markerLayer.hasLayer(marker)) return;
    if (typeof markerLayer.zoomToShowLayer === "function") {
      markerLayer.zoomToShowLayer(marker, () => {
        if (token === focusToken) {
          marker.openPopup();
        }
      });
    } else {
      marker.openPopup();
    }
  };

  // Zoom >= 8 ensures clustered pairs (Ajanta/Ellora, Puri/Bhubaneswar) uncluster cleanly.
  const targetZoom = Math.min(16, Math.max(8, map.getZoom()));
  map.closePopup();

  if (prefersReducedMotion()) {
    map.setView([p.lat, p.lng], targetZoom, { animate: false });
    openTargetPopup();
  } else {
    focusMoveHandler = () => {
      focusMoveHandler = null;
      openTargetPopup();
    };
    map.once("moveend", focusMoveHandler);
    map.flyTo([p.lat, p.lng], targetZoom, { duration: 0.75 });
  }
}

function resetMapView() {
  focusToken++;
  if (focusMoveHandler) {
    map.off("moveend", focusMoveHandler);
    focusMoveHandler = null;
  }
  map.closePopup();
  if (prefersReducedMotion()) {
    map.setView(DEFAULT_MAP_VIEW.center, DEFAULT_MAP_VIEW.zoom, { animate: false });
  } else {
    map.flyTo(DEFAULT_MAP_VIEW.center, DEFAULT_MAP_VIEW.zoom, { duration: 0.7 });
  }
}

function setFilter(filter, btn) {
  activeFilter = filter;
  document.querySelectorAll(".filter").forEach(x => {
    x.classList.remove("active");
    x.setAttribute("aria-pressed", "false");
  });
  if (btn) {
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
  }
  renderList();
}

function renderFeaturedChips() {
  const box = document.getElementById("featuredChips");
  box.innerHTML = "";
  places.filter(p => p.featured).forEach(p => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "fchip";
    chip.textContent = p.name;
    chip.addEventListener("click", () => focusPlace(p, chip));
    box.appendChild(chip);
  });
}

function updateStateCount() {
  const unique = new Set(places.map(p => p.state));
  document.getElementById("stateCount").textContent = String(unique.size);
}

const legend = L.control({ position: "bottomright" });
legend.onAdd = function () {
  const d = L.DomUtil.create("div", "legend");
  d.setAttribute("aria-label", "Map category legend");
  d.innerHTML = `<strong>RangYatra Legend</strong><br>
  ${Object.keys(categoryColors).map(cat =>
    `<span class="legend-dot legend-dot-${escapeHtml(categorySlug(cat))}" aria-hidden="true"></span>${escapeHtml(cat)}`
  ).join("<br>")}`;
  return d;
};
legend.addTo(map);

// Header expand/collapse + scroll-sync
let ignoreScrollUntil = 0;
let collapsedByScroll = false;

function setHeaderCollapsed(collapsed) {
  const header = document.getElementById("siteHeader");
  const btn = document.getElementById("headerToggle");
  header.classList.toggle("collapsed", collapsed);
  btn.textContent = collapsed ? "▼" : "▲";
  btn.title = collapsed ? "Expand header" : "Minimize header";
  btn.setAttribute("aria-label", btn.title);
  btn.setAttribute("aria-expanded", String(!collapsed));
  setTimeout(() => map.invalidateSize({ pan: false }), 380);
}

function toggleHeader() {
  const header = document.getElementById("siteHeader");
  ignoreScrollUntil = Date.now() + 450;
  collapsedByScroll = false;
  setHeaderCollapsed(!header.classList.contains("collapsed"));
}

(function setupHeaderAutoCollapse() {
  const header = document.getElementById("siteHeader");
  let ticking = false;
  let lastScrollY = window.scrollY;

  const syncHeaderHeight = () => {
    document.documentElement.style.setProperty("--header-height", header.getBoundingClientRect().height + "px");
    map.invalidateSize({ pan: false });
  };
  if ("ResizeObserver" in window) {
    const headerObserver = new ResizeObserver(syncHeaderHeight);
    headerObserver.observe(header);
  } else {
    window.addEventListener("resize", syncHeaderHeight, { passive: true });
  }
  syncHeaderHeight();

  function handleScroll() {
    ticking = false;
    const currentY = window.scrollY;
    if (Date.now() < ignoreScrollUntil) {
      lastScrollY = currentY;
      return;
    }
    if (currentY > 70 && currentY > lastScrollY + 4 && !header.classList.contains("collapsed")) {
      collapsedByScroll = true;
      setHeaderCollapsed(true);
    } else if (currentY <= 10 && collapsedByScroll && header.classList.contains("collapsed")) {
      collapsedByScroll = false;
      setHeaderCollapsed(false);
    }
    lastScrollY = currentY;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(handleScroll);
    }
  }, { passive: true });
  requestAnimationFrame(() => map.invalidateSize({ pan: false }));
})();

// Wire UI event listeners cleanly (no inline HTML handlers required)
document.getElementById("headerToggle")?.addEventListener("click", toggleHeader);
document.getElementById("search")?.addEventListener("input", renderList);
document.getElementById("resetMapBtn")?.addEventListener("click", resetMapView);
document.querySelectorAll(".filter[data-filter]").forEach(btn => {
  btn.addEventListener("click", () => setFilter(btn.getAttribute("data-filter"), btn));
});

renderFeaturedChips();
updateStateCount();
renderList();
