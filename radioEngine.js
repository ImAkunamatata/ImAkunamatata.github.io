const fs = require("fs");
const path = require("path");
const { parseFile } = require("music-metadata");

const MEDIA_ROOT = path.join(__dirname, "media");
const DATA_DIR = path.join(__dirname, "data");
const STATE_FILE = path.join(DATA_DIR, "state.json");

const JINGLE_FILES = [
  "Grad_Jingle1.mp3",
  "Grad_Jingle2.mp3",
  "Grad_Jingle3.mp3",
  "Grad_Jingle4.mp3",
  "Grad_Jingle5.mp3"
];

const FALLBACK_TRACKS = {
  day: [
    { title: "ЗНАК", artist: "Toxi$ / Дора", isNew: true, durationSec: 162 },
    { title: "Втюрилась", artist: "Дора", isNew: false, durationSec: 154 },
    { title: "Любимая песня твоей сестры", artist: "Пошлая Молли", isNew: false, durationSec: 171 },
    { title: "Нон-стоп", artist: "Пошлая Молли", isNew: false, durationSec: 168 },
    { title: "Понос", artist: "Lida", isNew: false, durationSec: 142 },
    { title: "MALO 2.0", artist: "Егор Крид / OG Buda / Toxi$ / Мэйби Бэйби / Baby Cute / Дора / madk1d / тёмный принц", isNew: true, durationSec: 198 },
    { title: "Hurt 2B Human", artist: "Toxi$", isNew: false, durationSec: 149 },
    { title: "GTA VI", artist: "Big Baby Tape", isNew: true, durationSec: 111 },
    { title: "Я не верю в чудеса", artist: "Bushido Zho", isNew: false, durationSec: 166 },
    { title: "Сделать это", artist: "Scally Milano", isNew: false, durationSec: 152 },
    { title: "Трафик", artist: "163ONMYNECK", isNew: false, durationSec: 146 },
    { title: "Бэнгер", artist: "uglystephan", isNew: false, durationSec: 138 },
    { title: "Зал ожидания", artist: "CUPSIZE", isNew: false, durationSec: 174 },
    { title: "Тёмный принц и пират", artist: "Серега Пират", isNew: false, durationSec: 156 },
    { title: "Снова один", artist: "Voskresenskii", isNew: false, durationSec: 163 },
    { title: "Manera Vibe", artist: "xxxmanera", isNew: false, durationSec: 147 },
    { title: "ДИНАСТИЯ", artist: "VILLIAN / madk1d", isNew: true, durationSec: 164 },
    { title: "Jealous / Зависть", artist: "9mice / Егор Крид / тёмный принц / madk1d", isNew: true, durationSec: 182 },
    { title: "Не виновен", artist: "Icegergert / A-THIS 52", isNew: true, durationSec: 169 },
    { title: "Была, не была", artist: "Jakone / Kiliana", isNew: true, durationSec: 173 }
  ],
  night: [
    { title: "jeans", artist: "2hollis", isNew: true, durationSec: 162 },
    { title: "poster boy", artist: "2hollis", isNew: true, durationSec: 178 },
    { title: "2017", artist: "madk1d", isNew: true, durationSec: 148 },
    { title: "Ты че обиделась", artist: "madk1d", isNew: true, durationSec: 151 },
    { title: "Так по***", artist: "madk1d", isNew: true, durationSec: 144 },
    { title: "HELLCAT", artist: "Kai Angel / 9mice", isNew: false, durationSec: 167 },
    { title: "VIP", artist: "Kai Angel / 9mice", isNew: false, durationSec: 159 },
    { title: "На кольце", artist: "Платина", isNew: false, durationSec: 175 },
    { title: "Холодный вайб", artist: "тёмный принц", isNew: true, durationSec: 161 },
    { title: "Ночной рейс", artist: "nkeeei", isNew: false, durationSec: 165 }
  ]
};

function ensureDirs() {
  for (const dir of [
    DATA_DIR,
    MEDIA_ROOT,
    path.join(MEDIA_ROOT, "day"),
    path.join(MEDIA_ROOT, "night"),
    path.join(MEDIA_ROOT, "jingles"),
    path.join(MEDIA_ROOT, "ads"),
    path.join(MEDIA_ROOT, "host"),
    path.join(__dirname, "broadcasts")
  ]) {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }
}

function formatHHMM(date = new Date()) {
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

function formatHourBucket(date = new Date()) {
  const h = String(date.getHours()).padStart(2, "0");
  return `${h}:00`;
}

function parseArtistTitleFromFilename(filename) {
  const clean = filename.replace(/\.(mp3|ogg|wav|m4a|flac)$/i, "").replace(/_/g, " ").trim();
  const parts = clean.split(" - ");
  if (parts.length >= 2) {
    return {
      artist: parts[0].trim().toUpperCase(),
      title: parts.slice(1).join(" - ").trim()
    };
  }
  return { artist: "ГРАДЪ FM", title: clean };
}

async function scanFolderAudio(folderName) {
  const folderPath = path.join(MEDIA_ROOT, folderName);
  if (!fs.existsSync(folderPath)) return [];

  const files = fs
    .readdirSync(folderPath)
    .filter((f) => /\.(mp3|ogg|wav|m4a|flac)$/i.test(f));

  const items = [];
  for (const file of files) {
    const fullPath = path.join(folderPath, file);
    const metaParsed = parseArtistTitleFromFilename(file);
    let durationSec = 165;
    let title = metaParsed.title;
    let artist = metaParsed.artist;

    try {
      const meta = await parseFile(fullPath, { duration: true });
      if (meta.format?.duration) durationSec = Math.max(8, Math.round(meta.format.duration));
      if (meta.common?.title) title = meta.common.title;
      if (meta.common?.artist) artist = meta.common.artist.toUpperCase();
    } catch (_) {}

    items.push({
      id: `${folderName}:${file}`,
      file,
      folder: folderName,
      url: `/media/${folderName}/${encodeURIComponent(file)}`,
      title,
      artist,
      durationSec,
      isNew: /new|новинк|2026/i.test(file)
    });
  }
  return items;
}

async function getJinglesCatalog() {
  const scanned = await scanFolderAudio("jingles");
  const byName = new Map(scanned.map((s) => [s.file.toLowerCase(), s]));

  return JINGLE_FILES.map((fname, idx) => {
    const found = byName.get(fname.toLowerCase());
    if (found) {
      return {
        ...found,
        index: idx + 1,
        title: `Джингл ${idx + 1}`,
        artist: "ГРАДЪ FM"
      };
    }
    return {
      id: `jingle-${idx + 1}`,
      index: idx + 1,
      file: fname,
      folder: "jingles",
      url: `/media/jingles/${fname}`,
      title: `Джингл ${idx + 1}`,
      artist: "ГРАДЪ FM",
      durationSec: 6
    };
  });
}

async function getCatalog() {
  const [dayFiles, nightFiles, jingles, ads, host] = await Promise.all([
    scanFolderAudio("day"),
    scanFolderAudio("night"),
    getJinglesCatalog(),
    scanFolderAudio("ads"),
    scanFolderAudio("host")
  ]);

  const day = dayFiles.length
    ? dayFiles
    : FALLBACK_TRACKS.day.map((t, idx) => ({
        ...t,
        id: `fallback-day-${idx}`,
        folder: "day",
        url: ""
      }));

  const night = nightFiles.length
    ? nightFiles
    : FALLBACK_TRACKS.night.map((t, idx) => ({
        ...t,
        id: `fallback-night-${idx}`,
        folder: "night",
        url: ""
      }));

  return { day, night, jingles, ads, host };
}

function pickRandomJingle(jingles, excludeId = null) {
  const pool = jingles.length > 1 && excludeId
    ? jingles.filter((j) => j.id !== excludeId)
    : jingles;
  return pool[Math.floor(Math.random() * pool.length)];
}

function createSlotEntry(channelId, pickedTrack, jingle, now = new Date(), reason = "auto") {
  const jingleDur = Number(jingle?.durationSec) || 6;
  const trackDur = Number(pickedTrack?.durationSec) || 165;
  const startedAt = now.getTime();
  const trackStartedAt = startedAt + jingleDur * 1000;
  const endsAt = trackStartedAt + trackDur * 1000;

  return {
    id: `slot-${channelId}-${startedAt}-${Math.random().toString(36).slice(2, 6)}`,
    time: formatHHMM(now),
    hour: formatHourBucket(now),
    day: "today",
    channel: channelId,
    title: pickedTrack.title,
    artist: pickedTrack.artist,
    durationSec: trackDur,
    totalSlotDurationSec: jingleDur + trackDur,
    startedAt,
    trackStartedAt,
    endsAt,
    isNew: Boolean(pickedTrack.isNew),
    skipped: reason === "skip",
    url: pickedTrack.url || "",
    jingle: jingle
      ? {
          id: jingle.id,
          index: jingle.index,
          file: jingle.file,
          title: jingle.title,
          artist: jingle.artist,
          durationSec: jingleDur,
          url: jingle.url
        }
      : null
  };
}

async function loadState() {
  ensureDirs();
  const catalog = await getCatalog();
  const now = new Date();

  if (!fs.existsSync(STATE_FILE)) {
    const jDay = pickRandomJingle(catalog.jingles);
    const jNight = pickRandomJingle(catalog.jingles, jDay?.id);
    const dayEntry = createSlotEntry("grad-main", catalog.day[0], jDay, now, "init");
    const nightEntry = createSlotEntry("grad-night", catalog.night[0], jNight, now, "init");

    const initial = {
      channel: "grad-main",
      cursors: { "grad-main": 1 % catalog.day.length, "grad-night": 1 % catalog.night.length },
      liveByChannel: {
        "grad-main": dayEntry,
        "grad-night": nightEntry
      },
      history: [dayEntry, nightEntry],
      podcasts: []
    };
    fs.writeFileSync(STATE_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }

  const parsed = JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
  if (!parsed.cursors) parsed.cursors = { "grad-main": 0, "grad-night": 0 };
  if (!parsed.liveByChannel) parsed.liveByChannel = {};
  if (!Array.isArray(parsed.history)) parsed.history = [];
  if (!Array.isArray(parsed.podcasts)) parsed.podcasts = [];

  for (const chId of ["grad-main", "grad-night"]) {
    if (!parsed.liveByChannel[chId]) {
      const pool = chId === "grad-night" ? catalog.night : catalog.day;
      const j = pickRandomJingle(catalog.jingles);
      const created = createSlotEntry(chId, pool[0], j, now, "init");
      parsed.liveByChannel[chId] = created;
      parsed.history.unshift(created);
    }
  }

  return parsed;
}

function saveState(state) {
  ensureDirs();
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), "utf8");
}

async function advanceChannelSlot(channelId, reason = "auto") {
  const state = await loadState();
  const activeChannel = channelId === "grad-night" ? "grad-night" : "grad-main";
  const catalog = await getCatalog();
  const pool = activeChannel === "grad-night" ? catalog.night : catalog.day;

  const idx = Number(state.cursors[activeChannel] || 0);
  const picked = pool[idx % pool.length];
  state.cursors[activeChannel] = (idx + 1) % pool.length;

  const prevJingleId = state.liveByChannel[activeChannel]?.jingle?.id || null;
  const chosenJingle = pickRandomJingle(catalog.jingles, prevJingleId);

  const entry = createSlotEntry(activeChannel, picked, chosenJingle, new Date(), reason);
  state.liveByChannel[activeChannel] = entry;
  state.history.unshift(entry);
  if (state.history.length > 500) {
    state.history = state.history.slice(0, 500);
  }
  if (reason !== "tick-background") {
    state.channel = activeChannel;
  }
  saveState(state);
  return entry;
}

// Проверяет, не закончился ли текущий трек по общему времени — и если да, перелистывает автоматически
async function syncExpiredSlots() {
  const state = await loadState();
  const nowMs = Date.now();
  let changed = false;

  for (const chId of ["grad-main", "grad-night"]) {
    const current = state.liveByChannel[chId];
    if (!current || !current.endsAt || nowMs >= current.endsAt) {
      await advanceChannelSlot(chId, "tick-background");
      changed = true;
    }
  }

  if (changed) {
    return await loadState();
  }
  return state;
}

module.exports = {
  MEDIA_ROOT,
  loadState,
  saveState,
  getCatalog,
  advanceChannelSlot,
  syncExpiredSlots
};