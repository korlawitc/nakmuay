/* ============================================================
   NAK MUAY — gymfinder.js  (GLOBAL EDITION)
   - GYM_DATA with gyms from every continent
   - Default map center: Bangkok, Thailand
   - All original features intact
============================================================ */

/* ══════════════════════════════════════
   GYM DATA — GLOBAL
══════════════════════════════════════ */
const GYM_DATA = [

  /* ─── THAILAND ─── */
  {
    id: 0,
    name: 'Tiger Muay Thai',
    lat: 7.8467, lng: 98.3394,
    location: 'Chalong, Phuket, Thailand',
    rating: 4.9, reviews: 320,
    price: '$30',
    badge: 'PRO VERIFIED', badgeClass: 'gf-badge-pro',
    tags: ['Muay Thai', 'MMA', 'Fitness'],
    desc: "Thailand's most famous Muay Thai training camp. Train with world-class fighters in a professional environment with over 25 years of history.",
    amenities: ['🥊','🏋','📶','🏊','🧖','🛏'],
    levels: ['Beginner','Professional','Fitness'],
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
  },
  {
    id: 1,
    name: 'Phuket Top Team',
    lat: 7.8612, lng: 98.3278,
    location: 'Chalong, Phuket, Thailand',
    rating: 4.7, reviews: 198,
    price: '$35',
    badge: 'CHAMPIONSHIP LEVEL', badgeClass: 'gf-badge-champ',
    tags: ['Muay Thai', 'MMA', 'BJJ'],
    desc: 'Championship-level training with world-class coaches and fighters from ONE Championship. Home to multiple world champions.',
    amenities: ['🥊','🏋','📶','🥋','🛏'],
    levels: ['Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1549476464-37392f717541?w=600&q=80',
  },
  {
    id: 2,
    name: 'Sinbi Muay Thai',
    lat: 7.7752, lng: 98.3176,
    location: 'Rawai, Phuket, Thailand',
    rating: 4.8, reviews: 156,
    price: '$25',
    badge: null,
    tags: ['Muay Thai', 'Traditional'],
    desc: 'Traditional Muay Thai in Rawai Beach. Authentic training in a stunning tropical setting with experienced Thai coaches.',
    amenities: ['🥊','🏋','📶','🥗','🛏'],
    levels: ['Beginner','Fitness'],
    img: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&q=80',
  },
  {
    id: 3,
    name: 'Fight Team BJJ',
    lat: 7.8521, lng: 98.3598,
    location: 'Chalong, Phuket, Thailand',
    rating: 4.6, reviews: 102,
    price: '$25',
    badge: null,
    tags: ['BJJ', 'MMA'],
    desc: 'Elite BJJ and MMA training camp with world-ranked grapplers as coaches. Small class sizes for maximum personal attention.',
    amenities: ['🥊','🏋','📶','🥋','🛏'],
    levels: ['Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1530822847156-5df684ec5933?w=600&q=80',
  },
  {
    id: 4,
    name: 'Evolve MMA Bangkok',
    lat: 13.7367, lng: 100.5231,
    location: 'Silom, Bangkok, Thailand',
    rating: 4.8, reviews: 274,
    price: '$40',
    badge: 'PRO VERIFIED', badgeClass: 'gf-badge-pro',
    tags: ['Muay Thai', 'MMA', 'BJJ'],
    desc: 'Asia\'s top MMA and Muay Thai gym in the heart of Bangkok. World-champion instructors across 5 martial arts disciplines.',
    amenities: ['🥊','🏋','📶','🏊','🥗','🛏'],
    levels: ['Beginner','Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&q=80',
  },
  {
    id: 5,
    name: 'Fairtex Muay Thai',
    lat: 13.7268, lng: 100.5617,
    location: 'Bang Phli, Bangkok, Thailand',
    rating: 4.7, reviews: 189,
    price: '$28',
    badge: 'CHAMPIONSHIP LEVEL', badgeClass: 'gf-badge-champ',
    tags: ['Muay Thai', 'Traditional'],
    desc: 'The legendary Fairtex brand\'s flagship training facility. A living institution of Muay Thai with world-title fighters.',
    amenities: ['🥊','🏋','📶','🥗','🛏'],
    levels: ['Beginner','Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=600&q=80',
  },

  /* ─── ASIA (non-Thailand) ─── */
  {
    id: 6,
    name: 'Bercut Muay Thai',
    lat: -6.2146, lng: 106.8451,
    location: 'Jakarta, Indonesia',
    rating: 4.5, reviews: 87,
    price: '$20',
    badge: null,
    tags: ['Muay Thai', 'Fitness'],
    desc: 'Top Muay Thai gym in Jakarta blending traditional techniques with modern conditioning. Popular with expats and locals alike.',
    amenities: ['🥊','🏋','📶','🛏'],
    levels: ['Beginner','Intermediate'],
    img: 'https://images.unsplash.com/photo-1599058918144-1ffabb6ab9a0?w=600&q=80',
  },
  {
    id: 7,
    name: 'Budo Muay Thai Tokyo',
    lat: 35.6894, lng: 139.6917,
    location: 'Shibuya, Tokyo, Japan',
    rating: 4.6, reviews: 113,
    price: '$45',
    badge: null,
    tags: ['Muay Thai', 'Kickboxing'],
    desc: 'Premier Muay Thai gym in the heart of Tokyo, offering authentic training led by Thai and Japanese champions.',
    amenities: ['🥊','🏋','📶','🥗'],
    levels: ['Beginner','Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80',
  },

  /* ─── EUROPE ─── */
  {
    id: 8,
    name: 'London Shootfighters',
    lat: 51.5074, lng: -0.1278,
    location: 'Elephant & Castle, London, UK',
    rating: 4.7, reviews: 201,
    price: '$38',
    badge: 'PRO VERIFIED', badgeClass: 'gf-badge-pro',
    tags: ['Muay Thai', 'MMA', 'BJJ'],
    desc: 'London\'s premier combat sports gym. Has produced numerous UFC fighters and British Muay Thai champions since 1999.',
    amenities: ['🥊','🏋','📶','🥋','🛏'],
    levels: ['Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?w=600&q=80',
  },
  {
    id: 9,
    name: 'Authentique Muay Thai Paris',
    lat: 48.8566, lng: 2.3522,
    location: 'Montmartre, Paris, France',
    rating: 4.6, reviews: 142,
    price: '$35',
    badge: null,
    tags: ['Muay Thai', 'Traditional'],
    desc: 'Authentic Muay Thai training in Paris, run by a former Lumpinee champion. Competitive fighters and beginners both welcome.',
    amenities: ['🥊','🏋','📶','🥗'],
    levels: ['Beginner','Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1567598508481-65985588e295?w=600&q=80',
  },

  /* ─── NORTH AMERICA ─── */
  {
    id: 10,
    name: 'Reign Training Center',
    lat: 34.0522, lng: -118.2437,
    location: 'Los Angeles, CA, USA',
    rating: 4.8, reviews: 265,
    price: '$50',
    badge: 'CHAMPIONSHIP LEVEL', badgeClass: 'gf-badge-champ',
    tags: ['Muay Thai', 'MMA', 'Fitness'],
    desc: 'Hollywood\'s elite training destination. Favored by UFC fighters and celebrity athletes, with world-class Muay Thai coaches.',
    amenities: ['🥊','🏋','📶','🏊','🧖','🛏'],
    levels: ['Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
  },
  {
    id: 11,
    name: 'Sityodtong Muay Thai USA',
    lat: 42.3601, lng: -71.0589,
    location: 'Somerville, Boston, USA',
    rating: 4.7, reviews: 178,
    price: '$42',
    badge: 'PRO VERIFIED', badgeClass: 'gf-badge-pro',
    tags: ['Muay Thai', 'Traditional'],
    desc: 'The US arm of the legendary Sityodtong camp in Thailand. Authentic Thai curriculum delivered by world-ranked trainers.',
    amenities: ['🥊','🏋','📶','🥗','🛏'],
    levels: ['Beginner','Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1616279969856-759f316a5ac1?w=600&q=80',
  },

  /* ─── SOUTH AMERICA ─── */
  {
    id: 12,
    name: 'Chute Boxe Academia',
    lat: -23.5505, lng: -46.6333,
    location: 'São Paulo, Brazil',
    rating: 4.8, reviews: 232,
    price: '$22',
    badge: 'CHAMPIONSHIP LEVEL', badgeClass: 'gf-badge-champ',
    tags: ['Muay Thai', 'MMA', 'Kickboxing'],
    desc: 'Legendary Brazilian fight team behind multiple UFC and PRIDE champions. Muay Thai is the backbone of their fearless striking system.',
    amenities: ['🥊','🏋','📶','🥗'],
    levels: ['Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1608138278731-35f736b3c958?w=600&q=80',
  },
  {
    id: 13,
    name: 'Lima Fight Club',
    lat: -12.0464, lng: -77.0428,
    location: 'Miraflores, Lima, Peru',
    rating: 4.4, reviews: 68,
    price: '$18',
    badge: null,
    tags: ['Muay Thai', 'Fitness'],
    desc: 'Top Muay Thai destination in Peru with certified Thai trainers and a growing competitive scene on the Pacific coast.',
    amenities: ['🥊','🏋','📶'],
    levels: ['Beginner','Intermediate'],
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
  },

  /* ─── AFRICA ─── */
  {
    id: 14,
    name: 'Muay Thai Africa HQ',
    lat: -26.2041, lng: 28.0473,
    location: 'Sandton, Johannesburg, South Africa',
    rating: 4.5, reviews: 91,
    price: '$24',
    badge: 'PRO VERIFIED', badgeClass: 'gf-badge-pro',
    tags: ['Muay Thai', 'Kickboxing'],
    desc: 'Africa\'s flagship Muay Thai academy producing continental champions. State-of-the-art facility in the business hub of Joburg.',
    amenities: ['🥊','🏋','📶','🥗'],
    levels: ['Beginner','Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&q=80',
  },
  {
    id: 15,
    name: 'Cairo Fight Academy',
    lat: 30.0444, lng: 31.2357,
    location: 'Zamalek, Cairo, Egypt',
    rating: 4.3, reviews: 54,
    price: '$15',
    badge: null,
    tags: ['Muay Thai', 'Fitness'],
    desc: 'North Africa\'s fastest-growing Muay Thai gym. Modern facility on Zamalek Island drawing fighters from across the region.',
    amenities: ['🥊','🏋','📶'],
    levels: ['Beginner','Intermediate'],
    img: 'https://images.unsplash.com/photo-1591940742878-13aba4b7d5a5?w=600&q=80',
  },

  /* ─── OCEANIA ─── */
  {
    id: 16,
    name: 'Boonchu Muay Thai Sydney',
    lat: -33.8688, lng: 151.2093,
    location: 'Newtown, Sydney, Australia',
    rating: 4.7, reviews: 163,
    price: '$45',
    badge: 'PRO VERIFIED', badgeClass: 'gf-badge-pro',
    tags: ['Muay Thai', 'Traditional'],
    desc: 'Australia\'s premier traditional Muay Thai gym run by former Rajadamnern champion. Produces top WPMF-ranked fighters.',
    amenities: ['🥊','🏋','📶','🥗','🛏'],
    levels: ['Beginner','Intermediate','Professional'],
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
  },
  {
    id: 17,
    name: 'Auckland Muay Thai',
    lat: -36.8485, lng: 174.7633,
    location: 'Ponsonby, Auckland, New Zealand',
    rating: 4.5, reviews: 89,
    price: '$38',
    badge: null,
    tags: ['Muay Thai', 'Fitness'],
    desc: 'New Zealand\'s leading Muay Thai academy. Welcoming gym for all levels with a strong emphasis on sport and traditional values.',
    amenities: ['🥊','🏋','📶','🥗'],
    levels: ['Beginner','Intermediate'],
    img: 'https://images.unsplash.com/photo-1571388208497-71bedc66e932?w=600&q=80',
  },
];

/* ══════════════════════════════════════
   STATE
══════════════════════════════════════ */
let map, radiusCircle;
let markers     = [];
let activeGymId = 4; // Default: Evolve MMA Bangkok

/* ══════════════════════════════════════
   LEAFLET POPUP DARK STYLE
══════════════════════════════════════ */
function injectLeafletStyle() {
  const s = document.createElement('style');
  s.textContent = `
    .nak-popup .leaflet-popup-content-wrapper,
    .nak-popup .leaflet-popup-tip-container { display:none !important; }
    .nak-popup .leaflet-popup-content { margin:0; }
    .leaflet-control-attribution {
      background:rgba(8,9,14,.85) !important;
      color:rgba(255,255,255,.25) !important;
      font-size:9px !important;
    }
    .leaflet-control-attribution a { color:rgba(212,175,55,.4) !important; }
  `;
  document.head.appendChild(s);
}

/* ══════════════════════════════════════
   LEAFLET MAP INIT — Default: Bangkok
══════════════════════════════════════ */
function initLeafletMap() {
  const mapEl = document.getElementById('leafletMap');
  if (!mapEl || typeof L === 'undefined') return;

  // Default center = Bangkok
  const BANGKOK = [13.7367, 100.5231];

  map = L.map('leafletMap', {
    center: BANGKOK,
    zoom: 5,          // zoomed out enough to show SE Asia region
    zoomControl: false,
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(map);

  radiusCircle = L.circle(BANGKOK, {
    radius: 50000,
    color: '#D4AF37', weight: 1, opacity: 0.35,
    fillColor: '#D4AF37', fillOpacity: 0.04,
    dashArray: '6 4',
  }).addTo(map);

  GYM_DATA.forEach(gym => addMarker(gym));
  selectGym(activeGymId);

  setTimeout(() => map.invalidateSize(), 200);
}

/* ══════════════════════════════════════
   MARKER ICON
══════════════════════════════════════ */
function makeIcon(active = false) {
  const size   = active ? 14 : 10;
  const glow   = active ? 'box-shadow:0 0 0 4px rgba(212,175,55,.25),0 0 16px rgba(212,175,55,.4);' : '';
  const border = active ? '2px solid #D4AF37' : '2px solid rgba(212,175,55,.6)';
  const bg     = active ? '#D4AF37' : 'rgba(212,175,55,.35)';

  return L.divIcon({
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${bg};border:${border};${glow}transition:all .3s;"></div>`,
    className: '',
    iconSize:    [size, size],
    iconAnchor:  [size / 2, size / 2],
    popupAnchor: [0, -size],
  });
}

/* ══════════════════════════════════════
   ADD MARKER + POPUP
══════════════════════════════════════ */
function addMarker(gym) {
  const popup = L.popup({
    closeButton: false,
    className: 'nak-popup',
    offset: [0, -8],
    maxWidth: 220,
  }).setContent(`
    <div style="font-family:'Rajdhani',sans-serif;background:rgba(10,12,20,.98);border:1px solid rgba(212,175,55,.3);border-radius:6px;padding:12px 14px;min-width:160px;">
      <div style="font-size:13px;font-weight:700;color:#fff;margin-bottom:2px;">${gym.name}</div>
      <div style="font-size:10px;color:rgba(255,255,255,.45);margin-bottom:6px;">📍 ${gym.location}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:12px;color:#D4AF37;">⭐ ${gym.rating}</span>
        <span style="font-size:11px;color:rgba(255,255,255,.55);">From <strong style="color:#fff;">${gym.price}/day</strong></span>
      </div>
    </div>
  `);

  const marker = L.marker([gym.lat, gym.lng], { icon: makeIcon(false) })
    .addTo(map)
    .bindPopup(popup);

  marker.on('click', () => selectGym(gym.id));
  markers.push({ gym, marker });
}

/* ══════════════════════════════════════
   SELECT GYM
══════════════════════════════════════ */
function selectGym(id) {
  activeGymId = id;
  const gym = GYM_DATA.find(g => g.id === id);
  if (!gym) return;

  markers.forEach(m => m.marker.setIcon(makeIcon(m.gym.id === id)));

  const found = markers.find(m => m.gym.id === id);
  if (found && map) {
    found.marker.openPopup();
    map.panTo([gym.lat, gym.lng], { animate: true, duration: 0.5 });
  }

  const set     = (elId, val) => { const el = document.getElementById(elId); if (el) el.textContent = val; };
  const setHTML = (elId, val) => { const el = document.getElementById(elId); if (el) el.innerHTML   = val; };

  set('dpName',    gym.name);
  set('dpLoc',     `📍 ${gym.location}`);
  set('dpRating',  gym.rating);
  set('dpReviews', `(${gym.reviews} Reviews)`);
  set('dpPrice',   gym.price);
  set('dpDesc',    gym.desc);

  const imgEl = document.getElementById('dpImg');
  if (imgEl) {
    imgEl.src   = gym.img;
    imgEl.alt   = gym.name;
    imgEl.style.display = 'block';
  }

  const badgeEl = document.getElementById('dpBadge');
  if (badgeEl) {
    if (gym.badge) {
      badgeEl.textContent   = `✔ ${gym.badge}`;
      badgeEl.className     = `gf-badge ${gym.badgeClass}`;
      badgeEl.style.display = '';
    } else {
      badgeEl.style.display = 'none';
    }
  }

  setHTML('dpTags',
    gym.tags.map(t => `<span class="gf-dtag">${t}</span>`).join('')
  );
  setHTML('dpAmenities',
    gym.amenities.map(a => `<span class="gf-da">${a}</span>`).join('')
  );
  setHTML('dpLevels',
    gym.levels.map(l => {
      const cls = l === 'Beginner' ? 'gf-lvl-b' : l === 'Professional' ? 'gf-lvl-p' : 'gf-lvl-f';
      return `<span class="gf-dlvl ${cls}">${l}</span>`;
    }).join('')
  );

  set('bookGymName', gym.name.split(' ').slice(0, 2).join(' '));

  document.querySelectorAll('.gf-card').forEach(c => {
    c.classList.toggle('selected', parseInt(c.dataset.gymId) === id);
  });
}

/* ══════════════════════════════════════
   MAP TABS
══════════════════════════════════════ */
function initTabs() {
  const mapEl  = document.getElementById('leafletMap');
  const listEl = document.getElementById('gymListView');

  function setTab(active) {
    ['mapTabMap','mapTabList','mapTabHeat'].forEach(btnId => {
      document.getElementById(btnId)?.classList.remove('active');
    });

    if (active === 'map') {
      document.getElementById('mapTabMap')?.classList.add('active');
      if (mapEl)  mapEl.style.display  = '';
      if (listEl) listEl.style.display = 'none';
      setTimeout(() => map?.invalidateSize(), 50);

    } else if (active === 'list') {
      document.getElementById('mapTabList')?.classList.add('active');
      if (mapEl)  mapEl.style.display  = 'none';
      if (listEl) listEl.style.display = '';
      renderListView();

    } else {
      document.getElementById('mapTabHeat')?.classList.add('active');
      if (mapEl)  mapEl.style.display  = '';
      if (listEl) listEl.style.display = 'none';
      setTimeout(() => map?.invalidateSize(), 50);
      showToast('Heatmap — coming soon', 'cyan', 2000);
    }
  }

  document.getElementById('mapTabMap')?.addEventListener('click',  () => setTab('map'));
  document.getElementById('mapTabList')?.addEventListener('click', () => setTab('list'));
  document.getElementById('mapTabHeat')?.addEventListener('click', () => setTab('heat'));

  window.setMapTab = setTab;
}

/* ══════════════════════════════════════
   LIST VIEW
══════════════════════════════════════ */
function renderListView() {
  const container = document.getElementById('gymListItems');
  if (!container) return;

  container.innerHTML = GYM_DATA.map(gym => `
    <div
      onclick="selectGym(${gym.id}); window.setMapTab('map')"
      style="display:flex;gap:14px;align-items:center;padding:16px 20px;border-bottom:1px solid rgba(212,175,55,.08);cursor:pointer;transition:background .2s;"
      onmouseover="this.style.background='rgba(212,175,55,.05)'"
      onmouseout="this.style.background=''"
    >
      <img src="${gym.img}" style="width:64px;height:64px;object-fit:cover;border-radius:4px;flex-shrink:0;" alt="${gym.name}" onerror="this.style.display='none'">
      <div style="flex:1;min-width:0;">
        <div style="font-size:15px;font-weight:700;color:#fff;">${gym.name}</div>
        <div style="font-size:11px;color:rgba(255,255,255,.4);margin:2px 0 6px;">📍 ${gym.location}</div>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
          <span style="font-size:12px;color:#D4AF37;">⭐ ${gym.rating}</span>
          <span style="font-size:11px;color:rgba(255,255,255,.5);">From <strong style="color:#fff;">${gym.price}/day</strong></span>
          ${gym.badge ? `<span style="font-size:8px;font-weight:800;letter-spacing:1px;padding:3px 7px;border-radius:3px;background:rgba(212,175,55,.15);color:#D4AF37;">${gym.badge}</span>` : ''}
        </div>
      </div>
      <div style="font-size:20px;color:rgba(212,175,55,.3);">›</div>
    </div>
  `).join('');
}

/* ══════════════════════════════════════
   FEATURED CARDS
══════════════════════════════════════ */
function renderFeaturedCards() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;

  grid.innerHTML = GYM_DATA.map(gym => `
    <div class="gf-card" data-gym-id="${gym.id}">
      <div class="gf-card-img">
        <img src="${gym.img}" alt="${gym.name}" loading="lazy" onerror="this.style.display='none'">
        ${gym.badge ? `<div class="gf-card-badge">${gym.badge}</div>` : ''}
      </div>
      <div class="gf-card-body">
        <div class="gf-card-name">${gym.name}</div>
        <div class="gf-card-loc">📍 ${gym.location}</div>
        <div class="gf-card-meta">
          <span class="gf-card-rating">⭐ ${gym.rating}</span>
          <span class="gf-card-price">${gym.price}/day</span>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.gf-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.gymId);
      selectGym(id);
      showToast(`📍 ${GYM_DATA.find(g=>g.id===id)?.name}`, 'gold', 1800);
    });
  });
}

/* ══════════════════════════════════════
   BOOKING CALENDAR
══════════════════════════════════════ */
const CAL_DAYS   = ['Mo','Tu','We','Th','Fr','Sa','Su'];
const CAL_TAKEN  = new Set([3, 7, 11, 16, 20, 24]);
const CAL_OFFSET = 3;
let   selCalDay  = 15;

const PKG_PRICES = { 'Day Pass':'$30', 'Weekly':'$160', 'Monthly':'$550' };

function renderCalendar() {
  const cal = document.getElementById('calGrid');
  if (!cal) return;

  let html = CAL_DAYS.map(d => `<div class="cal-day hdr">${d}</div>`).join('');

  for (let i = 0; i < CAL_OFFSET; i++) {
    html += `<div class="cal-day empty"></div>`;
  }

  for (let i = 1; i <= 31; i++) {
    const taken = CAL_TAKEN.has(i);
    let cls = 'cal-day';
    if (i === selCalDay) cls += ' today';
    if (taken) cls += ' taken';
    const click = taken ? '' : `onclick="selectCalDay(${i})"`;
    html += `<div class="${cls}" ${click}>${i}</div>`;
  }

  cal.innerHTML = html;
}

window.selectCalDay = function(d) {
  selCalDay = d;
  renderCalendar();
  const el = document.getElementById('selectedDate');
  if (el) el.textContent = `May ${d}`;
};

window.selectPkg = function(el) {
  document.querySelectorAll('.pkg').forEach(p => p.classList.remove('selected'));
  el.classList.add('selected');
  const name    = el.querySelector('.pkg-name').textContent;
  const pkgEl   = document.getElementById('selectedPkg');
  const totalEl = document.getElementById('totalPrice');
  if (pkgEl)   pkgEl.textContent   = name;
  if (totalEl) totalEl.textContent = PKG_PRICES[name] || '';
};

/* ══════════════════════════════════════
   COMPARE BARS ANIMATE
══════════════════════════════════════ */
function animateCompareBars() {
  setTimeout(() => {
    document.querySelectorAll('.bar-fill').forEach(b => {
      b.style.width = (b.dataset.w || 0) + '%';
    });
  }, 500);
}

/* ══════════════════════════════════════
   TOAST
══════════════════════════════════════ */
function showToast(message, colorType = 'gold', duration = 2000) {
  const color = colorType === 'gold' ? '#D4AF37' : '#00d4ff';
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed;bottom:28px;right:28px;z-index:9999;
    background:rgba(10,12,20,.96);border-left:4px solid ${color};
    color:#fff;padding:12px 20px;border-radius:4px;
    font-family:'Rajdhani',sans-serif;font-size:15px;letter-spacing:.5px;
    box-shadow:0 4px 20px rgba(0,0,0,.5);opacity:0;
    transition:opacity .3s;pointer-events:none;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => (toast.style.opacity = '1'));
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 320);
  }, duration);
}

/* ══════════════════════════════════════
   SEARCH
══════════════════════════════════════ */
function doSearch() {
  const q = (document.getElementById('heroSearch')?.value || '').toLowerCase().trim();
  if (!q) return;

  const match = GYM_DATA.find(g =>
    g.name.toLowerCase().includes(q) ||
    g.location.toLowerCase().includes(q)
  );

  if (match && map) {
    window.setMapTab?.('map');
    map.flyTo([match.lat, match.lng], 13, { animate: true, duration: 1.2 });
    selectGym(match.id);
    showToast(`Found: ${match.name}`, 'gold', 2500);
  } else {
    showToast(`No results for "${q}"`, 'cyan', 2000);
  }
}

/* ══════════════════════════════════════
   DOMContentLoaded
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {

  injectLeafletStyle();
  initLeafletMap();
  initTabs();
  renderFeaturedCards();
  renderCalendar();
  animateCompareBars();

  // Update gym count display
  const countEl = document.getElementById('mapGymCount');
  if (countEl) countEl.textContent = GYM_DATA.length;

  /* Radius slider */
  const slider      = document.getElementById('radiusSlider');
  const radiusValEl = document.getElementById('radiusVal');
  slider?.addEventListener('input', () => {
    const km = parseInt(slider.value);
    if (radiusValEl)  radiusValEl.textContent = `${km} km`;
    if (radiusCircle) radiusCircle.setRadius(km * 1000);
  });

  /* Zoom */
  document.getElementById('zoomIn')?.addEventListener('click',  () => map?.zoomIn());
  document.getElementById('zoomOut')?.addEventListener('click', () => map?.zoomOut());

  /* Map filter checkboxes */
  document.querySelectorAll('.map-filter-check').forEach(check => {
    check.addEventListener('change', () => {
      const showPro   = document.getElementById('filterPro')?.checked;
      const showChamp = document.getElementById('filterChamp')?.checked;
      let count = 0;

      markers.forEach(({ gym, marker }) => {
        const visible =
          !gym.badge ||
          (gym.badge === 'PRO VERIFIED'       && showPro)   ||
          (gym.badge === 'CHAMPIONSHIP LEVEL' && showChamp);

        if (visible) { marker.addTo(map); count++; }
        else         { marker.remove(); }
      });

      const el = document.getElementById('mapGymCount');
      if (el) el.textContent = count;
      showToast(`Showing ${count} gyms`, 'cyan', 1500);
    });
  });

  /* Search */
  document.getElementById('heroSearchBtn')?.addEventListener('click', doSearch);
  document.getElementById('heroSearch')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') doSearch();
  });

  /* Reset filters */
  document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
    document.querySelectorAll('.map-filter-check').forEach(c => (c.checked = true));
    if (map) markers.forEach(({ marker }) => marker.addTo(map));
    const el = document.getElementById('mapGymCount');
    if (el) el.textContent = GYM_DATA.length;
    showToast('Filters reset', 'cyan', 1500);
  });

  /* Book Now */
  document.querySelector('.book-btn')?.addEventListener('click', () => {
    if (typeof openPayment === 'function') openPayment();
  });

  /* View Full Profile */
  document.querySelector('.gf-dp-cta')?.addEventListener('click', () => {
    const gym = GYM_DATA.find(g => g.id === activeGymId);
    showToast(`Opening profile: ${gym?.name}`, 'gold', 2000);
  });

});

/* ══════════════════════════════════════
   GLOBALS
══════════════════════════════════════ */
window.selectGym = selectGym;
window.showToast = showToast;