const IS_LOCAL_HOST =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";

const API_BASE = window.location.origin;
let HAS_BACKEND = IS_LOCAL_HOST;
const LIVE_SYNC_STORAGE_KEY = "grad_fm_live_sync_v1";

function loadPersistedLiveSync() {
  try {
    const raw = localStorage.getItem(LIVE_SYNC_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch (_) {
    return null;
  }
}

function savePersistedLiveSync(payload) {
  try {
    localStorage.setItem(LIVE_SYNC_STORAGE_KEY, JSON.stringify({
      updatedAt: Date.now(),
      liveByChannel: payload.liveByChannel || liveByChannel,
      history: payload.history || TRACKS.slice(0, 80)
    }));
  } catch (_) {}
}

const ADMIN_PASS_KEY = "grad_fm_admin_pass";
const ADMIN_HASH_ROUTE = "#/admin-grad";

const JINGLE_URLS = [
  "media/jingles/Grad_Jingle1.mp3",
  "media/jingles/Grad_Jingle2.mp3",
  "media/jingles/Grad_Jingle3.mp3",
  "media/jingles/Grad_Jingle4.mp3",
  "media/jingles/Grad_Jingle5.mp3"
];

const SOLID_ICONS = {
  home: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l9 7.8V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.2L12 3z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 3a7.5 7.5 0 1 1 4.74 13.32l4.72 4.72-1.42 1.42-4.72-4.72A7.5 7.5 0 0 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.1 5.4L20 9.5l-5.9 2.1L12 17l-2.1-5.4L4 9.5l5.9-2.1L12 2zm7 12l1.2 3 3 1.2-3 1.2L19 22l-1.2-2.6-3-1.2 3-1.2L19 14zM5.5 15l.9 2.1L8.5 18l-2.1.9-.9 2.1-.9-2.1L2.5 18l2.1-.9.9-2.1z"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a3.5 3.5 0 0 1 3.5 3.5v6a3.5 3.5 0 0 1-7 0v-6A3.5 3.5 0 0 1 12 2zM6.5 11a1 1 0 0 1 2 0 3.5 3.5 0 0 0 7 0 1 1 0 0 1 2 0 5.5 5.5 0 0 1-4.5 5.41V19.5h2.5a1 1 0 1 1 0 2h-7a1 1 0 1 1 0-2H11v-3.09A5.5 5.5 0 0 1 6.5 11z"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zm1-15h-2v5.4l3.8 2.3 1-1.7-2.8-1.7V7z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="#FFD55A"><circle cx="12" cy="12" r="5"/><rect x="11" y="1.5" width="2" height="3.5" rx="1"/><rect x="11" y="19" width="2" height="3.5" rx="1"/><rect x="1.5" y="11" width="3.5" height="2" rx="1"/><rect x="19" y="11" width="3.5" height="2" rx="1"/><rect x="4.2" y="5.6" width="2" height="3.2" rx="1" transform="rotate(-45 5.2 7.2)"/><rect x="17.8" y="15.2" width="2" height="3.2" rx="1" transform="rotate(-45 18.8 16.8)"/><rect x="17.2" y="6.2" width="3.2" height="2" rx="1" transform="rotate(-45 18.8 7.2)"/><rect x="3.6" y="15.8" width="3.2" height="2" rx="1" transform="rotate(-45 5.2 16.8)"/></svg>`,
  radio: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.5 5.5L8.2 9.4 17 4.1l1.5 1.4zM4 10h16a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm4.5 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm4.5 1h6v1.6h-6V14zm0 2.6h6v1.6h-6v-1.6z"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#ffffff"><path d="M21.9 3.6c-.4-.3-1-.4-1.5-.2L2.8 10.2c-.6.2-1 .8-1 1.4 0 .6.4 1.2 1 1.4l4.5 1.5 1.7 5.3c.2.5.6.9 1.1 1 .5.1 1-.1 1.3-.5l2.6-3.1 4.6 3.4c.3.2.6.3.9.3.2 0 .5-.1.7-.2.4-.2.7-.6.8-1.1l2.5-15.1c.1-.5-.1-1-.6-1.3zM9.8 14.3l8.4-7.4-6.7 8.5-.3 3.2-1.4-4.3z"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" width="18" height="18" fill="#FFD55A"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  play: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`,
  volume: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z"/></svg>`,
  back: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M15.4 7.4L14 6l-6 6 6 6 1.4-1.4L10.8 12z"/></svg>`
};

function renderStaticIcons() {
  document.getElementById("ico-home").innerHTML = `<span class="solid-ico">${SOLID_ICONS.home}</span>`;
  document.getElementById("ico-search").innerHTML = `<span class="solid-ico">${SOLID_ICONS.search}</span>`;
  document.getElementById("ico-new").innerHTML = `<span class="solid-ico">${SOLID_ICONS.sparkles}</span>`;
  document.getElementById("ico-podcasts").innerHTML = `<span class="solid-ico">${SOLID_ICONS.mic}</span>`;
  document.getElementById("ico-history").innerHTML = `<span class="solid-ico">${SOLID_ICONS.clock}</span>`;
  document.getElementById("ico-sun").innerHTML = `<span class="solid-ico">${SOLID_ICONS.sun}</span>`;
  document.getElementById("footer-tg-ico").innerHTML = SOLID_ICONS.telegram;
  document.getElementById("footer-heart-ico").innerHTML = SOLID_ICONS.heart;
  document.getElementById("volIconWrap").innerHTML = `<span class="solid-ico">${SOLID_ICONS.volume}</span>`;
}

const GRAD_SVG_PATHS = `
  <path fill-rule="evenodd" clip-rule="evenodd" d="M320 42 L333 128 L368 106 L345 141 L410 150 L345 159 L368 194 L333 172 L320 258 L307 172 L272 194 L295 159 L230 150 L295 141 L272 106 L307 128 Z M320 137 A13 13 0 1 0 320 163 A13 13 0 1 0 320 137 Z" fill="currentColor"/>
  <path d="M298 40 C235 55, 200 105, 200 150 C200 195, 235 245, 298 260 C252 240, 222 198, 222 150 C222 102, 252 60, 298 40 Z" fill="currentColor"/>
  <path d="M342 40 C405 55, 440 105, 440 150 C440 195, 405 245, 342 260 C388 240, 418 198, 418 150 C418 102, 388 60, 342 40 Z" fill="currentColor"/>
  <polygon points="105,15 212,92 203,108 156,88" fill="currentColor"/>
  <polygon points="22,60 198,125 194,143 92,122 45,92" fill="currentColor"/>
  <polygon points="52,158 195,154 202,172 108,186 78,176" fill="currentColor"/>
  <polygon points="108,225 212,184 224,200 154,230" fill="currentColor"/>
  <polygon points="164,282 232,212 246,222 222,258" fill="currentColor"/>
  <polygon points="535,15 428,92 437,108 484,88" fill="currentColor"/>
  <polygon points="618,60 442,125 446,143 548,122 595,92" fill="currentColor"/>
  <polygon points="588,158 445,154 438,172 532,186 562,176" fill="currentColor"/>
  <polygon points="532,225 428,184 416,200 486,230" fill="currentColor"/>
  <polygon points="476,282 408,212 394,222 418,258" fill="currentColor"/>
`;

const LOGOS = {
  cringeClubCover: "assets/cringe-club.jpg",
  trackDefault: "svg-gold"
};

// Автоматически сгенерировано batch_download.py
const GENERATED_AUDIO_SOURCES = {
  "day": [
    {
      "title": "дора, МЭЙБИ БЭЙБИ — Барбисайз",
      "artist": "дора",
      "url": "media/tracks/day/001_дора_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 184
    },
    {
      "title": "дора — Дорадура (Премьера клипа)",
      "artist": "дора",
      "url": "media/tracks/day/002_дора_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 129
    },
    {
      "title": "Toxi$, Дора – ЗНАК | Official Audio | 2026",
      "artist": "TOXIS",
      "url": "media/tracks/day/003_дора_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 216
    },
    {
      "title": "Платина - Санта Клаус",
      "artist": "Платина",
      "url": "media/tracks/day/005_платина_2.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 122
    },
    {
      "title": "Jakone, A.V.G - Платина",
      "artist": "GOLDEN SOUND",
      "url": "media/tracks/day/006_платина_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 103
    },
    {
      "title": "ПОШЛАЯ МОЛЛИ -  ПОРНХАБ КРИСМАС КЛАБ",
      "artist": "ПОШЛАЯ МОЛЛИ",
      "url": "media/tracks/day/009_пошлая_молли_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 246
    },
    {
      "title": "Kai Angel - gladiator (Official Music Video)",
      "artist": "kai angel",
      "url": "media/tracks/day/010_kai_angel_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 103
    },
    {
      "title": "Kai Angel - im all blessed the fuck up («damage» Album, 2025)",
      "artist": "VIPERR MUSIC",
      "url": "media/tracks/day/011_kai_angel_2.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 215
    },
    {
      "title": "Kai Angel - are you happy (official music video)",
      "artist": "kai angel",
      "url": "media/tracks/day/012_kai_angel_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 192
    },
    {
      "title": "9mice - your love (Official Music Video)",
      "artist": "viperrviperrviperr",
      "url": "media/tracks/day/013_9mice_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 120
    },
    {
      "title": "Kai Angel & 9mice - LIPSTICK (Official Music Video)",
      "artist": "viperrviperrviperr",
      "url": "media/tracks/day/014_9mice_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 252
    },
    {
      "title": "madk1d, VILLIAN - 8 миля (official music video)",
      "artist": "madk1d",
      "url": "media/tracks/day/016_madk1d_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 116
    },
    {
      "title": "madk1d - дырки в штанах (music video)",
      "artist": "madk1d",
      "url": "media/tracks/day/017_madk1d_2.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 108
    },
    {
      "title": "VILLIAN, madk1d - ДИНАСТИЯ (official music video)",
      "artist": "VILLIAN",
      "url": "media/tracks/day/018_madk1d_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 165
    },
    {
      "title": "серега пират - я взлетаю вверх (prod. LIVING PUFF)",
      "artist": "СЕРЕГА ПИРАТ МУЗЫКА",
      "url": "media/tracks/day/020_серега_пират_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 158
    },
    {
      "title": "Voskresenskii - Стиралка [Official Music Video]",
      "artist": "Voskresenskii",
      "url": "media/tracks/day/022_voskresenskii_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 126
    },
    {
      "title": "Voskresenskii - Не доверяю (Official video)",
      "artist": "WHY Z MUSIC",
      "url": "media/tracks/day/023_voskresenskii_2.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 147
    },
    {
      "title": "Voskresenskii - Еду по Москве [Official Music Video]",
      "artist": "Voskresenskii",
      "url": "media/tracks/day/024_voskresenskii_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 82
    },
    {
      "title": "Lida - Грустный реп (with low honor) (slowed and best part)",
      "artist": "Hello23",
      "url": "media/tracks/day/025_lida_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 85
    },
    {
      "title": "LIDA - Грустный реп (HARDSTYLE REMIX)",
      "artist": "sexy | hard",
      "url": "media/tracks/day/026_lida_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 129
    },
    {
      "title": "LIDA Feat. Tenderlybae — Грустный Реп (Official Audio) (Дикий Слэм)",
      "artist": "proto",
      "url": "media/tracks/day/027_lida_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 160
    },
    {
      "title": "Big Baby Tape – Brigada",
      "artist": "ShineShineShine",
      "url": "media/tracks/day/031_big_baby_tape_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 150
    },
    {
      "title": "Big Baby Tape - Wasabi (Dragonborn)",
      "artist": "New Rap Music",
      "url": "media/tracks/day/033_big_baby_tape_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 175
    },
    {
      "title": "Aarne, Toxi$, Big Baby Tape - NOBODY",
      "artist": "Aarne",
      "url": "media/tracks/day/034_toxi_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 179
    },
    {
      "title": "вата",
      "artist": "CUPSIZE",
      "url": "media/tracks/day/039_cupsize_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 144
    },
    {
      "title": "163ONMYNECK -  ВЫКЛЮЧАТЕЛЬ",
      "artist": "163ONMYNECK",
      "url": "media/tracks/day/040_163onmyneck_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 101
    },
    {
      "title": "OG Buda, 163ONMYNECK – SST",
      "artist": "OG BUDA",
      "url": "media/tracks/day/042_163onmyneck_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 127
    },
    {
      "title": "BUSHIDO ZHO - Где бы я ни был",
      "artist": "BUSHIDO ZHO",
      "url": "media/tracks/day/043_bushido_zho_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 145
    },
    {
      "title": "днями и ночами",
      "artist": "BUSHIDO ZHO, Scally Milano, Полка",
      "url": "media/tracks/day/044_bushido_zho_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 142
    },
    {
      "title": "AARNE, BUSHIDO ZHO & ATL FT. АДЛИН - ЧУВСТВА (Lyrics Video)| текст песни",
      "artist": "heellzy",
      "url": "media/tracks/day/045_bushido_zho_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 155
    },
    {
      "title": "Сталкер",
      "artist": "Scally Milano",
      "url": "media/tracks/day/046_scally_milano_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 124
    },
    {
      "title": "Бандито",
      "artist": "Scally Milano, uglystephan",
      "url": "media/tracks/day/048_scally_milano_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 133
    },
    {
      "title": "Skamming Shit",
      "artist": "uglystephan",
      "url": "media/tracks/day/049_uglystephan_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 100
    },
    {
      "title": "Kash Routine (feat. Шайни)",
      "artist": "uglystephan, Шайни",
      "url": "media/tracks/day/050_uglystephan_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 156
    },
    {
      "title": "uglystephan  — Хэллоу Китти",
      "artist": "uglystephan",
      "url": "media/tracks/day/051_uglystephan_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 157
    },
    {
      "title": "2hollis - jeans (official video)",
      "artist": "2hollis",
      "url": "media/tracks/day/052_2hollis_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 181
    },
    {
      "title": "2hollis - poster boy (official audio)",
      "artist": "2hollis",
      "url": "media/tracks/day/053_2hollis_2.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 121
    },
    {
      "title": "2hollis - i2i (Audio)",
      "artist": "2hollis",
      "url": "media/tracks/day/054_2hollis_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 117
    },
    {
      "title": "K/DA - VILLAIN (Lyrics) ft. Madison Beer, Kim Petras",
      "artist": "Royal Vibes",
      "url": "media/tracks/day/057_villian_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 199
    },
    {
      "title": "Mary Gu, OG Buda — толстовка (Official Audio)",
      "artist": "Mary Gu",
      "url": "media/tracks/day/058_og_buda_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 137
    },
    {
      "title": "Aarne, Toxi$, Og Buda - NaNaNa",
      "artist": "Aarne",
      "url": "media/tracks/day/059_og_buda_2.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 176
    },
    {
      "title": "VILLIAN, OG Buda - 101 причина (official music video) prod by OSA",
      "artist": "VILLIAN",
      "url": "media/tracks/day/060_og_buda_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 144
    },
    {
      "title": "GONE.Fludd — КОД ГИАС",
      "artist": "GONE.Fludd",
      "url": "media/tracks/day/061_gonefludd_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 139
    },
    {
      "title": "Heronwater - Нагреваю (Official lyrics video)",
      "artist": "Heroinwater",
      "url": "media/tracks/day/064_heronwater_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 211
    },
    {
      "title": "Heroinwater, DooMee - Промо (Official Audio)",
      "artist": "LEANCOGNITOCRY",
      "url": "media/tracks/day/066_heronwater_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 179
    },
    {
      "title": "FRIENDLY THUG 52 NGG - AMMO",
      "artist": "FRIENDLY THUG 52 NGG",
      "url": "media/tracks/day/067_friendly_thug_52_ngg_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 144
    },
    {
      "title": "FRIENDLY THUG 52 NGG - Sladki Snov Rapper 2",
      "artist": "FRIENDLY THUG 52 NGG",
      "url": "media/tracks/day/068_friendly_thug_52_ngg_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 134
    },
    {
      "title": "FRIENDLY THUG 52 NGG - Aist",
      "artist": "FRIENDLY THUG 52 NGG",
      "url": "media/tracks/day/069_friendly_thug_52_ngg_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 148
    },
    {
      "title": "ICEGERGERT, Zivert — БАНК (Official Audio)",
      "artist": "GAZ LIVE",
      "url": "media/tracks/day/073_icegergert_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 178
    },
    {
      "title": "ICEGERGERT, SKY RAE — Наследство (Official Audio)",
      "artist": "GAZ LIVE",
      "url": "media/tracks/day/074_icegergert_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 131
    },
    {
      "title": "ICEGERGERT, A-This 52 -  Не виновен (Альбом «AMEN»)",
      "artist": "GAZ LIVE",
      "url": "media/tracks/day/075_icegergert_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 165
    },
    {
      "title": "Lizer & Mayot - Гори (prod. by BMB SpaceKid)",
      "artist": "Lizer",
      "url": "media/tracks/day/076_mayot_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 178
    },
    {
      "title": "MAYOT - High",
      "artist": "MAYOT",
      "url": "media/tracks/day/077_mayot_2.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 147
    },
    {
      "title": "Платина - Abu Dhabi Ba6y (feat. OG Buda & MAYOT) (Official Audio)",
      "artist": "Платина",
      "url": "media/tracks/day/078_mayot_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 180
    },
    {
      "title": "КУОК – Apathy Theme / альбом IMAGO",
      "artist": "КУОК",
      "url": "media/tracks/day/079_куок_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 309
    },
    {
      "title": "КУОК – Я ИДУ ИСКАТЬ (prod. Quok & Gore Ocean) | Официальный клип 2019",
      "artist": "КУОК",
      "url": "media/tracks/day/080_куок_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 186
    },
    {
      "title": "Boulevard Depo ft. PowerPuff Luv — КАЩЕНКО (Official Video, 2018)",
      "artist": "Boulevard Depo",
      "url": "media/tracks/day/082_boulevard_depo_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 172
    },
    {
      "title": "Boulevard Depo — Angry Toy$ [Prod. Ray Qwa]",
      "artist": "Boulevard Depo",
      "url": "media/tracks/day/083_boulevard_depo_2.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 125
    },
    {
      "title": "Lizer — Между Нами",
      "artist": "Lizer",
      "url": "media/tracks/day/085_lizer_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 260
    },
    {
      "title": "LIZER - Корабли | Official Audio",
      "artist": "WOW TV",
      "url": "media/tracks/day/086_lizer_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 175
    },
    {
      "title": "Lizer  - Пачка Сигарет (prod. by boyfifty)",
      "artist": "Lizer",
      "url": "media/tracks/day/087_lizer_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 172
    },
    {
      "title": "JEEMBO & BATO - Full House (Feat. TVETH)",
      "artist": "JEEMBO",
      "url": "media/tracks/day/088_jeembo_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 172
    },
    {
      "title": "JEEMBO - UNDERWAY",
      "artist": "JEEMBO",
      "url": "media/tracks/day/089_jeembo_2.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 152
    },
    {
      "title": "JEEMBO — 0000000",
      "artist": "JEEMBO",
      "url": "media/tracks/day/090_jeembo_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 147
    },
    {
      "title": "TVETH — ПОЧЕМУ (feat. doubt boy) | Official Audio",
      "artist": "TVETH",
      "url": "media/tracks/day/091_tveth_1.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 201
    },
    {
      "title": "TVETH — INT (Prod. by DEVILSHYTINMYEYEZ) | Official Audio",
      "artist": "TVETH",
      "url": "media/tracks/day/092_tveth_2.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 127
    },
    {
      "title": "Daytona",
      "artist": "TVETH, TVETH, SOUTHGARDEN",
      "url": "media/tracks/day/093_tveth_3.mp3",
      "wave": "day",
      "isNew": false,
      "durationSec": 152
    },
    {
      "title": "Катюха",
      "artist": "whitek3d",
      "url": "media/tracks/day/094_whitek3d_1.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 77
    },
    {
      "title": "whitek3d — POLVEKA",
      "artist": "игрок в роблокс 2013",
      "url": "media/tracks/day/096_whitek3d_3.mp3",
      "wave": "day",
      "isNew": true,
      "durationSec": 96
    }
  ],
  "night": [
    {
      "title": "The Odyssey | Imperial Orchestra",
      "artist": "Imperial Orchestra",
      "url": "media/tracks/night/001_imperial_orchestra_1.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 978
    },
    {
      "title": "Formula 1 — Hans Zimmer (OST F1 The Movie) | Live by Imperial Orchestra",
      "artist": "Imperial Orchestra",
      "url": "media/tracks/night/002_imperial_orchestra_2.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 406
    },
    {
      "title": "Dune: Part Three Trailer | Imperial Orchestra",
      "artist": "Imperial Orchestra",
      "url": "media/tracks/night/003_imperial_orchestra_3.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 146
    },
    {
      "title": "Norbie x Olya Holiday - A lot to say (Official Lyric Video) (2026)",
      "artist": "Norbie🎭",
      "url": "media/tracks/night/004_оля_холидей_1.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 301
    },
    {
      "title": "akiaura, Olya Holiday - Isolated Dream",
      "artist": "akiaura",
      "url": "media/tracks/night/005_оля_холидей_2.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 158
    },
    {
      "title": "Who's Right? (ft. Olya Holiday) [Official Music Video]",
      "artist": "SherlockOm Music",
      "url": "media/tracks/night/006_оля_холидей_3.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 214
    },
    {
      "title": "ток",
      "artist": "zhanulka",
      "url": "media/tracks/night/008_жанулька_2.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 173
    },
    {
      "title": "zhanulka - ты похож на кота (ПРЕМЬЕРА КЛИПА, 2021)",
      "artist": "zhanulka",
      "url": "media/tracks/night/009_жанулька_3.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 178
    },
    {
      "title": "For the ones who spent years feeling unseen — Quiet Rooms (Official Audio) | Emotional Pop",
      "artist": "MSM Universe",
      "url": "media/tracks/night/013_quiet_rooms_1.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 215
    },
    {
      "title": "The Unwritten Road-Quiet Rooms (Official Audio)",
      "artist": "The Unwritten Road",
      "url": "media/tracks/night/014_quiet_rooms_2.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 310
    },
    {
      "title": "Quiet Rooms Inside My Head - Lost Future (Official Audio)",
      "artist": "Lost Future",
      "url": "media/tracks/night/015_quiet_rooms_3.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 217
    },
    {
      "title": "Velvet Strings- A must listen",
      "artist": "RandomStuff",
      "url": "media/tracks/night/016_velvet_strings_1.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 300
    },
    {
      "title": "Velvet Strings (The Harmony of the Down Forest) | Chillout & Relax Album",
      "artist": "RHYTM & CHAOS",
      "url": "media/tracks/night/018_velvet_strings_3.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 7099
    },
    {
      "title": "MIDNIGHT TAPE",
      "artist": "NoiZeeToYz",
      "url": "media/tracks/night/019_midnight_tape_1.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 284
    },
    {
      "title": "Astrality & Tape Angel - Midnight Zone",
      "artist": "Selected.",
      "url": "media/tracks/night/020_midnight_tape_2.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 172
    },
    {
      "title": "Chamber L'Orchestre de Chambre Noir 07 Another Conversation",
      "artist": "666999",
      "url": "media/tracks/night/022_chamber_noir_1.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 206
    },
    {
      "title": "Chamber L'Orchestre de Chambre Noir 11 La Danse Des Coers Brisés instrumental",
      "artist": "666999",
      "url": "media/tracks/night/023_chamber_noir_2.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 211
    },
    {
      "title": "pyrokinesis — отказываю небу",
      "artist": "pyrokinesis",
      "url": "media/tracks/night/025_pyrokinesis_1.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 215
    },
    {
      "title": "Сигаретка без кнопки",
      "artist": "pyrokinesis, pyrokinesis",
      "url": "media/tracks/night/026_pyrokinesis_2.mp3",
      "wave": "night",
      "isNew": true,
      "durationSec": 183
    },
    {
      "title": "videoGames Over",
      "artist": "pyrokinesis, pyrokinesis",
      "url": "media/tracks/night/027_pyrokinesis_3.mp3",
      "wave": "night",
      "isNew": false,
      "durationSec": 243
    }
  ]
};

function shuffleTrackDeck(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

const waveDecks = {
  day: { items: [], pos: 0, lastUrl: "" },
  night: { items: [], pos: 0, lastUrl: "" }
};

function pickFromGeneratedWave(channelId) {
  const waveKey = channelId === "grad-night" ? "night" : "day";
  const sourceList = (typeof GENERATED_AUDIO_SOURCES !== "undefined" && GENERATED_AUDIO_SOURCES[waveKey]) || [];
  if (!sourceList.length) return null;

  const deck = waveDecks[waveKey];
  if (!deck.items.length || deck.pos >= deck.items.length) {
    let nextDeck = shuffleTrackDeck(sourceList);
    if (nextDeck.length > 1 && deck.lastUrl && nextDeck[0].url === deck.lastUrl) {
      const swapIdx = 1 + Math.floor(Math.random() * (nextDeck.length - 1));
      const tmp = nextDeck[0];
      nextDeck[0] = nextDeck[swapIdx];
      nextDeck[swapIdx] = tmp;
    }
    deck.items = nextDeck;
    deck.pos = 0;
  }

  const picked = deck.items[deck.pos];
  deck.pos += 1;
  deck.lastUrl = picked.url || "";

  return {
    title: picked.title || "Без названия",
    artist: picked.artist || "ГРАДЪ FM",
    url: picked.url || "",
    streamUrl: picked.url || "",
    wave: picked.wave || waveKey,
    isNew: Boolean(picked.isNew),
    durationSec: Number(picked.durationSec) || 180
  };
}

const SHARED_POOL = {
  day: (GENERATED_AUDIO_SOURCES.day || []).map((t) => ({
    ...t,
    streamUrl: t.url || ""
  })),
  night: (GENERATED_AUDIO_SOURCES.night || []).map((t) => ({
    ...t,
    streamUrl: t.url || ""
  }))
};

function getPoolForChannel(channelId) {
  return channelId === "grad-night" ? SHARED_POOL.night : SHARED_POOL.day;
}

function getEffectiveChannelId() {
  if (state.activeChannelId) return state.activeChannelId;
  return "grad-main";
}

function getSyncedNowMs() {
  return Date.now() + (state.clockOffsetMs || 0);
}

function createSlotForChannel(channelId, anchorNowMs = getSyncedNowMs()) {
  const picked = pickFromGeneratedWave(channelId);
  const pool = getPoolForChannel(channelId);
  const fallback = pool[0] || {
    title: "ГРАДЪ FM — Эфир",
    artist: "ГРАДЪ FM",
    url: "",
    streamUrl: "",
    isNew: false,
    durationSec: 180
  };
  const trk = picked || fallback;
  const jingleIdx = Math.floor(Math.random() * JINGLE_URLS.length) + 1;
  const jingleDur = 4;
  const trackDur = Number(trk.durationSec) || 180;
  const startedAt = anchorNowMs;
  const trackStartedAt = startedAt + jingleDur * 1000;
  const endsAt = trackStartedAt + trackDur * 1000;
  const resolvedStream = HAS_BACKEND
    ? `${API_BASE}/api/stream?channel=${encodeURIComponent(channelId)}`
    : (trk.url || trk.streamUrl || "");

  return {
    id: `slot-${channelId}-${startedAt}-${Math.floor(Math.random() * 100000)}`,
    time: new Date(startedAt).toTimeString().slice(0, 5),
    hour: `${String(new Date(startedAt).getHours()).padStart(2, "0")}:00`,
    day: "today",
    channel: channelId,
    title: trk.title,
    artist: trk.artist,
    durationSec: trackDur,
    startedAt,
    trackStartedAt,
    endsAt,
    isNew: Boolean(trk.isNew),
    url: trk.url || "",
    streamUrl: resolvedStream,
    jingle: {
      id: `jingle-${jingleIdx}`,
      index: jingleIdx,
      file: `Grad_Jingle${jingleIdx}.mp3`,
      title: `Джингл ${jingleIdx}`,
      artist: "ГРАДЪ FM",
      durationSec: jingleDur,
      url: `media/jingles/Grad_Jingle${jingleIdx}.mp3`
    }
  };
}

function buildInitialHistoryForChannel(channelId, activeSlot) {
  const pool = shuffleTrackDeck(getPoolForChannel(channelId));
  const list = [{ ...activeSlot, channel: channelId }];

  for (let i = 1; i <= Math.min(16, pool.length); i++) {
    const trk = pool[i % pool.length];
    const tMs = activeSlot.startedAt - i * 180 * 1000;
    const d = new Date(tMs);
    list.push({
      id: `hist-init-${channelId}-${i}`,
      time: d.toTimeString().slice(0, 5),
      hour: `${String(d.getHours()).padStart(2, "0")}:00`,
      day: "today",
      channel: channelId,
      title: trk.title,
      artist: trk.artist,
      startedAt: tMs,
      trackStartedAt: tMs,
      isNew: Boolean(trk.isNew),
      url: trk.url || "",
      streamUrl: trk.url || trk.streamUrl || ""
    });
  }

  return list;
}

function recordTrackInHistory(trackItem) {
  if (!trackItem || !trackItem.title) return;
  const ch = trackItem.channel || getEffectiveChannelId();
  const entry = {
    id: trackItem.id || `hist-${ch}-${Date.now()}`,
    time: trackItem.time || new Date().toTimeString().slice(0, 5),
    hour: trackItem.hour || `${String(new Date().getHours()).padStart(2, "0")}:00`,
    day: trackItem.day || "today",
    channel: ch,
    title: trackItem.title,
    artist: trackItem.artist,
    startedAt: trackItem.startedAt || Date.now(),
    trackStartedAt: trackItem.trackStartedAt || trackItem.startedAt || Date.now(),
    isNew: Boolean(trackItem.isNew),
    url: trackItem.url || "",
    streamUrl: trackItem.streamUrl || trackItem.url || ""
  };

  TRACKS = [entry, ...TRACKS.filter((t) => t.id !== entry.id)].slice(0, 150);
}

function getChannelHistory(channelId) {
  const ch = channelId || getEffectiveChannelId();
  const pool = getPoolForChannel(ch);
  const poolTitles = new Set(pool.map((p) => `${p.title}__${p.artist}`));
  const matches = TRACKS.filter((t) => {
    if (t.channel === ch) return true;
    return poolTitles.has(`${t.title}__${t.artist}`);
  });

  if (matches.length) return matches;
  const fallbackSlot = liveByChannel[ch] || createSlotForChannel(ch, getSyncedNowMs());
  return buildInitialHistoryForChannel(ch, fallbackSlot);
}

function buildLocalOneHourEpisode(existingCount = 0) {
  const segments = [];
  let elapsed = 0;
  let idx = 0;
  const combined = shuffleTrackDeck([...SHARED_POOL.day, ...SHARED_POOL.night]);
  const hostLines = [
    "Ведущий: добро пожаловать в CRINGE CLUB — час плотного звука и внештатных вставок.",
    "Ведущий: следующая пачка треков без тормозов.",
    "Ведущий: держим волну, не переключаем."
  ];
  const offbeatAds = [
    "Внештатные новости: в Граде внезапно заиграл хороший бит — все в шоке.",
    "Реклама: «Золотая эссенция» — блеск на районе 24/7.",
    "Внештатная сводка: ведущий налил чай и вернулся к пульту."
  ];

  while (elapsed < 3600) {
    const rem = 3600 - elapsed;
    if (idx > 0 && idx % 3 === 0 && rem >= 10) {
      const dur = Math.min(15, rem);
      const isAd = idx % 6 === 0;
      segments.push({
        type: isAd ? "offbeat_ad" : "host",
        start: `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`,
        title: isAd ? "Внештатные новости / Реклама" : "Реплика ведущего",
        artist: isAd ? offbeatAds[idx % offbeatAds.length] : hostLines[idx % hostLines.length],
        durationSec: dur
      });
      elapsed += dur;
    } else {
      const trk = combined[(idx + existingCount) % Math.max(1, combined.length)] || {
        title: "CRINGE CLUB Mix",
        artist: "ГРАДЪ FM",
        durationSec: 180,
        url: ""
      };
      const dur = Math.min(Number(trk.durationSec) || 180, rem);
      segments.push({
        type: "track",
        start: `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`,
        title: trk.title,
        artist: trk.artist,
        url: trk.url || "",
        durationSec: dur
      });
      elapsed += dur;
    }
    idx++;
  }

  const firstPlayable = segments.find((s) => s.url) || { url: "" };
  const now = new Date();
  const dateTag = `${String(now.getDate()).padStart(2, "0")}-${String(now.getMonth() + 1).padStart(2, "0")}-${now.getFullYear()}`;
  return {
    id: `ep-cc-${Date.now()}`,
    title: `#${String(existingCount + 1).padStart(3, "0")} (${dateTag}) • 1Ч`,
    duration: "60:00",
    durationSec: 3600,
    url: firstPlayable.url || "",
    segments,
    tracklist: segments.map((s) => `${s.start} ${s.title}`).join(" • ")
  };
}

function renderChannelLogo(channelId, isSelected) {
  let color = "#5f606b";
  let glow = "none";

  if (isSelected) {
    if (channelId === "grad-main") {
      color = "#FFD55A";
      glow = "drop-shadow(0 0 6px rgba(255, 213, 90, 0.35))";
    } else if (channelId === "grad-night") {
      color = "#60a5fa";
      glow = "drop-shadow(0 0 6px rgba(96, 165, 250, 0.35))";
    }
  }

  return `
    <div class="logo-placeholder logo-channel-box" style="background:#141418; border-radius:10px; padding:6px;">
      <svg viewBox="0 0 640 300" style="width:100%; height:100%; color:${color}; filter:${glow}; transition:0.2s;" fill="none">
        ${GRAD_SVG_PATHS}
      </svg>
    </div>
  `;
}

function renderLogoMarkup(key, variantClass, labelText) {
  const customSrc = LOGOS[key];
  if (customSrc === "svg-gold" || customSrc === "svg-muted") {
    const color = customSrc === "svg-gold" ? "#FFD55A" : "#6b6b76";
    return `
      <div class="logo-placeholder ${variantClass}" style="background:#141418; border-radius:10px; padding:6px;">
        <svg viewBox="0 0 640 300" style="width:100%; height:100%; color:${color};" fill="none">
          ${GRAD_SVG_PATHS}
        </svg>
      </div>
    `;
  }
  if (customSrc) {
    return `
      <div class="logo-placeholder ${variantClass}">
        <img src="${customSrc}" alt="${labelText}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none'">
      </div>
    `;
  }
  return `
    <div class="logo-placeholder ${variantClass}" style="background:#18181d;border:1px dashed rgba(255,255,255,0.2);">
      <span style="font-size:0.75rem;color:#8e8e98;">${labelText}</span>
    </div>
  `;
}

const CHANNELS = [
  { id: "grad-main", name: "Градъ FM" },
  { id: "grad-night", name: "Градъ Night" }
];

const persistedSync = loadPersistedLiveSync();
const initialNow = Date.now();
const initialDaySlot = (persistedSync?.liveByChannel?.["grad-main"] && persistedSync.liveByChannel["grad-main"].endsAt > initialNow)
  ? persistedSync.liveByChannel["grad-main"]
  : createSlotForChannel("grad-main", initialNow);
const initialNightSlot = (persistedSync?.liveByChannel?.["grad-night"] && persistedSync.liveByChannel["grad-night"].endsAt > initialNow)
  ? persistedSync.liveByChannel["grad-night"]
  : createSlotForChannel("grad-night", initialNow);

let liveByChannel = {
  "grad-main": initialDaySlot,
  "grad-night": initialNightSlot
};

let TRACKS = (Array.isArray(persistedSync?.history) && persistedSync.history.length)
  ? persistedSync.history
  : [
      ...buildInitialHistoryForChannel("grad-main", initialDaySlot),
      ...buildInitialHistoryForChannel("grad-night", initialNightSlot)
    ];

savePersistedLiveSync({ liveByChannel, history: TRACKS });

let PODCASTS = [
  {
    id: "cringe-club",
    title: "CRINGE CLUB",
    desc: "Часовые выпуски CRINGE CLUB: треки, джинглы, ведущий и внештатные новости",
    logoKey: "cringeClubCover",
    episodes: JSON.parse(localStorage.getItem("grad_fm_episodes") || "null") || [buildLocalOneHourEpisode(0)]
  }
];

const HOURS = [
  "00:00", "01:00", "02:00", "03:00", "04:00", "05:00",
  "06:00", "07:00", "08:00", "09:00", "10:00", "11:00",
  "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
  "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"
];

let state = {
  page: "home",
  activeChannelId: null,
  isLiveStream: false,
  historyDay: "today",
  historyHour: "all",
  selectedPodcastId: null,
  selectedEpisodeId: null,
  searchQuery: "",
  searchResults: { tracks: [], episodes: [] },
  isGeneratingEpisode: false,
  adminAuthed: Boolean(sessionStorage.getItem(ADMIN_PASS_KEY)),
  adminError: "",
  skipCounter: 0,
  clockOffsetMs: 0,
  currentTrack: initialDaySlot,
  activeSlotId: null,
  playingJingle: false,
  isPlaying: false
};

const audio = document.getElementById("audioEl");
const jingleAudio = new Audio();
const pageContainer = document.getElementById("pageContainer");
const volumeSlider = document.getElementById("volumeSlider");

const CROSSFADE_MS = 650;
let fadeTimer = null;
let jingleFallbackTimer = null;
let streamRetryTimer = null;
let streamRetries = 0;

function getTargetVolume() {
  return Math.max(0, Math.min(1, Number(volumeSlider.value) || 0));
}

function stopFade() {
  if (fadeTimer) {
    clearInterval(fadeTimer);
    fadeTimer = null;
  }
}

function fadeAudioTo(el, targetVol, durationMs = CROSSFADE_MS, onDone = null) {
  stopFade();
  const startVol = typeof el.volume === "number" ? el.volume : 0;
  const clampedTarget = Math.max(0, Math.min(1, targetVol));
  const steps = 14;
  const stepTime = Math.max(15, Math.floor(durationMs / steps));
  let currentStep = 0;

  if (Math.abs(clampedTarget - startVol) < 0.01) {
    el.volume = clampedTarget;
    if (onDone) onDone();
    return;
  }

  fadeTimer = setInterval(() => {
    currentStep += 1;
    const progress = Math.min(1, currentStep / steps);
    el.volume = Math.max(0, Math.min(1, startVol + (clampedTarget - startVol) * progress));
    if (progress >= 1) {
      stopFade();
      if (onDone) onDone();
    }
  }, stepTime);
}

function applyVolume() {
  const vol = getTargetVolume();
  stopFade();
  if (!jingleAudio.paused) jingleAudio.volume = vol;
  if (!audio.paused) audio.volume = vol;
}

function clearJingleTimers() {
  if (jingleFallbackTimer) {
    clearTimeout(jingleFallbackTimer);
    jingleFallbackTimer = null;
  }
  jingleAudio.onended = null;
  jingleAudio.onerror = null;
}

function clearStreamRetry() {
  if (streamRetryTimer) {
    clearTimeout(streamRetryTimer);
    streamRetryTimer = null;
  }
}

function resolveMediaUrl(url) {
  if (!url) return "";
  if (url.startsWith("http")) return encodeURI(url);
  const clean = url.startsWith("/") ? url.slice(1) : url;
  const resolved = HAS_BACKEND && clean.startsWith("api/") ? `${API_BASE}/${clean}` : clean;
  return encodeURI(resolved);
}

function computeLiveOffsetSec(track) {
  if (!track) return 0;
  const nowMs = getSyncedNowMs();
  const trackStartMs = Number(track.trackStartedAt || track.startedAt || 0);
  if (!trackStartMs) return 0;
  const elapsedSec = Math.floor((nowMs - trackStartMs) / 1000);
  if (elapsedSec <= 0) return 0;
  const durSec = Number(track.durationSec) || 0;
  if (durSec > 10) {
    return Math.min(elapsedSec, Math.max(0, durSec - 5));
  }
  return elapsedSec;
}

function seekToOffsetWhenReady(el, offsetSec) {
  if (!offsetSec || offsetSec <= 0) return;
  const applySeek = () => {
    try {
      const maxDur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration - 2 : offsetSec;
      const targetTime = Math.max(0, Math.min(offsetSec, Math.max(0, maxDur)));
      if (targetTime > 0 && Math.abs((el.currentTime || 0) - targetTime) > 1.5) {
        el.currentTime = targetTime;
      }
    } catch (_) {}
  };

  if (el.readyState >= 1) {
    applySeek();
  } else {
    const onMeta = () => {
      el.removeEventListener("loadedmetadata", onMeta);
      applySeek();
    };
    el.addEventListener("loadedmetadata", onMeta);
  }
}

function startMainTrack(track, resumeFromLiveOffset = false) {
  clearJingleTimers();
  clearStreamRetry();
  stopFade();
  state.playingJingle = false;
  jingleAudio.pause();

  const rawStream = track?.streamUrl || track?.url || "";
  const fullUrl = resolveMediaUrl(rawStream);
  const isLiveEndpoint = fullUrl.includes("/api/stream");
  const targetVol = getTargetVolume() || 0.7;
  const offsetSec = (!HAS_BACKEND && resumeFromLiveOffset && state.isLiveStream)
    ? computeLiveOffsetSec(track)
    : 0;

  audio.muted = false;
  audio.volume = targetVol;

  if (fullUrl) {
    audio.pause();
    audio.src = isLiveEndpoint ? `${fullUrl}${fullUrl.includes("?") ? "&" : "?"}t=${Date.now()}` : fullUrl;
    audio.load();
    if (offsetSec > 0) {
      seekToOffsetWhenReady(audio, offsetSec);
    }
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        audio.muted = false;
        audio.volume = getTargetVolume() || 0.7;
        if (offsetSec > 0) {
          seekToOffsetWhenReady(audio, offsetSec);
        }
      }).catch((err) => {
        // If /api/stream returned an error (e.g., missing file on Render), fallback to direct track url if available
        if (isLiveEndpoint && track?.url) {
          const directUrl = resolveMediaUrl(track.url);
          if (directUrl && directUrl !== audio.src) {
            audio.src = directUrl;
            audio.load();
            audio.play().catch(() => {});
          }
        }
      });
    }
  } else {
    audio.pause();
  }

  updatePlayerUI();
}

function playOneJingleThenTrack(track) {
  clearJingleTimers();
  clearStreamRetry();
  stopFade();
  audio.pause();
  jingleAudio.pause();

  const jingleUrl = resolveMediaUrl(
    track?.jingle?.url || JINGLE_URLS[Math.floor(Math.random() * JINGLE_URLS.length)]
  );
  const targetVol = getTargetVolume() || 0.7;

  if (!jingleUrl) {
    startMainTrack(track, false);
    return;
  }

  state.playingJingle = true;
  updatePlayerUI();

  let done = false;
  const finishJingle = () => {
    if (done) return;
    done = true;
    clearJingleTimers();
    jingleAudio.pause();
    state.playingJingle = false;
    if (state.isPlaying) {
      startMainTrack(track, false);
    }
  };

  jingleAudio.muted = false;
  jingleAudio.volume = targetVol;
  jingleAudio.src = jingleUrl;
  jingleAudio.onloadedmetadata = () => {
    const durMs = Number.isFinite(jingleAudio.duration) && jingleAudio.duration > 0
      ? Math.ceil(jingleAudio.duration * 1000) + 1200
      : 12000;
    if (jingleFallbackTimer) clearTimeout(jingleFallbackTimer);
    jingleFallbackTimer = setTimeout(finishJingle, durMs);
  };
  jingleAudio.onended = finishJingle;
  jingleAudio.onerror = finishJingle;
  // Generous safety fallback only if audio never loads/ends
  jingleFallbackTimer = setTimeout(finishJingle, 15000);

  const playPromise = jingleAudio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      finishJingle();
    });
  }
}

function applyChannelSlot(channelId, slot, playJingleBetweenTracks = false) {
  if (!slot) return;
  const normalizedSlot = {
    ...slot,
    channel: channelId,
    streamUrl: HAS_BACKEND
      ? (slot.streamUrl || `${API_BASE}/api/stream?channel=${encodeURIComponent(channelId)}`)
      : (slot.url || slot.streamUrl || "")
  };
  const isNewSlot = state.activeSlotId !== normalizedSlot.id;
  liveByChannel[channelId] = normalizedSlot;
  recordTrackInHistory(normalizedSlot);

  if (state.isLiveStream && state.activeChannelId === channelId && isNewSlot) {
    state.activeSlotId = normalizedSlot.id;
    const chLabel = channelId === "grad-night" ? "ГРАДЪ NIGHT" : "ГРАДЪ FM";
    state.currentTrack = {
      ...normalizedSlot,
      artist: `${normalizedSlot.artist.replace(/ • (ГРАДЪ NIGHT|ГРАДЪ FM)$/, "")} • ${chLabel}`
    };

    if (state.isPlaying) {
      if (playJingleBetweenTracks) {
        playOneJingleThenTrack(normalizedSlot);
      } else {
        startMainTrack(normalizedSlot, false);
      }
    } else {
      updatePlayerUI();
    }
  }
}

function advanceLocalSlotsIfNeeded(forceAdvanceChannelId = null) {
  const now = getSyncedNowMs();
  for (const chId of ["grad-main", "grad-night"]) {
    const cur = liveByChannel[chId];
    const shouldAdvance = forceAdvanceChannelId === chId || !cur || now >= cur.endsAt;
    if (shouldAdvance) {
      const nextSlot = createSlotForChannel(chId, now);
      applyChannelSlot(chId, nextSlot, true);
    }
  }
}

async function syncBackendState(forceApplyActiveChannel = false) {
  try {
    const res = await fetch(`${API_BASE}/api/state`, { cache: "no-store" });
    if (res.ok) {
      HAS_BACKEND = true;
      const data = await res.json();

      if (typeof data.serverNow === "number") {
        state.clockOffsetMs = data.serverNow - Date.now();
      }

      if (data.liveByChannel) {
        for (const chId of ["grad-main", "grad-night"]) {
          const incoming = data.liveByChannel[chId];
          const prev = liveByChannel[chId];
          if (incoming) {
            const tagged = { ...incoming, channel: chId };
            if (!prev || prev.id !== tagged.id) {
              liveByChannel[chId] = tagged;
              recordTrackInHistory(tagged);
              if (state.isLiveStream && state.activeChannelId === chId && state.isPlaying && state.activeSlotId !== tagged.id) {
                applyChannelSlot(chId, tagged, true);
              }
            }
          }
        }
      }

      if (Array.isArray(data.history) && data.history.length) {
        TRACKS = data.history.map((item) => {
          if (item.channel) return item;
          const isNightTrack = SHARED_POOL.night.some(
            (n) => n.title === item.title && n.artist === item.artist
          );
          return { ...item, channel: isNightTrack ? "grad-night" : "grad-main" };
        });
      }

      if (Array.isArray(data.podcasts) && data.podcasts.length) {
        PODCASTS[0].episodes = data.podcasts;
        localStorage.setItem("grad_fm_episodes", JSON.stringify(data.podcasts));
      }
    } else {
      HAS_BACKEND = false;
    }
  } catch (_) {
    HAS_BACKEND = false;
  }

  if (!HAS_BACKEND) {
    const syncedFromStorage = loadPersistedLiveSync();
    if (syncedFromStorage?.liveByChannel) {
      for (const chId of ["grad-main", "grad-night"]) {
        const incoming = syncedFromStorage.liveByChannel[chId];
        const prev = liveByChannel[chId];
        if (incoming && (!prev || prev.id !== incoming.id || prev.endsAt !== incoming.endsAt)) {
          liveByChannel[chId] = { ...incoming, channel: chId };
          if (state.isLiveStream && state.activeChannelId === chId && state.activeSlotId !== incoming.id) {
            applyChannelSlot(chId, incoming, true);
          }
        }
      }
    }
    if (Array.isArray(syncedFromStorage?.history) && syncedFromStorage.history.length) {
      TRACKS = syncedFromStorage.history;
    }
    advanceLocalSlotsIfNeeded(forceApplyActiveChannel ? state.activeChannelId : null);
    savePersistedLiveSync({ liveByChannel, history: TRACKS });
    if (state.page === "home" || state.page === "history" || state.page === "new" || state.page === "podcasts" || state.page === "admin") {
      renderPage();
    }
    return;
  }

  if (state.isLiveStream && state.activeChannelId && state.isPlaying && forceApplyActiveChannel) {
    const activeSlot = liveByChannel[state.activeChannelId];
    if (activeSlot) {
      state.activeSlotId = null;
      applyChannelSlot(state.activeChannelId, activeSlot, true);
    }
  }

  if (state.page === "home" || state.page === "history" || state.page === "new" || state.page === "podcasts" || state.page === "admin") {
    renderPage();
  }
}

async function loginAdmin(password) {
  state.adminError = "";
  if (HAS_BACKEND) {
    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      if (res.ok) {
        sessionStorage.setItem(ADMIN_PASS_KEY, password);
        state.adminAuthed = true;
        renderPage();
        return;
      }
      state.adminError = "Неверный пароль";
      renderPage();
      return;
    } catch (_) {}
  }

  if (password === "JungarikKrytoiGandon") {
    sessionStorage.setItem(ADMIN_PASS_KEY, password);
    state.adminAuthed = true;
    state.adminError = "";
  } else {
    state.adminError = "Неверный пароль";
  }
  renderPage();
}

function logoutAdmin() {
  sessionStorage.removeItem(ADMIN_PASS_KEY);
  state.adminAuthed = false;
  state.adminError = "";
  renderPage();
}

async function adminSkipChannel(channelId) {
  if (!state.adminAuthed) return;

  if (HAS_BACKEND) {
    const pass = sessionStorage.getItem(ADMIN_PASS_KEY) || "JungarikKrytoiGandon";
    try {
      const res = await fetch(`${API_BASE}/api/admin/skip`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": pass
        },
        body: JSON.stringify({ channel: channelId })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.track) {
          const tagged = { ...data.track, channel: channelId };
          liveByChannel[channelId] = tagged;
          recordTrackInHistory(tagged);
          if (state.isLiveStream && state.activeChannelId === channelId && state.isPlaying) {
            state.activeSlotId = tagged.id;
            const chLabel = channelId === "grad-night" ? "ГРАДЪ NIGHT" : "ГРАДЪ FM";
            state.currentTrack = {
              ...tagged,
              artist: `${tagged.artist.replace(/ • (ГРАДЪ NIGHT|ГРАДЪ FM)$/, "")} • ${chLabel}`
            };
            playOneJingleThenTrack(tagged);
          }
          renderPage();
          return;
        }
      }
    } catch (_) {}
  }

  const prevSlot = liveByChannel[channelId];
  let nextSlot = createSlotForChannel(channelId, getSyncedNowMs());
  const pool = getPoolForChannel(channelId);
  if (prevSlot && pool.length > 1 && nextSlot.url === prevSlot.url) {
    for (let attempt = 0; attempt < 6; attempt++) {
      const candidate = createSlotForChannel(channelId, getSyncedNowMs());
      if (candidate.url !== prevSlot.url) {
        nextSlot = candidate;
        break;
      }
    }
  }

  liveByChannel[channelId] = nextSlot;
  recordTrackInHistory(nextSlot);
  savePersistedLiveSync({ liveByChannel, history: TRACKS });

  // If user is on another page or channel wasn't active yet, activate this channel and play with jingle
  state.activeChannelId = channelId;
  state.isLiveStream = true;
  state.isPlaying = true;
  state.activeSlotId = nextSlot.id;
  const chLabel = channelId === "grad-night" ? "ГРАДЪ NIGHT" : "ГРАДЪ FM";
  state.currentTrack = {
    ...nextSlot,
    channel: channelId,
    artist: `${nextSlot.artist.replace(/ • (ГРАДЪ NIGHT|ГРАДЪ FM)$/, "")} • ${chLabel}`
  };

  stopFade();
  audio.pause();
  playOneJingleThenTrack(nextSlot);
  renderPage();
}

async function generateOneHourEpisode() {
  if (!state.adminAuthed || state.isGeneratingEpisode) return;
  state.isGeneratingEpisode = true;
  renderPage();

  const ep = buildLocalOneHourEpisode(PODCASTS[0].episodes.length);
  PODCASTS[0].episodes = [ep, ...PODCASTS[0].episodes];
  localStorage.setItem("grad_fm_episodes", JSON.stringify(PODCASTS[0].episodes));
  state.selectedEpisodeId = ep.id;
  state.isGeneratingEpisode = false;
  renderPage();
}

async function runBackendSearch(query) {
  const q = query.trim();
  if (!q) {
    state.searchResults = { tracks: [], episodes: [] };
    renderPage();
    return;
  }

  if (HAS_BACKEND) {
    try {
      const res = await fetch(`${API_BASE}/api/search?q=${encodeURIComponent(q)}`);
      if (res.ok) {
        state.searchResults = await res.json();
        renderPage();
        return;
      }
    } catch (_) {}
  }

  const lower = q.toLowerCase();
  const allCatalog = [...SHARED_POOL.day, ...SHARED_POOL.night];
  const merged = [...TRACKS, ...allCatalog];
  const seen = new Set();
  const tracks = [];

  for (const t of merged) {
    const match =
      (t.title && t.title.toLowerCase().includes(lower)) ||
      (t.artist && t.artist.toLowerCase().includes(lower));
    const key = `${(t.title || "").toLowerCase()}__${(t.artist || "").toLowerCase()}`;
    if (match && !seen.has(key)) {
      seen.add(key);
      tracks.push({
        ...t,
        time: t.time || "LIVE",
        hour: t.hour || "21:00",
        day: t.day || "today"
      });
    }
  }

  state.searchResults = {
    tracks,
    episodes: (PODCASTS[0].episodes || []).filter(
      (ep) =>
        (ep.title && ep.title.toLowerCase().includes(lower)) ||
        (ep.tracklist && ep.tracklist.toLowerCase().includes(lower))
    )
  };
  renderPage();
}

function playTrack(track) {
  state.isLiveStream = false;
  state.activeChannelId = null;
  state.activeSlotId = null;
  state.currentTrack = track;
  state.isPlaying = true;
  fadeAudioTo(audio, 0, 350, () => {
    if (state.isPlaying && !state.isLiveStream) {
      startMainTrack(track, false);
    }
  });
  if (state.page === "home") renderPage();
}

function togglePlayPause() {
  state.isPlaying = !state.isPlaying;

  if (!state.isPlaying) {
    clearJingleTimers();
    clearStreamRetry();
    fadeAudioTo(audio, 0, 350, () => {
      if (!state.isPlaying) audio.pause();
    });
    jingleAudio.pause();
    updatePlayerUI();
    return;
  }

  if (state.isLiveStream && state.activeChannelId) {
    const slot = liveByChannel[state.activeChannelId] || state.currentTrack;
    if (slot) {
      const chLabel = state.activeChannelId === "grad-night" ? "ГРАДЪ NIGHT" : "ГРАДЪ FM";
      state.activeSlotId = slot.id;
      state.currentTrack = {
        ...slot,
        artist: `${slot.artist.replace(/ • (ГРАДЪ NIGHT|ГРАДЪ FM)$/, "")} • ${chLabel}`
      };
      startMainTrack(slot, true);
    }
  } else {
    startMainTrack(state.currentTrack, false);
  }
  updatePlayerUI();
}

function updatePlayerUI() {
  const jingleSuffix = state.playingJingle && state.currentTrack?.jingle
    ? ` • ${state.currentTrack.jingle.title}`
    : "";
  document.getElementById("playerTitle").textContent = state.currentTrack.title;
  document.getElementById("playerArtist").textContent = `${state.currentTrack.artist}${jingleSuffix}`;
  document.getElementById("playerCoverBox").innerHTML = renderLogoMarkup("trackDefault", "logo-track-box", "TRACK");

  const statusTag = document.getElementById("playerStatusTag");
  statusTag.classList.toggle("paused", !state.isPlaying);
  statusTag.innerHTML = state.isPlaying
    ? `<span class="live-red-dot"></span> ${state.playingJingle ? "ДЖИНГЛ" : (state.isLiveStream ? "ПРЯМОЙ ЭФИР" : "В ЭФИРЕ")}`
    : `<span class="live-red-dot"></span> ПАУЗА`;

  document.getElementById("playIconWrap").innerHTML = state.isPlaying ? SOLID_ICONS.pause : SOLID_ICONS.play;
}

function renderTrackRow(track) {
  return `
    <div class="track-item-row" onclick='playTrack(${JSON.stringify(track).replace(/'/g, "&#39;")})'>
      <div class="track-time-col">${track.time || "LIVE"}</div>
      ${renderLogoMarkup("trackDefault", "logo-track-box", "COVER")}
      <div class="track-info-col">
        <div class="track-row-title">${track.title}</div>
        <div class="track-row-artist">${track.artist}</div>
      </div>
    </div>
  `;
}

function navigate(pageName) {
  state.page = pageName;
  state.selectedPodcastId = null;
  state.selectedEpisodeId = null;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageName);
  });
  if (pageName === "admin") {
    window.location.hash = "/admin-grad";
  } else if (window.location.hash === ADMIN_HASH_ROUTE) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  renderPage();
}

function checkHashRoute() {
  if (window.location.hash === ADMIN_HASH_ROUTE) {
    state.page = "admin";
    renderPage();
  }
}

function renderPage() {
  if (state.page === "home") {
    const activeWaveId = getEffectiveChannelId();
    const waveLabel = activeWaveId === "grad-night" ? "Градъ Night" : "Градъ FM";
    const recentForWave = getChannelHistory(activeWaveId).slice(0, 12);

    pageContainer.innerHTML = `
      <div class="support-banner">
        <div class="support-left">
          <div class="support-heart-box">
            <span class="solid-ico" style="width:18px;height:18px;">${SOLID_ICONS.radio}</span>
          </div>
          <div>
            <div class="support-title">Эфир ГРАДЪ FM для своих</div>
            <div class="support-sub">${HAS_BACKEND ? "Потоковый эфир, джинглы 1–5 и CRINGE CLUB" : "Автономный эфир: треки вразнобой, джинглы 1–5 и CRINGE CLUB"}</div>
          </div>
        </div>
        <button class="support-btn" onclick="window.open('https://t.me/imakunamatata','_blank')">Telegram</button>
      </div>

      <div class="channels-section-label">Выбери волну</div>
      <div class="section-h2">Каналы</div>
      <div class="channels-grid">
        ${CHANNELS.map((ch) => {
          const isSelected = ch.id === state.activeChannelId && state.isLiveStream;
          const activeClass = isSelected
            ? (ch.id === "grad-night" ? "active-night" : "active-day")
            : "";
          return `
            <div class="channel-card ${activeClass}" onclick="selectChannel('${ch.id}')">
              ${renderChannelLogo(ch.id, isSelected)}
              <div class="channel-name">${ch.name}</div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="section-h2">Недавно в эфире • ${waveLabel}</div>
      <div class="tracks-stack">
        ${recentForWave.map(renderTrackRow).join("")}
      </div>
    `;
  } else if (state.page === "admin") {
    if (!state.adminAuthed) {
      pageContainer.innerHTML = `
        <div class="page-kicker">ЗАКРЫТЫЙ РАЗДЕЛ</div>
        <h1 class="page-h1">Панель администратора</h1>
        <p class="page-desc">Введите пароль администратора для управления эфиром и сборкой CRINGE CLUB</p>

        <div class="filter-panel" style="max-width:420px;">
          <input
            type="password"
            id="adminPassInput"
            class="search-input-box"
            style="margin-bottom:12px;"
            placeholder="Пароль администратора"
          >
          <div style="display:flex;align-items:center;gap:12px;">
            <button class="support-btn" onclick="loginAdmin(document.getElementById('adminPassInput').value)">Войти</button>
            <button class="back-link" style="margin-bottom:0;" onclick="navigate('home')">На главную</button>
          </div>
          ${state.adminError ? `<p style="color:#f87171;font-size:0.8rem;margin-top:10px;">${state.adminError}</p>` : ""}
        </div>
      `;
      document.getElementById("adminPassInput")?.focus();
      return;
    }

    const currentDayTrack = liveByChannel["grad-main"];
    const currentNightTrack = liveByChannel["grad-night"];

    pageContainer.innerHTML = `
      <div class="page-kicker">АДМИН-ПАНЕЛЬ • ГРАДЪ FM</div>
      <h1 class="page-h1">Управление эфиром</h1>
      <p class="page-desc">Скип треков с авто-джинглом и сборка часового CRINGE CLUB</p>

      <div class="filter-panel" style="max-width:760px;">
        <div class="hours-label">ТЕКУЩИЕ ЭФИРЫ И СКИП ТРЕКОВ</div>

        <div class="episode-row" style="cursor:default;">
          <div>
            <div class="track-row-title">Градъ FM (Дневной эфир)</div>
            <div class="track-row-artist">${currentDayTrack ? `${currentDayTrack.title} — ${currentDayTrack.artist}` : "—"}</div>
          </div>
          <button class="support-btn" onclick="adminSkipChannel('grad-main')">Скипнуть трек</button>
        </div>

        <div class="episode-row" style="cursor:default;border-bottom:none;">
          <div>
            <div class="track-row-title">Градъ Night (Ночной эфир)</div>
            <div class="track-row-artist">${currentNightTrack ? `${currentNightTrack.title} — ${currentNightTrack.artist}` : "—"}</div>
          </div>
          <button class="support-btn" onclick="adminSkipChannel('grad-night')">Скипнуть трек</button>
        </div>
      </div>

      <div class="filter-panel" style="max-width:760px;">
        <div class="hours-label">СПЕЦЭФИР CRINGE CLUB (60 МИНУТ)</div>
        <p class="page-desc" style="margin-bottom:14px;">Собирает выпуск ровно на 1 час с треками, джинглом, ведущим и внештатными новостями/рекламой</p>
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <button class="support-btn" onclick="generateOneHourEpisode()">
            ${state.isGeneratingEpisode ? "Собираем 60:00..." : "Собрать выпуск CRINGE CLUB (1 час)"}
          </button>
          <button class="support-btn" onclick="navigate('podcasts')">Открыть выпуски</button>
          <button class="support-btn" onclick="logoutAdmin()">Выйти из админки</button>
        </div>
      </div>
    `;
  } else if (state.page === "history") {
    const activeWaveId = getEffectiveChannelId();
    const waveLabel = activeWaveId === "grad-night" ? "Градъ Night" : "Градъ FM";
    const waveTracks = getChannelHistory(activeWaveId);

    const filtered = waveTracks.filter((t) => {
      const dayMatch = (t.day || "today") === state.historyDay;
      const hourMatch = state.historyHour === "all" || t.hour === state.historyHour;
      return dayMatch && hourMatch;
    });

    pageContainer.innerHTML = `
      <h1 class="page-h1">История эфира • ${waveLabel}</h1>
      <p class="page-desc">Лента треков для включённого канала (${waveLabel})</p>

      <div class="filter-panel">
        <div class="filter-top-row">
          <div class="day-tabs">
            <span>ДЕНЬ:</span>
            <button class="day-pill ${state.historyDay === "today" ? "active" : ""}" onclick="setHistoryDay('today')">Сегодня</button>
            <button class="day-pill ${state.historyDay === "yesterday" ? "active" : ""}" onclick="setHistoryDay('yesterday')">Вчера</button>
          </div>
          <div class="found-count">Найдено: <strong>${filtered.length}</strong> треков</div>
        </div>

        <div class="hours-label">ВЫБРАТЬ ЧАС ЭФИРА:</div>
        <div class="hours-grid">
          <button class="hour-btn ${state.historyHour === "all" ? "active" : ""}" onclick="setHistoryHour('all')">Все часы</button>
          ${HOURS.map((h) => {
            const count = waveTracks.filter((t) => (t.day || "today") === state.historyDay && t.hour === h).length;
            return `<button class="hour-btn ${state.historyHour === h ? "active" : ""}" onclick="setHistoryHour('${h}')">${h} (${count})</button>`;
          }).join("")}
        </div>
      </div>

      <div class="tracks-stack">
        ${filtered.length ? filtered.map(renderTrackRow).join("") : `<p class="page-desc">За выбранный час треков пока нет.</p>`}
      </div>
    `;
  } else if (state.page === "podcasts") {
    if (state.selectedPodcastId) {
      const pod = PODCASTS.find((p) => p.id === state.selectedPodcastId);
      const activeEp = (pod.episodes || []).find((e) => e.id === state.selectedEpisodeId) || null;

      pageContainer.innerHTML = `
        <button class="back-link" onclick="state.selectedPodcastId = null; state.selectedEpisodeId = null; renderPage();">
          <span class="solid-ico">${SOLID_ICONS.back}</span>
          <span>Назад к подкастам</span>
        </button>
        <div class="podcast-hero">
          <div class="podcast-hero-cover">
            ${renderLogoMarkup(pod.logoKey, "logo-podcast-box", pod.title)}
          </div>
          <div>
            <div class="page-kicker">Подкаст • 60:00</div>
            <h1 class="page-h1">${pod.title}</h1>
            <p class="page-desc">${pod.desc}</p>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              ${state.adminAuthed ? `
                <button class="support-btn" onclick="generateOneHourEpisode()">
                  ${state.isGeneratingEpisode ? "Собираем 60:00..." : "Собрать выпуск (1 час)"}
                </button>
              ` : ""}
              <span class="page-kicker">${(pod.episodes || []).length} выпуска</span>
            </div>
          </div>
        </div>

        <div>
          ${(pod.episodes || []).map((ep) => `
            <div class="episode-row" onclick='playTrack(${JSON.stringify({ id: ep.id, title: `${pod.title} ${ep.title}`, artist: ep.tracklist, durationSec: ep.durationSec || 3600, url: ep.url }).replace(/'/g, "&#39;")})'>
              <div style="display:flex;align-items:center;gap:14px;min-width:0;">
                <button class="ep-play-circle">${SOLID_ICONS.play}</button>
                <div style="min-width:0;">
                  <div class="track-row-title">${ep.title}</div>
                  <div class="track-row-artist">${ep.tracklist}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
                <button class="ep-badge-pill" style="border:none;cursor:pointer;" onclick="event.stopPropagation(); state.selectedEpisodeId = '${ep.id}'; renderPage();">Сценарий</button>
                <span class="ep-dur">${ep.duration || "60:00"}</span>
              </div>
            </div>
          `).join("")}
        </div>

        ${activeEp && Array.isArray(activeEp.segments) ? `
          <div class="filter-panel" style="margin-top:24px;">
            <div class="hours-label">ТАЙМЛАЙН ВЫПУСКА ${activeEp.title} (${activeEp.duration || "60:00"})</div>
            <div class="tracks-stack">
              ${activeEp.segments.map((seg) => `
                <div class="track-item-row" style="cursor:default;">
                  <div class="track-time-col">${seg.start}</div>
                  <div class="track-info-col">
                    <div class="track-row-title">${seg.title}</div>
                    <div class="track-row-artist">${seg.artist}</div>
                  </div>
                  <div class="ep-dur">${seg.durationSec}с</div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      `;
    } else {
      pageContainer.innerHTML = `
        <h1 class="page-h1">Подкасты</h1>
        <p class="page-desc">Выпуски и рубрики ГРАДЪ FM</p>
        <div class="podcasts-grid">
          ${PODCASTS.map((pod) => `
            <div class="podcast-card" onclick="state.selectedPodcastId = '${pod.id}'; renderPage();">
              ${renderLogoMarkup(pod.logoKey, "logo-podcast-box", pod.title)}
              <div class="podcast-card-title">${pod.title}</div>
              <div class="podcast-card-desc">${pod.desc}</div>
            </div>
          `).join("")}
        </div>
      `;
    }
  } else if (state.page === "new") {
    const activeWaveId = getEffectiveChannelId();
    const fresh = getChannelHistory(activeWaveId).filter((t) => t.isNew);
    pageContainer.innerHTML = `
      <div class="page-kicker">Свежее на волне</div>
      <h1 class="page-h1">Новинки</h1>
      <div class="tracks-stack" style="margin-top:16px;">
        ${(fresh.length ? fresh : getChannelHistory(activeWaveId).slice(0, 10)).map(renderTrackRow).join("")}
      </div>
    `;
  } else if (state.page === "search") {
    const q = state.searchQuery.trim();
    const { tracks = [], episodes = [] } = state.searchResults || {};

    pageContainer.innerHTML = `
      <h1 class="page-h1">Поиск треков</h1>
      <p class="page-desc">Найдите любой трек, артиста или выпуск CRINGE CLUB на ГРАДЪ FM</p>
      <input
        type="text"
        class="search-input-box"
        id="searchBox"
        placeholder="Например: Imperial Orchestra, Toxi$, 2hollis..."
        value="${state.searchQuery}"
      >
      ${!q
        ? `<div style="text-align:center;color:#52525b;font-size:0.75rem;letter-spacing:0.6px;margin-top:24px;">НАЧНИТЕ ВВОДИТЬ НАЗВАНИЕ ТРЕКА ИЛИ ИМЯ АРТИСТА</div>`
        : (tracks.length || episodes.length)
          ? `
            ${tracks.length ? `<div class="section-h2" style="font-size:1.05rem;">Треки (${tracks.length})</div><div class="tracks-stack" style="margin-bottom:24px;">${tracks.map(renderTrackRow).join("")}</div>` : ""}
            ${episodes.length ? `<div class="section-h2" style="font-size:1.05rem;">Выпуски CRINGE CLUB (${episodes.length})</div><div class="tracks-stack">${episodes.map((ep) => `
              <div class="episode-row" onclick='playTrack(${JSON.stringify({ id: ep.id, title: ep.title, artist: ep.tracklist, durationSec: ep.durationSec || 3600, url: ep.url }).replace(/'/g, "&#39;")})'>
                <div class="track-info-col">
                  <div class="track-row-title">${ep.title}</div>
                  <div class="track-row-artist">${ep.tracklist}</div>
                </div>
                <span class="ep-dur">${ep.duration || "60:00"}</span>
              </div>
            `).join("")}</div>` : ""}
          `
          : `<p class="page-desc">Ничего не найдено по запросу «${state.searchQuery}».</p>`
      }
    `;

    const input = document.getElementById("searchBox");
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
    input.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      runBackendSearch(state.searchQuery);
    });
  } else if (state.page === "about") {
    pageContainer.innerHTML = `
      <button class="back-link" onclick="navigate('home')">
        <span class="solid-ico">${SOLID_ICONS.back}</span>
        <span>Назад</span>
      </button>

      <div class="about-hero-card">
        <div class="about-logo-box">
          <svg viewBox="0 0 640 300" style="width:100%; height:100%; color:#ffffff;" fill="none">
            ${GRAD_SVG_PATHS}
          </svg>
        </div>
        <div>
          <div class="page-kicker">РАДИОСТАНЦИЯ</div>
          <h1 class="page-h1" style="font-size:2.4rem;">Градъ FM</h1>
          <p style="font-size:0.92rem; color:#d4d4d8; margin-bottom:4px;">Музыка и эфиры для своих</p>
          <p style="font-size:0.82rem; color:var(--text-muted);">Вещаем с 2026 года</p>
        </div>
      </div>

      <h2 class="about-block-title">Правообладателям</h2>
      <div class="about-panel">
        Сайт позволяет прослушать онлайн-канал в ознакомительных целях. Все права на музыкальный контент принадлежат их правообладателям. Если ваш материал используется здесь и вы хотите его убрать — напишите нам.
      </div>

      <h2 class="about-block-title">Контакты и связь</h2>
      <p class="page-desc">По вопросам сотрудничества, эфира или удаления контента пишите по контактам ниже.</p>

      <div class="contacts-grid">
        <a href="https://t.me/imakunamatata" target="_blank" class="contact-card">
          <div class="contact-left">
            <div class="contact-icon-box">${SOLID_ICONS.telegram}</div>
            <div>
              <div class="contact-title">Telegram</div>
              <div class="contact-sub">Канал и чат</div>
            </div>
          </div>
          <span style="color:#71717a;font-size:0.85rem;">↗</span>
        </a>

        <a href="https://t.me/aknmttprod" target="_blank" class="contact-card">
          <div class="contact-left">
            <div class="contact-icon-box" style="font-weight:800;font-size:0.9rem;">@</div>
            <div>
              <div class="contact-title">Связь с автором</div>
              <div class="contact-sub">@aknmttprod</div>
            </div>
          </div>
          <span style="color:#71717a;font-size:0.85rem;">↗</span>
        </a>

        <div class="contact-card" style="cursor:pointer;" onclick="copyEmail()">
          <div class="contact-left">
            <div class="contact-icon-box">${SOLID_ICONS.mail}</div>
            <div>
              <div class="contact-title">Электронная почта</div>
              <div class="contact-sub" id="contactEmailText">gradfm@example.com</div>
            </div>
          </div>
          <button class="copy-mini-btn" id="copyEmailBtn">Копировать</button>
        </div>
      </div>

      <div class="about-copyright-line">© 2021–2026 ГРАДЪ FM. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</div>
    `;
  }
}

async function selectChannel(id) {
  if (state.isLiveStream && state.activeChannelId === id && state.isPlaying) {
    state.isLiveStream = false;
    state.activeChannelId = null;
    state.activeSlotId = null;
    state.isPlaying = false;
    clearJingleTimers();
    clearStreamRetry();
    fadeAudioTo(audio, 0, 350, () => {
      if (!state.isPlaying) audio.pause();
    });
    jingleAudio.pause();
    updatePlayerUI();
    renderPage();
    return;
  }

  state.activeChannelId = id;
  state.isLiveStream = true;
  state.isPlaying = true;
  streamRetries = 0;

  // Sync first if backend is alive, then join the CURRENT live slot at its real elapsed position
  if (!HAS_BACKEND) {
    advanceLocalSlotsIfNeeded(null);
  }
  const slot = liveByChannel[id] || createSlotForChannel(id, getSyncedNowMs());
  liveByChannel[id] = slot;
  recordTrackInHistory(slot);
  savePersistedLiveSync({ liveByChannel, history: TRACKS });

  state.activeSlotId = slot.id;
  const chLabel = id === "grad-night" ? "ГРАДЪ NIGHT" : "ГРАДЪ FM";
  state.currentTrack = {
    ...slot,
    channel: id,
    artist: `${slot.artist.replace(/ • (ГРАДЪ NIGHT|ГРАДЪ FM)$/, "")} • ${chLabel}`
  };

  startMainTrack(slot, true);
  renderPage();

  if (HAS_BACKEND) {
    fetch(`${API_BASE}/api/stream?channel=${encodeURIComponent(id)}&warmup=1`).catch(() => {});
    fetch(`${API_BASE}/api/channel`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channel: id })
    }).catch(() => {});
  }
}

function copyEmail() {
  const email = document.getElementById("contactEmailText")?.textContent || "gradfm@example.com";
  navigator.clipboard?.writeText(email).catch(() => {});
  const btn = document.getElementById("copyEmailBtn");
  if (btn) {
    btn.textContent = "Скопировано";
    setTimeout(() => { btn.textContent = "Копировать"; }, 1500);
  }
}

function setHistoryDay(day) {
  state.historyDay = day;
  renderPage();
}

function setHistoryHour(hour) {
  state.historyHour = hour;
  renderPage();
}

function updateNewYearTimer() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const target = new Date(`${nextYear}-01-01T00:00:00`);
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("nyTimer").innerHTML =
    `<span>${days}</span>д <span>${String(hours).padStart(2, "0")}</span>ч <span>${String(mins).padStart(2, "0")}</span>м <span>${String(secs).padStart(2, "0")}</span>с`;
}

window.addEventListener("hashchange", checkHashRoute);

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => navigate(btn.dataset.page));
});

document.getElementById("playerPlayBtn").addEventListener("click", togglePlayPause);

volumeSlider.addEventListener("input", applyVolume);

audio.addEventListener("playing", () => {
  streamRetries = 0;
});

audio.addEventListener("error", () => {
  if (!state.isPlaying || state.playingJingle) return;
  if (state.isLiveStream && state.activeChannelId) {
    if (!HAS_BACKEND) {
      const nextSlot = createSlotForChannel(state.activeChannelId, getSyncedNowMs());
      applyChannelSlot(state.activeChannelId, nextSlot, false);
      renderPage();
      return;
    }
    if (streamRetries < 2) {
      streamRetries += 1;
      clearStreamRetry();
      streamRetryTimer = setTimeout(() => {
        if (state.isPlaying && state.isLiveStream && state.activeChannelId) {
          startMainTrack(liveByChannel[state.activeChannelId] || state.currentTrack, false);
        }
      }, 800);
    }
  }
});

audio.addEventListener("ended", () => {
  if (state.isLiveStream && state.activeChannelId && state.isPlaying) {
    syncBackendState(true);
  } else if (!state.isLiveStream && state.isPlaying) {
    state.isPlaying = false;
    updatePlayerUI();
  }
});

window.addEventListener("storage", (e) => {
  if (e.key === LIVE_SYNC_STORAGE_KEY && e.newValue) {
    try {
      const parsed = JSON.parse(e.newValue);
      if (parsed?.liveByChannel) {
        for (const chId of ["grad-main", "grad-night"]) {
          const incoming = parsed.liveByChannel[chId];
          const prev = liveByChannel[chId];
          if (incoming && (!prev || prev.id !== incoming.id)) {
            liveByChannel[chId] = { ...incoming, channel: chId };
            if (state.isLiveStream && state.activeChannelId === chId && state.activeSlotId !== incoming.id) {
              applyChannelSlot(chId, incoming, true);
            }
          }
        }
      }
      if (Array.isArray(parsed?.history) && parsed.history.length) {
        TRACKS = parsed.history;
      }
      renderPage();
    } catch (_) {}
  }
});

renderStaticIcons();
checkHashRoute();
updatePlayerUI();
renderPage();
syncBackendState(false);
updateNewYearTimer();
setInterval(updateNewYearTimer, 1000);
setInterval(() => syncBackendState(false), 3000);
