const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { execFile, spawn } = require("child_process");

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASS = process.env.ADMIN_PASS || "JungarikKrytoiGandon";

app.use(cors());
app.use(express.json());

const candidates = [
  __dirname,
  path.join(__dirname, ".."),
  path.join(__dirname, "public"),
  path.join(__dirname, "frontend")
];
const staticDir = candidates.find((dir) => fs.existsSync(path.join(dir, "index.html")));

if (staticDir) {
  app.use(express.static(staticDir));
  app.get("/", (req, res) => {
    res.sendFile(path.join(staticDir, "index.html"));
  });
}

const ARTISTS_BY_WAVE = {
  day: [
    { artist: "Toxi$", seeds: ["ЗНАК", "Hurt 2B Human", "Спидран", "Toxi$"] },
    { artist: "Дора", seeds: ["Втюрилась", "Секрет", "Дора"] },
    { artist: "Пошлая Молли", seeds: ["Любимая песня твоей сестры", "Нон-стоп", "Танцуй"] },
    { artist: "madk1d", seeds: ["ДИНАСТИЯ", "MALO 2.0", "madk1d"] },
    { artist: "VILLIAN", seeds: ["ДИНАСТИЯ", "VILLIAN"] },
    { artist: "163ONMYNECK", seeds: ["Трафик", "163ONMYNECK"] },
    { artist: "Scally Milano", seeds: ["Сделать это", "Scally Milano"] },
    { artist: "Bushido Zho", seeds: ["Я не верю в чудеса", "Bushido Zho"] },
    { artist: "OG Buda", seeds: ["MALO 2.0", "OG Buda"] },
    { artist: "Big Baby Tape", seeds: ["GTA VI", "Big Baby Tape"] },
    { artist: "uglystephan", seeds: ["Бэнгер", "uglystephan"] },
    { artist: "2hollis", seeds: ["2hollis", "2hollis hyperpop"] },
    { artist: "Платина", seeds: ["Платина", "Платина трек"] },
    { artist: "GONE.Fludd", seeds: ["GONE.Fludd", "GONE.Fludd трек"] },
    { artist: "9mice", seeds: ["9mice", "9mice трек"] },
    { artist: "Kai Angel", seeds: ["Kai Angel", "Kai Angel трек"] },
    { artist: "Heronwater", seeds: ["Heronwater", "Heronwater трек"] },
    { artist: "Friendly Thug 52 Ngg", seeds: ["Friendly Thug 52 Ngg", "Friendly Thug 52 Ngg трек"] },
    { artist: "ALBLAK 52", seeds: ["ALBLAK 52", "ALBLAK 52 трек"] },
    { artist: "Icegergert", seeds: ["Icegergert", "Icegergert трек"] },
    { artist: "MAYOT", seeds: ["MAYOT", "MAYOT трек"] },
    { artist: "Куок", seeds: ["Куок", "Куок трек"] },
    { artist: "Boulevard Depo", seeds: ["Boulevard Depo", "Boulevard Depo трек"] },
    { artist: "Lizer", seeds: ["Lizer", "Lizer трек"] },
    { artist: "Jeembo", seeds: ["Jeembo", "Jeembo трек"] },
    { artist: "Tveth", seeds: ["Tveth", "Tveth трек"] }
  ],
  night: [
    { artist: "Imperial Orchestra", seeds: ["Imperial Orchestra", "Imperial Orchestra Interstellar", "Imperial Orchestra Pirates", "Imperial Orchestra Gladiator", "Imperial Orchestra Dune"] },
    { artist: "Оля Холидей", seeds: ["Оля Холидей", "Оля Холидей тихий свет", "Оля Холидей утро после дождя", "Оля Холидей атмосферная песня"] },
    { artist: "Жанулька", seeds: ["Жанулька", "Жанулька шёпот в темноте", "Жанулька нежный пульс", "Жанулька атмосферный трек"] },
    { artist: "Sad Orchestra", seeds: ["sad orchestral remix", "melancholic orchestral", "sad violin orchestral"] },
    { artist: "Quiet Rooms", seeds: ["atmospheric ambient", "night ambient"] },
    { artist: "Velvet Strings", seeds: ["slow strings ambient", "velvet strings orchestral"] },
    { artist: "Midnight Tape", seeds: ["ambient night music", "midnight ambient"] },
    { artist: "Chamber Noir", seeds: ["dark ambient orchestral", "chamber noir ambient"] },
    { artist: "pyrokinesis", seeds: ["pyrokinesis", "pyrokinesis трек"] }
  ]
};

function buildCatalogFromArtists(waveKey) {
  const groups = ARTISTS_BY_WAVE[waveKey] || ARTISTS_BY_WAVE.day;
  const list = [];
  groups.forEach((grp, gIdx) => {
    grp.seeds.forEach((seed, sIdx) => {
      const isTitleSameAsArtist = seed.trim().toLowerCase() === grp.artist.trim().toLowerCase();
      list.push({
        title: isTitleSameAsArtist ? `${grp.artist} — #${sIdx + 1}` : seed,
        artist: grp.artist,
        isNew: (gIdx + sIdx) % 2 === 0,
        durationSec: 155 + ((gIdx * 17 + sIdx * 13) % 65),
        ymQuery: `${grp.artist} ${seed}`
      });
    });
  });
  return list;
}

const WAVES = {
  day: buildCatalogFromArtists("day"),
  night: buildCatalogFromArtists("night")
};

let stepByChannel = {
  "grad-main": 0,
  "grad-night": 2
};

const resolvedUrlCache = new Map();
const pendingResolveMap = new Map();

function getPool(channelId) {
  return channelId === "grad-night" ? WAVES.night : WAVES.day;
}

function runYtDlp(args) {
  return new Promise((resolve) => {
    execFile("yt-dlp", args, { timeout: 12000, maxBuffer: 1024 * 1024 * 4 }, (err, stdout, stderr) => {
      if (err) {
        console.error("[yt-dlp]:", (stderr || err.message || "").trim());
        return resolve("");
      }
      const line = String(stdout || "")
        .trim()
        .split(/\r?\n/)
        .map((s) => s.trim())
        .find((s) => s.startsWith("http"));
      resolve(line || "");
    });
  });
}

async function resolveYouTubeMusicUrl(query) {
  const cacheKey = `ym:${query}`;
  const cached = resolvedUrlCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < 1000 * 60 * 25) {
    return cached.url;
  }

  if (pendingResolveMap.has(cacheKey)) {
    return pendingResolveMap.get(cacheKey);
  }

  const promise = (async () => {
    try {
      const searchTarget = `ytsearch1:${query}`;

      let url = await runYtDlp([
        searchTarget,
        "-g",
        "-f",
        "ba/b",
        "--no-playlist",
        "--no-warnings",
        "--socket-timeout",
        "6"
      ]);

      if (!url) {
        url = await runYtDlp([
          "--extractor-args",
          "youtube:player_client=tv,android,web",
          searchTarget,
          "-g",
          "--no-playlist",
          "--no-warnings",
          "--socket-timeout",
          "6"
        ]);
      }

      if (url) {
        resolvedUrlCache.set(cacheKey, { url, ts: Date.now() });
      }
      return url;
    } finally {
      pendingResolveMap.delete(cacheKey);
    }
  })();

  pendingResolveMap.set(cacheKey, promise);
  return promise;
}

function prefetchWaveQueries(channelId, centerIdx) {
  const pool = getPool(channelId);
  const nextIdx = (centerIdx + 1) % pool.length;
  resolveYouTubeMusicUrl(pool[centerIdx].ymQuery || `${pool[centerIdx].artist} ${pool[centerIdx].title}`).catch(() => {});
  resolveYouTubeMusicUrl(pool[nextIdx].ymQuery || `${pool[nextIdx].artist} ${pool[nextIdx].title}`).catch(() => {});
}

function buildSlot(channelId, nowMs = Date.now(), stepOffset = 0) {
  stepByChannel[channelId] = (stepByChannel[channelId] || 0) + stepOffset;
  const pool = getPool(channelId);
  const idx = Math.abs(stepByChannel[channelId]) % pool.length;
  const trk = pool[idx];
  const jingleIdx = (idx % 5) + 1;
  const jingleDur = 4;
  const trackDur = Number(trk.durationSec) || 170;
  const startedAt = nowMs;
  const trackStartedAt = startedAt + jingleDur * 1000;
  const endsAt = trackStartedAt + trackDur * 1000;
  const ymQuery = trk.ymQuery || `${trk.artist} ${trk.title}`;

  prefetchWaveQueries(channelId, idx);

  return {
    id: `slot-${channelId}-${startedAt}-${idx}`,
    time: new Date(startedAt).toTimeString().slice(0, 5),
    hour: `${String(new Date(startedAt).getHours()).padStart(2, "0")}:00`,
    day: "today",
    channel: channelId,
    title: trk.title,
    artist: trk.artist,
    ymQuery,
    durationSec: trackDur,
    startedAt,
    trackStartedAt,
    endsAt,
    isNew: Boolean(trk.isNew),
    streamUrl: `/api/stream?channel=${encodeURIComponent(channelId)}`,
    jingle: {
      id: `jingle-${jingleIdx}`,
      index: jingleIdx,
      file: `Grad_Jingle${jingleIdx}.mp3`,
      title: `Джингл ${jingleIdx}`,
      artist: "ГРАДЪ FM",
      durationSec: jingleDur,
      url: `/media/jingles/Grad_Jingle${jingleIdx}.mp3`
    }
  };
}

const initNow = Date.now();
let liveByChannel = {
  "grad-main": buildSlot("grad-main", initNow, 0),
  "grad-night": buildSlot("grad-night", initNow, 0)
};

let history = [liveByChannel["grad-main"], liveByChannel["grad-night"]];
let podcasts = [];

function pushHistory(slot) {
  if (!slot || !slot.title) return;
  history = [{ ...slot }, ...history.filter((x) => x.id !== slot.id)].slice(0, 150);
}

function ensureFreshSlots() {
  const now = Date.now();
  for (const ch of ["grad-main", "grad-night"]) {
    const cur = liveByChannel[ch];
    if (!cur || now >= cur.endsAt) {
      const next = buildSlot(ch, now, 1);
      liveByChannel[ch] = next;
      pushHistory(next);
    }
  }
}

setInterval(ensureFreshSlots, 1000);

function requireAdmin(req, res, next) {
  const pass = req.headers["x-admin-password"] || req.body?.password;
  if (pass !== ADMIN_PASS) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

app.get("/api/state", (req, res) => {
  ensureFreshSlots();
  res.json({
    serverNow: Date.now(),
    liveByChannel,
    history,
    podcasts
  });
});

app.post("/api/channel", (req, res) => {
  ensureFreshSlots();
  const channel = req.body?.channel === "grad-night" ? "grad-night" : "grad-main";
  const track = liveByChannel[channel];
  if (track?.ymQuery) {
    resolveYouTubeMusicUrl(track.ymQuery).catch(() => {});
  }
  res.json({
    serverNow: Date.now(),
    channel,
    track
  });
});

app.post("/api/admin/login", (req, res) => {
  if (req.body?.password === ADMIN_PASS) {
    return res.json({ ok: true });
  }
  return res.status(401).json({ error: "Invalid password" });
});

app.post("/api/admin/skip", requireAdmin, (req, res) => {
  const channel = req.body?.channel === "grad-night" ? "grad-night" : "grad-main";
  const next = buildSlot(channel, Date.now(), 1);
  liveByChannel[channel] = next;
  pushHistory(next);
  res.json({
    serverNow: Date.now(),
    channel,
    track: next
  });
});

app.get("/api/search", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  if (!q) return res.json({ tracks: [], episodes: [] });

  const catalog = [...WAVES.day, ...WAVES.night];
  const merged = [...history, ...catalog];
  const seen = new Set();
  const tracks = [];

  for (const item of merged) {
    const key = `${(item.title || "").toLowerCase()}__${(item.artist || "").toLowerCase()}`;
    if (seen.has(key)) continue;
    if ((item.title || "").toLowerCase().includes(q) || (item.artist || "").toLowerCase().includes(q)) {
      seen.add(key);
      tracks.push({
        ...item,
        time: item.time || "LIVE",
        hour: item.hour || "21:00",
        day: item.day || "today"
      });
    }
  }

  res.json({ tracks, episodes: [] });
});

app.get("/api/stream", async (req, res) => {
  ensureFreshSlots();
  const channel = req.query.channel === "grad-night" ? "grad-night" : "grad-main";
  const slot = liveByChannel[channel];

  if (req.query.warmup === "1") {
    if (slot?.ymQuery) {
      resolveYouTubeMusicUrl(slot.ymQuery).catch(() => {});
    }
    return res.status(204).end();
  }

  const now = Date.now();
  const elapsedAfterJingleSec = Math.max(0, Math.floor((now - slot.trackStartedAt) / 1000));
  const maxOffset = Math.max(0, (Number(slot.durationSec) || 170) - 5);
  const offsetSec = Math.min(elapsedAfterJingleSec, maxOffset);
  const query = slot.ymQuery || `${slot.artist} ${slot.title}`;

  console.log(`[stream] channel=${channel} query="${query}" offset=${offsetSec}s`);
  const directUrl = await resolveYouTubeMusicUrl(query);
  if (!directUrl) {
    console.error(`[stream] FAILED to resolve URL for "${query}"`);
    return res.status(502).send("Stream unavailable");
  }

  res.writeHead(200, {
    "Content-Type": "audio/mpeg",
    "Transfer-Encoding": "chunked",
    "Cache-Control": "no-cache, no-store, must-revalidate",
    "X-Accel-Buffering": "no",
    "Connection": "keep-alive"
  });

  const ffmpeg = spawn("ffmpeg", [
    "-probesize", "32k",
    "-analyzeduration", "0",
    "-fflags", "nobuffer",
    "-reconnect", "1",
    "-reconnect_streamed", "1",
    "-reconnect_delay_max", "2",
    ...(offsetSec > 0 ? ["-ss", String(offsetSec)] : []),
    "-i", directUrl,
    "-vn",
    "-f", "mp3",
    "-b:a", "192k",
    "pipe:1"
  ]);

  ffmpeg.stdout.pipe(res);

  ffmpeg.stderr.on("data", (chunk) => {
    const msg = chunk.toString();
    if (/error|invalid|not found|denied|failed/i.test(msg)) {
      console.error("[ffmpeg]:", msg.trim());
    }
  });

  const cleanup = () => {
    try { ffmpeg.kill("SIGKILL"); } catch (_) {}
  };

  req.on("close", cleanup);
  req.on("aborted", cleanup);
  ffmpeg.on("error", (err) => {
    console.error("[ffmpeg spawn error]:", err.message || err);
    cleanup();
    if (!res.headersSent) {
      res.status(500).send("FFmpeg failed");
    } else if (!res.writableEnded) {
      res.end();
    }
  });
  ffmpeg.on("close", () => {
    if (!res.writableEnded) res.end();
  });
});

app.listen(PORT, () => {
  console.log(`GRAD FM stream server running on http://localhost:${PORT}`);
});