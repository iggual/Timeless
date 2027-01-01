function playChime() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  [432, 540, 648, 864].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const t = ctx.currentTime + i * 0.22;
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.25, t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 1.45);
  });
}

// METRONOME CLICK FUNCTION 

function playMetronomeClick(time, options = {}) {
  const {
    isAccent = false,
    mode = "audio",
    pulseWidthMs = 15
  } = typeof options === "boolean" ? { isAccent: options } : options;

  const ctx = window.audioCtx || (window.audioCtx = new (window.AudioContext || window.webkitAudioContext)());
  if (ctx.state === "suspended") ctx.resume();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (mode === "trigger") {
    // ZVS / Optical Interrupter Mode:
    // Full-scale (1.0) flat-topped square carrier burst so AC-coupled audio jacks pass the full pulse width cleanly
    const durationSec = Math.max(0.001, pulseWidthMs / 1000);
    osc.type = "square";
    osc.frequency.setValueAtTime(isAccent ? 864 : 432, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(1.0, time + 0.0005);
    gain.gain.setValueAtTime(1.0, time + durationSec - 0.0005);
    gain.gain.linearRampToValueAtTime(0.0001, time + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + durationSec + 0.002);
  } else {
    // Standard Musical Audio Mode:
    // Low-pass filtered square wave (432 Hz / 864 Hz) for a warm, woody circuit click
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(isAccent ? 2400 : 1800, time);
    filter.Q.setValueAtTime(2.5, time);

    osc.type = "square";
    osc.frequency.setValueAtTime(isAccent ? 864 : 432, time);
    osc.frequency.exponentialRampToValueAtTime(isAccent ? 432 : 216, time + 0.04);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(isAccent ? 0.32 : 0.2, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + 0.055);
  }
}

let continuousTriggerOsc = null;
let continuousTriggerGain = null;

function setContinuousTrigger(freqHz, active) {
  const ctx = window.audioCtx || (window.audioCtx = new (window.AudioContext || window.webkitAudioContext)());
  if (ctx.state === "suspended") ctx.resume();

  if (!active) {
    if (continuousTriggerOsc) {
      try {
        continuousTriggerOsc.stop();
        continuousTriggerOsc.disconnect();
      } catch (e) {}
      continuousTriggerOsc = null;
      continuousTriggerGain = null;
    }
    return;
  }

  if (!continuousTriggerOsc) {
    continuousTriggerOsc = ctx.createOscillator();
    continuousTriggerGain = ctx.createGain();
    continuousTriggerOsc.type = "square";
    continuousTriggerOsc.frequency.setValueAtTime(freqHz, ctx.currentTime);
    continuousTriggerGain.gain.setValueAtTime(1.0, ctx.currentTime);
    continuousTriggerOsc.connect(continuousTriggerGain);
    continuousTriggerGain.connect(ctx.destination);
    continuousTriggerOsc.start();
  } else {
    continuousTriggerOsc.frequency.setTargetAtTime(freqHz, ctx.currentTime, 0.002);
  }
}
