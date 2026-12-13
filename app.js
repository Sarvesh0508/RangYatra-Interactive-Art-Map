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
    wiki:"Jagannath_Temple,_Puri",
    icon:"◉", era:"Traditional Odisha art, c. 12th century onward",
    desc:"Centred on the Jagannath Temple, Puri is home to Pattachitra — cloth-based scroll painting made with natural pigments on canvas stiffened with tamarind-seed paste. Artists render religious narratives, especially the legends of Jagannath, Krishna and Radha, in bold outlines and flat, jewel-toned colour, a style closely tied to the temple's ritual and festival calendar."
  },
  {
    name:"Jaipur", lat:26.912, lng:75.787, state:"Rajasthan",
    art:"Rajasthani miniature painting", category:"Painting",
    wiki:"Hawa_Mahal",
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
    wiki:"Kutch_district",
    icon:"✹", era:"Living craft tradition, 300+ years old",
    desc:"Kutch is renowned for a cluster of distinctive textile and surface-art traditions kept alive by a handful of family workshops, most notably Rogan painting — a technique using thick, castor-oil-based paint drawn freehand or stamped onto cloth in elaborate floral and geometric designs, alongside the region's celebrated embroidery, bandhani tie-dye and block printing."
  },
  {
    name:"Srinagar", lat:34.0837, lng:74.7973, state:"Jammu & Kashmir",
    art:"Kashmiri decorative arts", category:"Craft",
    wiki:"Srinagar",
    icon:"❉", era:"Long regional tradition, flourished under Sultanate patronage",
    desc:"Set beside Dal Lake, Srinagar carries a decorative-art heritage shaped by Persian and Central Asian influence introduced under 14th-century Sultanate rule. Its craftspeople are known for intricate papier-mâché with hand-painted floral motifs, fine walnut-wood carving, pashmina and silk weaving, and elaborate carpet and shawl embroidery."
  },
  {
    name:"Kolkata", lat:22.5726, lng:88.3639, state:"West Bengal",
    art:"Bengal folk & modern art movements", category:"Folk",
    wiki:"Victoria_Memorial,_Kolkata",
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
    wiki:"Mysore_Palace",
    icon:"❖", era:"18th century onward (Wodeyar patronage)",
    desc:"Nurtured under the patronage of the Wodeyar rulers of Mysore, this painting tradition is known for finely detailed devotional compositions of Hindu deities, delicate gesso relief work overlaid with gold leaf, and richly decorative borders. The style reached its peak in the 19th century and remains a living craft practised by artist families in Mysuru today, closely associated with the Mysore Palace itself."
  }
];

let activeFilter="All";
const DEFAULT_MAP_VIEW={center:[22.5,79.5],zoom:5};
const map=L.map("map",{zoomControl:false,minZoom:3,maxZoom:18,worldCopyJump:true}).setView(DEFAULT_MAP_VIEW.center,DEFAULT_MAP_VIEW.zoom);
L.control.zoom({position:"topright"}).addTo(map);

// Reliable, key-free tile source (Esri World Street Map) — avoids both the
// OSM standard-tile usage-policy 403 errors and Carto's newer API-key requirement.
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",{
  maxZoom:18,
  attribution:"© Esri, HERE, Garmin, FAO, NOAA, USGS | Map data © OpenStreetMap contributors"
}).addTo(map);

const markerLayer=typeof L.markerClusterGroup==="function"
  ?L.markerClusterGroup({
    showCoverageOnHover:false,
    spiderfyOnMaxZoom:true,
    zoomToBoundsOnClick:true,
    maxClusterRadius:42,
    disableClusteringAtZoom:8,
    iconCreateFunction:cluster=>L.divIcon({
      html:`<span>${cluster.getChildCount()}</span>`,
      className:"rangyatra-cluster",
      iconSize:[38,38]
    })
  }).addTo(map)
  :L.layerGroup().addTo(map);

// Category colour scheme — used for BOTH the pin markers and the legend,
// so what the legend promises is what the map actually shows.
const categoryColors={
  Painting:"#9b3d27",
  Sculpture:"#6d3a22",
  Architecture:"#c6923b",
  Folk:"#4f6658",
  Craft:"#5b3d6e"
};

function categoryIcon(p){
  const c=categoryColors[p.category]||"#9b3d27";
  return L.divIcon({
    className:"",
    html:`<div style="width:30px;height:30px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);
            background:${c};border:2px solid #fffaf0;box-shadow:0 3px 8px rgba(30,18,10,.4);
            display:flex;align-items:center;justify-content:center;">
            <span style="transform:rotate(45deg);color:#fff;font-size:13px;line-height:1;">${p.icon}</span>
          </div>`,
    iconSize:[30,30],
    iconAnchor:[15,30],
    popupAnchor:[0,-30]
  });
}

function popup(p){
  const photoInner = p.image
    ? `<img src="${p.image}" alt="${p.name} location photograph"
         onerror="this.onerror=null; this.style.display='none'; this.parentElement.classList.add('photo-fallback'); this.parentElement.innerHTML='<span style=&quot;font-size:42px&quot;>${p.icon}</span>';">`
    : `<span style="font-size:42px">${p.icon}</span>`;
  const photoClass = p.image ? "popup-photo" : "popup-photo photo-fallback";
  return `
    <div class="popup">
      <div class="${photoClass}">${photoInner}</div>
      <span class="tag">${p.category}</span>${p.featured?'<span class="tag featured-tag">★ Heritage Site</span>':''}
      <h2>${p.name}</h2>
      <div style="font-size:11px;color:#8b7569">${p.state} • ${p.art}</div>
      <p>${p.desc}</p>
      <div class="fact"><b>Approximate era:</b> ${p.era}</div>
      <div style="font-size:9px;color:#9a8779;margin-top:7px">${p.imageCredit ? "Photo &amp; text: " + p.imageCredit : "Text: original"} </div>
    </div>`;
}

const markers=[];
places.forEach(p=>{
  const marker=L.marker([p.lat,p.lng],{icon:categoryIcon(p),title:p.name,alt:p.name,keyboard:true,riseOnHover:true}).bindPopup(popup(p),{
    autoPan:true,
    keepInView:true,
    maxWidth:320,
    maxHeight:Math.max(220,Math.floor(window.innerHeight*0.55)),
    autoPanPaddingTopLeft:[24,88],
    autoPanPaddingBottomRight:[24,24]
  });
  marker._place=p;
  markers.push(marker);
});

// Resolve a real photo for each location straight from Wikipedia at load time,
// instead of relying on a hand-typed Wikimedia filename that may not exist.
// If a lookup fails for any reason, the popup falls back to the icon tile —
// nothing ever shows a broken image.
async function resolvePhotos(){
  await Promise.all(places.map(async p=>{
    try{
      if(p.name==="Srinagar"||p.name==="Ellora Caves"){
        const isSrinagar=p.name==="Srinagar";
        const query=isSrinagar?"filetype:bitmap Kashmir papier mache handicraft":"filetype:bitmap Ellora caves Kailasa temple";
        const endpoint="https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch="+encodeURIComponent(query)+"&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url&iiurlwidth=900&format=json&origin=*";
        const response=await fetch(endpoint);
        if(response.ok){
          const data=await response.json();
          const pages=Object.values(data.query?.pages||{});
          const match=pages.find(item=>(isSrinagar?/papier.?mache|paper.?mache|walnut.*carv|kashmir.*craft/i:/ellora|kailasa/i).test(item.title||""));
          const imageInfo=match?.imageinfo?.[0];
          if(imageInfo?.thumburl||imageInfo?.url){
            p.image=imageInfo.thumburl||imageInfo.url;
            p.imageCredit=isSrinagar?"Wikimedia Commons — Kashmiri craft":"Wikimedia Commons — Ellora Caves";
          }
        }
      }else{
        const response=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(p.wiki));
        if(response.ok){
          const data=await response.json();
          const source=(data.originalimage&&data.originalimage.source)||(data.thumbnail&&data.thumbnail.source);
          if(source){p.image=source;p.imageCredit="Wikipedia — "+(data.title||p.name);}
        }
      }
    }catch(error){
      // Keep the designed fallback; a failed photo lookup must not break the map.
    }
  }));
  markers.forEach(marker=>marker.setPopupContent(popup(marker._place)));
}

function refreshMarkers(){
  markerLayer.clearLayers();
  const q=document.getElementById("search").value.toLowerCase();
  let visible=[];
  markers.forEach(m=>{
    const p=m._place;
    const matchesFilter=activeFilter==="All" || p.category===activeFilter;
    const matchesSearch=(p.name+" "+p.state+" "+p.art).toLowerCase().includes(q);
    if(matchesFilter && matchesSearch){ markerLayer.addLayer(m); visible.push(p); }
  });
  document.getElementById("count").textContent=visible.length;
  document.getElementById("stateCount").textContent=new Set(visible.map(p=>p.state)).size;
}

function renderList(){
  refreshMarkers();
  const q=document.getElementById("search").value.toLowerCase().trim();
  const list=document.getElementById("locationList");
  list.innerHTML="";
  const visible=places.filter(p=>{
    const categoryMatches=activeFilter==="All"||p.category===activeFilter;
    const searchMatches=(p.name+" "+p.state+" "+p.art).toLowerCase().includes(q);
    return categoryMatches&&searchMatches;
  });
  visible.forEach(p=>{
    const el=document.createElement("button");
    el.type="button";
    el.className="place";
    el.innerHTML='<span class="name"></span><span class="art"></span><span class="state"></span>';
    el.querySelector(".name").textContent=p.icon+"  "+p.name+(p.featured?" ★":"");
    el.querySelector(".art").textContent=p.art;
    el.querySelector(".state").textContent=p.state;
    el.addEventListener("click",()=>focusPlace(p));
    list.appendChild(el);
  });
  const status=document.getElementById("resultsStatus");
  status.textContent=visible.length===0
    ?"No locations match your search. Try another place, state or art tradition."
    :visible.length+" "+(visible.length===1?"location":"locations")+" shown";
  if(visible.length===0){
    const empty=document.createElement("p");
    empty.className="empty-state";
    empty.textContent="No matching locations. Clear the search or choose All.";
    list.appendChild(empty);
  }
}

function focusPlace(p){
  map.flyTo([p.lat,p.lng],7,{duration:1});
  const marker=markers.find(x=>x._place===p);
  if(marker) setTimeout(()=>marker.openPopup(),500);
}

function resetMapView(){
  map.closePopup();
  map.flyTo(DEFAULT_MAP_VIEW.center,DEFAULT_MAP_VIEW.zoom,{duration:0.8});
}

function setFilter(filter,btn){
  activeFilter=filter;
  document.querySelectorAll(".filter").forEach(x=>{
    x.classList.remove("active");
    x.setAttribute("aria-pressed","false");
  });
  btn.classList.add("active");
  btn.setAttribute("aria-pressed","true");
  renderList();
}

function renderFeaturedChips(){
  const box=document.getElementById("featuredChips");
  box.innerHTML="";
  places.filter(p=>p.featured).forEach(p=>{
    const chip=document.createElement("button");
    chip.type="button";
    chip.className="fchip";
    chip.textContent=p.name;
    chip.addEventListener("click",()=>focusPlace(p));
    box.appendChild(chip);
  });
}

function updateStateCount(){
  const unique=new Set(places.map(p=>p.state));
  document.getElementById("stateCount").textContent=unique.size;
}

const legend=L.control({position:"bottomright"});
legend.onAdd=function(){
  const d=L.DomUtil.create("div","legend");
  d.innerHTML=`<strong>RangYatra Legend</strong><br>
  ${Object.entries(categoryColors).map(([cat,c])=>
    `<span style="background:${c}"></span>${cat}`
  ).join("<br>")}`;
  return d;
};
legend.addTo(map);

renderFeaturedChips();
updateStateCount();
renderList();
resolvePhotos();

function toggleHeader(){
  const header=document.getElementById("siteHeader");
  const btn=document.getElementById("headerToggle");
  const collapsed=header.classList.toggle("collapsed");
  btn.textContent=collapsed?"▼":"▲";
  btn.title=collapsed?"Expand header":"Minimize header";
  btn.setAttribute("aria-label",btn.title);
  btn.setAttribute("aria-expanded",String(!collapsed));
  setTimeout(()=>map.invalidateSize(),380);
}


// Keep the title bar compact by default and whenever the visitor scrolls down.
(function setupHeaderAutoCollapse(){
  const header=document.getElementById("siteHeader");
  const button=document.getElementById("headerToggle");
  let ticking=false;
  const syncHeaderHeight=()=>{
    document.documentElement.style.setProperty("--header-height",header.getBoundingClientRect().height+"px");
    map.invalidateSize({pan:false});
  };
  if("ResizeObserver" in window){
    const headerObserver=new ResizeObserver(syncHeaderHeight);
    headerObserver.observe(header);
  }else{
    window.addEventListener("resize",syncHeaderHeight,{passive:true});
  }
  syncHeaderHeight();
  function collapseHeader(){
    if(window.scrollY>70 && !header.classList.contains("collapsed")){
      header.classList.add("collapsed");
      button.textContent="▼";
      button.title="Expand header";
      button.setAttribute("aria-label","Expand header");
      button.setAttribute("aria-expanded","false");
      setTimeout(()=>map.invalidateSize(),380);
    }
    ticking=false;
  }
  window.addEventListener("scroll",()=>{
    if(!ticking){window.requestAnimationFrame(collapseHeader);ticking=true;}
  },{passive:true});
  // Recalculate Leaflet's viewport after the initial compact layout is applied.
  requestAnimationFrame(()=>map.invalidateSize());
})();
