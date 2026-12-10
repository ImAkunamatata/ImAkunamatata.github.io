const fs = require("fs");
const path = require("path");
const { execFile } = require("child_process");
const { getCatalog, loadState, saveState } = require("./radioEngine");

const TARGET_SECONDS = 3600; // Ровно 1 час = 3600 секунд

const DEFAULT_HOST_LINES = [
  "Ведущий в студии ГРАДЪ FM: добро пожаловать в CRINGE CLUB, сейчас будет максимально неловко.",
  "Ведущий: если вы это слышите — вы уже в клубе. Не переключайтесь.",
  "Ведущий: следующая подборка заряжена на чистый кринж и плотный бас."
];

const DEFAULT_OFFBEAT_ADS = [
  "Внештатные новости: в Граде зафиксирован аномальный рост кринжа в комментариях. Держим ситуацию на контроле.",
  "Реклама: «Золотая эссенция» — если нервы сдали, хотя бы цепочка будет блестеть.",
  "Внештатная сводка: ведущий забыл текст подводки, но сделал вид, что так и задумано."
];

function formatSecToClock(totalSec) {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function runFfmpegConcat(fileList, outFilePath) {
  return new Promise((resolve) => {
    if (!fileList.length) return resolve(false);

    const listTxtPath = path.join(__dirname, "data", "concat_list.txt");
    const content = fileList
      .map((f) => `file '${f.replace(/'/g, "'\\''")}'`)
      .join("\n");
    fs.writeFileSync(listTxtPath, content, "utf8");

    execFile(
      "ffmpeg",
      ["-y", "-f", "concat", "-safe", "0", "-i", listTxtPath, "-c", "copy", outFilePath],
      (err) => {
        if (err) return resolve(false);
        resolve(true);
      }
    );
  });
}

async function buildOneHourCringeEpisode(customTitle = null) {
  const catalog = await getCatalog();
  const state = loadState();

  const musicPool = [...catalog.day, ...catalog.night];
  const jinglePool = catalog.jingles;
  const hostPool = catalog.host;
  const adsPool = catalog.ads;

  const segments = [];
  const filesToConcat = [];
  let elapsedSec = 0;
  let blockIndex = 0;

  while (elapsedSec < TARGET_SECONDS) {
    const remaining = TARGET_SECONDS - elapsedSec;

    // 1. Джингл / ведущий / внештатные новости или реклама каждые несколько треков
    if (blockIndex > 0 && blockIndex % 3 === 0 && remaining >= 8) {
      if (blockIndex % 6 === 0 && adsPool.length) {
        const ad = adsPool[blockIndex % adsPool.length];
        const dur = Math.min(ad.durationSec, remaining);
        segments.push({
          type: "offbeat_ad",
          start: formatSecToClock(elapsedSec),
          title: `[ВНЕШТАТ / РЕКЛАМА] ${ad.title}`,
          artist: ad.artist,
          durationSec: dur
        });
        filesToConcat.push(path.join(catalog.ads[0].folder ? __dirname : __dirname, "media", "ads", ad.file));
        elapsedSec += dur;
        blockIndex++;
        continue;
      }

      if (hostPool.length) {
        const hostItem = hostPool[blockIndex % hostPool.length];
        const dur = Math.min(hostItem.durationSec, remaining);
        segments.push({
          type: "host",
          start: formatSecToClock(elapsedSec),
          title: `[ВЕДУЩИЙ] ${hostItem.title}`,
          artist: hostItem.artist,
          durationSec: dur
        });
        filesToConcat.push(path.join(__dirname, "media", "host", hostItem.file));
        elapsedSec += dur;
        blockIndex++;
        continue;
      }

      if (jinglePool.length) {
        const jingle = jinglePool[blockIndex % jinglePool.length];
        const dur = Math.min(jingle.durationSec, remaining);
        segments.push({
          type: "jingle",
          start: formatSecToClock(elapsedSec),
          title: `[ДЖИНГЛ] ${jingle.title}`,
          artist: jingle.artist,
          durationSec: dur
        });
        filesToConcat.push(path.join(__dirname, "media", "jingles", jingle.file));
        elapsedSec += dur;
        blockIndex++;
        continue;
      }

      // Виртуальная вставка ведущего / внештатной новости, если папка пуста
      const virtualDur = Math.min(15, remaining);
      const isAd = blockIndex % 6 === 0;
      const text = isAd
        ? DEFAULT_OFFBEAT_ADS[blockIndex % DEFAULT_OFFBEAT_ADS.length]
        : DEFAULT_HOST_LINES[blockIndex % DEFAULT_HOST_LINES.length];

      segments.push({
        type: isAd ? "offbeat_ad" : "host",
        start: formatSecToClock(elapsedSec),
        title: isAd ? "Внештатные новости / Реклама" : "Реплика ведущего",
        artist: text,
        durationSec: virtualDur
      });
      elapsedSec += virtualDur;
      blockIndex++;
      continue;
    }

    // 2. Музыкальный трек
    const song = musicPool[blockIndex % musicPool.length];
    const dur = Math.min(song.durationSec, remaining);
    segments.push({
      type: "track",
      start: formatSecToClock(elapsedSec),
      title: song.title,
      artist: song.artist,
      durationSec: dur
    });
    if (song.folder && song.file) {
      filesToConcat.push(path.join(__dirname, "media", song.folder, song.file));
    }
    elapsedSec += dur;
    blockIndex++;
  }

  const now = new Date();
  const dateTag = `${String(now.getDate()).padStart(2, "0")}-${String(now.getMonth() + 1).padStart(2, "0")}-${now.getFullYear()}`;
  const epNumber = `#${String((state.podcasts?.length || 0) + 1).padStart(3, "0")}`;
  const outFilename = `cringe-club-${Date.now()}.mp3`;
  const outPath = path.join(__dirname, "broadcasts", outFilename);

  const renderedAudio = await runFfmpegConcat(filesToConcat, outPath);

  const episode = {
    id: `ep-cc-${Date.now()}`,
    title: customTitle || `${epNumber} (${dateTag}) • 1Ч`,
    duration: "60:00",
    durationSec: TARGET_SECONDS,
    url: renderedAudio ? `/broadcasts/${outFilename}` : "",
    segments,
    tracklist: segments.map((s) => `${s.start} ${s.title}`).join(" • ")
  };

  state.podcasts = state.podcasts || [];
  state.podcasts.unshift(episode);
  saveState(state);

  return episode;
}

module.exports = {
  TARGET_SECONDS,
  buildOneHourCringeEpisode
};