window.onerror = function(msg, url, line) {
  document.body.insertAdjacentHTML("afterbegin", `<div style="background:#ef4444;color:#fff;padding:12px;font-family:monospace;">Error on line ${line}: ${msg}</div>`);
};

function resetAnchor() {
  document.getElementById("anchorDatePicker").value = "1968-08-08";
  document.getElementById("anchorTimePicker").value = "19:35";
  updateUI();
}
function renderHexagram(containerId, hexNum) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  getHexLines(hexNum).forEach(bit => {
    const line = document.createElement("div");
    if (bit === 1) {
      line.className = "line-yang";
    } else {
      line.className = "line-yin";
      line.innerHTML = "<span></span><span></span>";
    }
    container.appendChild(line);
  });
}
function updateSpanAndCycles(jdn) {
  const { targetMs, anchorMs } = getExactTimestamps();
  const diffMin = Math.floor(Math.abs(targetMs - anchorMs) / 60000);
  const sign = targetMs >= anchorMs ? "+" : "−";
  const d = Math.floor(diffMin / 1440);
  const h = Math.floor((diffMin % 1440) / 60);
  const m = diffMin % 60;
  const tzCycles = ((targetMs - anchorMs) / (86400000 * 260)).toFixed(2);
  document.getElementById("spanMain").textContent = `${sign}${d.toLocaleString()}d ${h}h ${m}m`;
const tCycles = ((targetMs - anchorMs) / (86400000 * 384)).toFixed(2);
document.getElementById("spanSub").textContent = `${tzCycles} Tzolk'in (260d) • ${tCycles} Tesla (384d) • ${(d / 365.2422).toFixed(2)} solar yrs`;
  const tzIdx = (((jdn - 584283 + 159) % 260) + 260) % 260;
  const toNext = (260 - tzIdx) % 260 || 260;
  const nextImix = new Date(currentDate.getTime() + toNext * 86400000).toLocaleDateString("en-US", {
    timeZone: "UTC", month: "short", day: "numeric", year: "numeric"
  });
  document.getElementById("tzolkinSub").textContent += ` • ${Math.floor(Math.abs(tzCycles))} cycles since anchor • Next 1 Imix: ${nextImix} (in ${toNext}d)`;
}
function updateUI() {
  const yyyy = currentDate.getUTCFullYear();
  const mm = String(currentDate.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(currentDate.getUTCDate()).padStart(2, "0");
  document.getElementById("datePicker").value = `${yyyy}-${mm}-${dd}`;

  const jdn = getJulianDayNumber(currentDate);

  // 1. Gregorian
  document.getElementById("gregorianMain").textContent = currentDate.toLocaleDateString("en-US", {
    timeZone: "UTC", weekday: "short", year: "numeric", month: "long", day: "numeric"
  });
  document.getElementById("gregorianSub").textContent = `Julian Day Number: ${jdn.toLocaleString()}`;

  // 2. Julian
  document.getElementById("julianMain").textContent = getJulianCalendar(jdn);
  const diffDays = Math.floor(yyyy / 100) - Math.floor(yyyy / 400) - 2;
  document.getElementById("julianSub").textContent = `Calendar offset: ${diffDays} days behind Gregorian`;

  // 3. Mayan
  const mayan = getMayanCalendar(jdn);
  document.getElementById("mayanMain").textContent = mayan.longCount;
  document.getElementById("mayanSub").textContent = mayan.round;
  
  // Tzolkin 
  const tzolkin = getTzolkinDetail(jdn);
document.getElementById("tzolkinMain").textContent = tzolkin.main;
document.getElementById("tzolkinSub").textContent = tzolkin.sub;
updateSpanAndCycles(jdn);

  // 4. Hebrew
  document.getElementById("hebrewMain").textContent = new Intl.DateTimeFormat("en-u-ca-hebrew", {
    timeZone: "UTC", day: "numeric", month: "long", year: "numeric"
  }).format(currentDate);
  document.getElementById("hebrewSub").textContent = "Anno Mundi (AM) Lunisolar Reckoning";

  // 5. Islamic
  document.getElementById("islamicMain").textContent = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    timeZone: "UTC", day: "numeric", month: "long", year: "numeric"
  }).format(currentDate);
  document.getElementById("islamicSub").textContent = "Tabular / Umm al-Qura Hijri";

  // 6. Chinese
  const chineseFull = new Intl.DateTimeFormat("en-u-ca-chinese", {
    timeZone: "UTC", dateStyle: "full"
  }).format(currentDate);
  document.getElementById("chineseMain").textContent = chineseFull;
  document.getElementById("chineseSub").textContent = "Traditional Lunisolar Sexagenary Cycle";
  
  // 7. Moon
  const moon = calcMoon(jdn);
document.getElementById("lunarMain").textContent = moon.label;
document.getElementById("lunarSub").textContent = moon.info;

  // 8. I Ching Calculations (Anchored to Dec 21 Winter Solstice)
  let solstice = new Date(Date.UTC(yyyy, 11, 21));
  if (currentDate < solstice) {
    solstice = new Date(Date.UTC(yyyy - 1, 11, 21));
  }
  const daysSinceSolstice = Math.floor((currentDate - solstice) / (1000 * 60 * 60 * 24));
  const solarYearProgress = (daysSinceSolstice % 365.2422) / 365.2422;
  
  // Olympiad 
 const oly = calcOlympiad(jdn);
document.getElementById("olympiadMain").textContent = oly.main;
document.getElementById("olympiadSub").textContent = oly.sub;

  //Tesla Cycles 
const tesla = computeTesla(jdn);
document.getElementById("teslaMain").textContent = tesla.main;
document.getElementById("teslaSub").textContent = tesla.sub;


  // Seasonal Cardinal Hexagram
  let seasonHex = 29; // Winter (Kan)
  let seasonLabel = "Winter Solstice — Equinox";
  if (solarYearProgress >= 0.25 && solarYearProgress < 0.5) {
    seasonHex = 51; // Spring (Zhen)
    seasonLabel = "Spring Equinox — Summer Solstice";
  } else if (solarYearProgress >= 0.5 && solarYearProgress < 0.75) {
    seasonHex = 30; // Summer (Li)
    seasonLabel = "Summer Solstice — Autumn Equinox";
  } else if (solarYearProgress >= 0.75) {
    seasonHex = 58; // Autumn (Dui)
    seasonLabel = "Autumn Equinox — Winter Solstice";
  }

  document.getElementById("seasonHexMain").textContent = `#${seasonHex} ${HEXAGRAMS[seasonHex].name}`;
  document.getElementById("seasonHexSub").textContent = `${seasonLabel} • ${HEXAGRAMS[seasonHex].desc}`;
  renderHexagram("seasonHexVisual", seasonHex);

  // Monthly Sovereign Hexagram
  const monthIdx = Math.min(11, Math.floor(solarYearProgress * 12));
  const monthHex = SOVEREIGN_12[monthIdx];
  document.getElementById("monthHexMain").textContent = `#${monthHex} ${HEXAGRAMS[monthHex].name}`;
  document.getElementById("monthHexSub").textContent = `Solar Month ${monthIdx + 1} of 12 • ${HEXAGRAMS[monthHex].desc}`;
  renderHexagram("monthHexVisual", monthHex);

  // Daily Meng Xi 60-Hexagram Cycle (~6.087 days per hexagram)
  const dayIdx = Math.min(59, Math.floor(solarYearProgress * 60));
  const dayHex = MENG_XI_60[dayIdx];
  const activeLine = Math.min(6, Math.floor((solarYearProgress * 360) % 6) + 1);
  document.getElementById("dayHexMain").textContent = `#${dayHex} ${HEXAGRAMS[dayHex].name}`;
  document.getElementById("dayHexSub").textContent = `Period ${dayIdx + 1}/60 (Line ${activeLine} active) • ${HEXAGRAMS[dayHex].desc}`;
  renderHexagram("dayHexVisual", dayHex);
}

function shiftDays(delta) {
  currentDate.setUTCDate(currentDate.getUTCDate() + delta);
  updateUI();
}

function getExactTimestamps() {
  const dStr = document.getElementById("datePicker").value;
  const tStr = document.getElementById("timePicker").value || "00:00";
  const aDStr = document.getElementById("anchorDatePicker").value || "1968-08-08";
  const aTStr = document.getElementById("anchorTimePicker").value || "19:35";
  return { targetMs: Date.parse(`${dStr}T${tStr}:00Z`), anchorMs: Date.parse(`${aDStr}T${aTStr}:00Z`) };
}

function setToday() {
  const now = new Date();
  currentDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const hh = String(now.getUTCHours()).padStart(2, "0");
  const mm = String(now.getUTCMinutes()).padStart(2, "0");
  document.getElementById("timePicker").value = `${hh}:${mm}`;
  updateUI();
}

document.getElementById("datePicker").addEventListener("change", (e) => {
  if (!e.target.value) return;
  const [y, m, d] = e.target.value.split("-").map(Number);
  currentDate = new Date(Date.UTC(y, m - 1, d));
  updateUI();
});

["timePicker", "anchorDatePicker", "anchorTimePicker"].forEach(id => {
  document.getElementById(id).addEventListener("change", updateUI);
});
function tickClock() {
  const now = new Date();
  document.getElementById("liveClock").textContent = now.toLocaleTimeString([], { hour12: false });
  document.getElementById("liveTz").textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
}
setInterval(tickClock, 1000); tickClock();

let tMode = "sw", tRunning = false, tMs = 0, tLast = 0;

function formatHMS(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(sec / 3600)).padStart(2, "0");
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}
function switchTimerMode(mode) {
  tMode = mode;
  tRunning = false;
  document.getElementById("cdInputWrap").style.display = mode === "cd" ? "inline-flex" : "none";
  document.getElementById("btnSw").className = mode === "sw" ? "primary" : "";
  document.getElementById("btnCd").className = mode === "cd" ? "primary" : "";
  resetTimer();
}
function toggleTimer() {
  tRunning = !tRunning;
  if (tRunning) tLast = Date.now();
  document.getElementById("btnStartPause").textContent = tRunning ? "Pause" : "Start";
}
function resetTimer() {
  tRunning = false;
  document.getElementById("btnStartPause").textContent = "Start";
  const mins = Math.max(1, Number(document.getElementById("cdMins").value) || 5);
  tMs = tMode === "cd" ? mins * 60000 : 0;
  document.getElementById("timerReadout").style.color = "var(--text)";
  document.getElementById("timerReadout").textContent = formatHMS(tMs);
}
setInterval(() => {
  if (!tRunning) return;
  const now = Date.now();
  const delta = now - tLast;
  tLast = now;
  tMs = tMode === "sw" ? tMs + delta : tMs - delta;
    if (tMode === "cd" && tMs <= 0) {
    tMs = 0;
    tRunning = false;
    document.getElementById("btnStartPause").textContent = "Start";
    document.getElementById("timerReadout").style.color = "var(--gold)";
    playChime();
  }
  document.getElementById("timerReadout").textContent = formatHMS(tMs);
}, 100);
setToday();

// === Scientific Metronome Controller (js/app.js) — Part 1 ===

(function initCleverMetronome() {
  const AUDIO_MIN_BPM = 30;
  const AUDIO_MAX_BPM = 260;
  const TRIGGER_MIN_BPM = 10;         // 0.17 Hz
  const TRIGGER_MAX_BPM = 1200000;    // 20,000 Hz (20 kHz)
  const CONTINUOUS_THRESHOLD_HZ = 50; // Switch to hardware-rate square oscillator > 50 Hz
  const MAX_DUTY_RATIO = 0.25;

  // Authentic accent groupings for compound & exotic meters
  const ACCENT_PATTERNS = {
    2: Array.of(0),
    3: Array.of(0),
    4: Array.of(0),
    5: Array.of(0),
    6: Array.of(0, 3),
    7: Array.of(0, 3, 5),       // 3 + 2 + 2
    9: Array.of(0, 3, 6),       // 3 + 3 + 3
    11: Array.of(0, 3, 6, 9),   // 3 + 3 + 3 + 2
    12: Array.of(0, 3, 6, 9),   // 3 + 3 + 3 + 3
    13: Array.of(0, 3, 6, 9, 11) // 3 + 3 + 3 + 2 + 2
  };

  let bpm = 108.00;
  let displayUnit = "bpm"; // "bpm" | "hz"
  let beatsPerBar = 4;
  let accentEnabled = true;
  let mode = "audio"; // "audio" | "trigger"
  let pulseWidthMs = 10;
  let isPlaying = false;
  let currentBeat = 0;
  let nextNoteTime = 0;
  let timerID = null;
  let tapTimes = [];

  // DOM Elements
  const bpmInputEl = document.getElementById("metro-bpm-val");
  const unitBtn = document.getElementById("metro-unit-btn");
  const tempoNameEl = document.getElementById("metro-tempo-name");
  const sliderEl = document.getElementById("metro-slider");
  const presetSelect = document.getElementById("metro-preset-select");
  const accentBtn = document.getElementById("metro-accent-btn");
  const sigSelect = document.getElementById("metro-sig-select");
  const triggerPanel = document.getElementById("metro-trigger-panel");
  const pwSlider = document.getElementById("metro-pw-slider");
  const pwValEl = document.getElementById("metro-pw-val");
  const dutyValEl = document.getElementById("metro-duty-val");
  const toggleBtn = document.getElementById("metro-toggle-btn");
  const tapBtn = document.getElementById("metro-tap-btn");
  const dotsContainer = document.getElementById("metro-pulse-dots");
  const modeBtns = Array.from(document.querySelectorAll("[data-metro-mode]"));

  if (!bpmInputEl || !toggleBtn || !dotsContainer) return;

  function getBounds() {
    return mode === "trigger"
      ? { min: TRIGGER_MIN_BPM, max: TRIGGER_MAX_BPM }
      : { min: AUDIO_MIN_BPM, max: AUDIO_MAX_BPM };
  }

  function isAccentBeat(beatIndex) {
    if (!accentEnabled) return false;
    const pattern = ACCENT_PATTERNS[beatsPerBar] || Array.of(0);
    return pattern.includes(beatIndex);
  }
  
  function renderDots() {
    dotsContainer.innerHTML = "";
    dotsContainer.classList.toggle("compact", beatsPerBar > 6);
    for (let i = 0; i < beatsPerBar; i++) {
      const dot = document.createElement("span");
      dot.className = "metro-dot";
      if (isAccentBeat(i)) {
        dot.classList.add("accent");
      }
      dotsContainer.appendChild(dot);
    }
  }

  function formatFreqBadge(hz) {
    if (hz >= 1000) return `${(hz / 1000).toFixed(2)} kHz`;
    return `${hz.toFixed(2)} Hz`;
  }

  function getTempoMarking(val) {
    const hz = val / 60;
    if (mode === "trigger") {
      return displayUnit === "hz"
        ? `${Math.round(val).toLocaleString()} BPM`
        : formatFreqBadge(hz);
    }
    if (val < 45) return "Grave";
    if (val < 60) return "Largo";
    if (val < 76) return "Adagio";
    if (val < 96) return "Andante";
    if (val < 116) return "Moderato";
    if (val < 144) return "Allegro";
    if (val < 176) return "Vivace";
    return "Presto";
  }

  function updatePulseWidthAndDuty() {
    const hz = bpm / 60;
    const isContinuous = mode === "trigger" && hz > CONTINUOUS_THRESHOLD_HZ;

    if (isContinuous) {
      pwValEl.textContent = "50% Square";
      dutyValEl.textContent = "50.0%";
      pwSlider.disabled = true;
      pwSlider.style.setProperty("--pw-progress", "50%");
      return;
    }

    pwSlider.disabled = false;
    const beatPeriodMs = 60000 / bpm;
    const maxSafePw = Math.max(1, Math.floor(beatPeriodMs * MAX_DUTY_RATIO));

    if (pulseWidthMs > maxSafePw) {
      pulseWidthMs = maxSafePw;
      pwSlider.value = pulseWidthMs;
    }

    const dutyPct = (pulseWidthMs / beatPeriodMs) * 100;
    pwValEl.textContent = `${pulseWidthMs} ms`;
    dutyValEl.textContent = `${dutyPct.toFixed(1)}%`;

    const pwPct = ((pulseWidthMs - 1) / (100 - 1)) * 100;
    pwSlider.style.setProperty("--pw-progress", `${Math.max(0, Math.min(100, pwPct))}%`);
  }

  function bpmToSliderPos(val) {
    if (mode !== "trigger") return val;
    const minLog = Math.log(TRIGGER_MIN_BPM);
    const maxLog = Math.log(TRIGGER_MAX_BPM);
    return ((Math.log(val) - minLog) / (maxLog - minLog)) * 1000;
  }

  function sliderPosToBpm(pos) {
    if (mode !== "trigger") return pos;
    const minLog = Math.log(TRIGGER_MIN_BPM);
    const maxLog = Math.log(TRIGGER_MAX_BPM);
    return Math.exp(minLog + (pos / 1000) * (maxLog - minLog));
  }

  function updateDisplayValue() {
    if (displayUnit === "hz") {
      const hz = bpm / 60;
      bpmInputEl.value = hz >= 100 ? hz.toFixed(1) : hz.toFixed(2);
      unitBtn.textContent = "Hz";
    } else {
      bpmInputEl.value = bpm >= 1000 ? bpm.toFixed(0) : bpm.toFixed(2);
      unitBtn.textContent = "BPM";
    }
  }

    // === Scientific Metronome Controller (js/app.js) — Part 2 ===
  function setBpm(newBpm, fromPreset = false, skipInputUpdate = false) {
    const { min, max } = getBounds();
    const parsed = Number(newBpm);
    if (Number.isNaN(parsed) || parsed <= 0) return;

    const clamped = Math.min(max, Math.max(min, parsed));
    bpm = Math.round(clamped * 100) / 100;

    if (!skipInputUpdate) {
      updateDisplayValue();
    }

    if (mode === "trigger") {
      sliderEl.min = 0;
      sliderEl.max = 1000;
      sliderEl.step = 1;
      const pos = bpmToSliderPos(bpm);
      sliderEl.value = pos;
      sliderEl.style.setProperty("--metro-progress", `${(pos / 1000) * 100}%`);
    } else {
      sliderEl.min = AUDIO_MIN_BPM;
      sliderEl.max = AUDIO_MAX_BPM;
      sliderEl.step = 0.1;
      sliderEl.value = bpm;
      const pct = ((bpm - AUDIO_MIN_BPM) / (AUDIO_MAX_BPM - AUDIO_MIN_BPM)) * 100;
      sliderEl.style.setProperty("--metro-progress", `${Math.max(0, Math.min(100, pct))}%`);
    }

    tempoNameEl.textContent = getTempoMarking(bpm);

    if (!fromPreset && presetSelect) {
      const matched = Array.from(presetSelect.options).find(
        (opt) => opt.value !== "custom" && Math.abs(Number(opt.value) - bpm) < 0.05
      );
      presetSelect.value = matched ? matched.value : "custom";
    }

    updatePulseWidthAndDuty();

    // Update continuous oscillator frequency live if running > 50 Hz
    if (isPlaying && mode === "trigger" && typeof setContinuousTrigger === "function") {
      const hz = bpm / 60;
      if (hz > CONTINUOUS_THRESHOLD_HZ) {
        setContinuousTrigger(hz, true);
      } else {
        setContinuousTrigger(0, false);
      }
    }
  }

  function setMode(newMode) {
    mode = newMode;
    modeBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.metroMode === mode);
    });

    triggerPanel.classList.toggle("visible", mode === "trigger");

    if (mode === "trigger") {
      displayUnit = "hz";
      if (accentEnabled) {
        accentEnabled = false;
        accentBtn.classList.remove("active");
        renderDots();
      }
    } else {
      displayUnit = "bpm";
      if (typeof setContinuousTrigger === "function") {
        setContinuousTrigger(0, false);
      }
      if (!accentEnabled) {
        accentEnabled = true;
        accentBtn.classList.add("active");
        renderDots();
      }
    }

    setBpm(bpm);
  }

  function highlightDot(beatIndex) {
    const dots = dotsContainer.querySelectorAll(".metro-dot");
    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === beatIndex);
    });

    const beatMs = 60000 / bpm;
    const ledDuration = mode === "trigger"
      ? Math.min(beatMs * 0.65, Math.max(18, pulseWidthMs))
      : Math.min(180, Math.max(40, beatMs * 0.3));

    setTimeout(() => {
      if (dots[beatIndex]) dots[beatIndex].classList.remove("active");
    }, ledDuration);
  }

  function clearDots() {
    dotsContainer.querySelectorAll(".metro-dot").forEach((dot) => {
      dot.classList.remove("active");
    });
  }

  function scheduler() {
    const ctx = window.audioCtx || (window.audioCtx = new (window.AudioContext || window.webkitAudioContext)());
    const hz = bpm / 60;

    // Above 50 Hz in Trigger mode, use continuous hardware-rate square oscillator
    if (mode === "trigger" && hz > CONTINUOUS_THRESHOLD_HZ) {
      if (typeof setContinuousTrigger === "function") {
        setContinuousTrigger(hz, true);
      }
      if (ctx.currentTime >= nextNoteTime) {
        const beatToVisual = currentBeat;
        highlightDot(beatToVisual);
        currentBeat = (currentBeat + 1) % beatsPerBar;
        nextNoteTime = ctx.currentTime + 0.05;
      }
      return;
    } else if (typeof setContinuousTrigger === "function") {
      setContinuousTrigger(0, false);
    }

    while (nextNoteTime < ctx.currentTime + 0.1) {
      const beatToSchedule = currentBeat;
      const accent = isAccentBeat(beatToSchedule);

      if (typeof playMetronomeClick === "function") {
        playMetronomeClick(nextNoteTime, {
          isAccent: accent,
          mode,
          pulseWidthMs
        });
      }

      const delayMs = Math.max(0, (nextNoteTime - ctx.currentTime) * 1000);
      setTimeout(() => {
        if (isPlaying) highlightDot(beatToSchedule);
      }, delayMs);

      const secondsPerBeat = 60.0 / bpm;
      nextNoteTime += secondsPerBeat;
      currentBeat = (currentBeat + 1) % beatsPerBar;
    }
  }

  function toggleMetronome() {
    const ctx = window.audioCtx || (window.audioCtx = new (window.AudioContext || window.webkitAudioContext)());
    if (ctx.state === "suspended") ctx.resume();

    isPlaying = !isPlaying;
    if (isPlaying) {
      currentBeat = 0;
      nextNoteTime = ctx.currentTime + 0.02;
      scheduler();
      timerID = setInterval(scheduler, 15);
      toggleBtn.textContent = "Stop";
    } else {
      clearInterval(timerID);
      timerID = null;
      if (typeof setContinuousTrigger === "function") {
        setContinuousTrigger(0, false);
      }
      clearDots();
      toggleBtn.textContent = "Start";
    }
  }

  function handleTapTempo() {
    const now = performance.now();
    if (tapTimes.length > 0 && now - tapTimes[tapTimes.length - 1] > 2500) {
      tapTimes = [];
    }

    tapTimes.push(now);
    if (tapTimes.length > 8) {
      tapTimes.shift();
    }

    if (tapTimes.length >= 2) {
      const intervals = [];
      for (let i = 1; i < tapTimes.length; i++) {
        intervals.push(tapTimes[i] - tapTimes[i - 1]);
      }
      const avgMs = intervals.reduce((sum, val) => sum + val, 0) / intervals.length;
      setBpm(60000 / avgMs);
    }
  }

  function commitNumericInput() {
    const val = Number(bpmInputEl.value);
    if (Number.isNaN(val) || val <= 0) {
      updateDisplayValue();
      return;
    }
    const targetBpm = displayUnit === "hz" ? val * 60 : val;
    setBpm(targetBpm);
  }

  // Event Listeners
  toggleBtn.addEventListener("click", toggleMetronome);
  tapBtn.addEventListener("click", handleTapTempo);

  sliderEl.addEventListener("input", (e) => {
    const raw = Number(e.target.value);
    setBpm(sliderPosToBpm(raw));
  });

  bpmInputEl.addEventListener("change", commitNumericInput);
  bpmInputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commitNumericInput();
      bpmInputEl.blur();
    }
  });

  unitBtn.addEventListener("click", () => {
    displayUnit = displayUnit === "bpm" ? "hz" : "bpm";
    updateDisplayValue();
    tempoNameEl.textContent = getTempoMarking(bpm);
  });

  presetSelect.addEventListener("change", (e) => {
    if (e.target.value !== "custom") {
      const targetBpm = Number(e.target.value);
      if (targetBpm > AUDIO_MAX_BPM && mode !== "trigger") {
        setMode("trigger");
      }
      setBpm(targetBpm, true);
    }
  });

  accentBtn.addEventListener("click", () => {
    accentEnabled = !accentEnabled;
    accentBtn.classList.toggle("active", accentEnabled);
    renderDots();
  });

  sigSelect.addEventListener("change", (e) => {
    beatsPerBar = Number(e.target.value);
    currentBeat = 0;
    renderDots();
  });

  pwSlider.addEventListener("input", (e) => {
    pulseWidthMs = Number(e.target.value);
    updatePulseWidthAndDuty();
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.metroMode));
  });

  // Initialize
  renderDots();
  setBpm(bpm, true);
})();
