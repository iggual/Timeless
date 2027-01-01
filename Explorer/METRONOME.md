# Scientific Metronome — Timeless Explorer

A dual-mode precision Web Audio metronome and signal-burst generator built into **Timeless Explorer**. Designed both for musical practice in standard and odd/compound meters and as a prototype hardware trigger source for **ZVS drivers** and **optical Tesla coil interrupters** via a standard audio output jack.

---

## 1. Dual Operating Modes

### Audio Mode (Musical and Harmonic Practice)
* **Frequency Range:** `30.00 BPM` to `260.00 BPM` (`0.50 Hz` to `4.33 Hz`).
* **432 Hz Harmonic Synthesis:** Generates a low-pass filtered square-wave click (`1800 Hz` to `2400 Hz` cutoff with `Q = 2.5`) tuned to the **432 Hz** harmonic series:
  * **Primary and Sub-group Accents:** `864 Hz` (octave) paired with an orange (`#f97316`) LED pulse.
  * **Standard Beats:** `432 Hz` fundamental paired with a cyan (`#38bdf8`) LED pulse.
* **Time Signatures:** Supports standard (`2/4`, `3/4`, `4/4`, `5/4`) and compound/exotic meters (`6/8`, `7/8 [3+2+2]`, `9/8 [3+3+3]`, `11/8 [3+3+3+2]`, `12/8 [3+3+3+3]`, `13/8 [3+3+3+2+2]`), with a one-click **Accent** toggle to flatten all beats into uniform pulses.
* **Tap Tempo:** Rolling average across the last **4 to 8 taps** (auto-resets after `2.5 s` of inactivity).

### Trigger Mode (ZVS and Coil Interrupter Prototype)
* **Extended Frequency Range:** `0.17 Hz` (`10 BPM`) up to **`20.00 kHz`** (`1,200,000 BPM`) via a logarithmic slider and direct `Hz` / `BPM` numeric input.
* **Hybrid Web Audio Engine:**
  * **Gated Carrier-Burst Mode (`<= 50 Hz` / `<= 3,000 BPM`):** Outputs full-scale (`gain = 1.0`), flat-topped rectangular bursts of a `432 Hz` (or `864 Hz`) square wave for the exact configured **Pulse Width (`1–100 ms`)**. Because audio jacks are AC-coupled, a high-frequency square burst passes through series output capacitors without capacitive droop.
  * **Continuous Hardware-Rate Oscillator (`> 50 Hz` up to `20 kHz`):** Automatically transitions to a continuous `50%` duty-cycle Web Audio `OscillatorNode` (`type = "square"`) for zero-jitter high-frequency driving up to the audio Nyquist limit.
* **Built-In Safety Defaults:**
  * Automatically disables beat-1 accenting upon entering `Trigger` mode so every firing pulse carries identical energy.
  * Enforces a hard **25% maximum duty-cycle clamp** in gated burst mode to protect ZVS MOSFETs from accidental continuous conduction at higher pulse rates.

---

## 2. Built-In Harmonic and Physical Constants

### Schumann Sub-Harmonics (Audio and Trigger)
* **Schumann / 8:** `58.73 BPM` (`0.98 Hz`) — `(7.83 * 60) / 8`
* **Schumann * 10:** `78.30 BPM` (`1.31 Hz`) — `7.83 * 10`
* **Schumann * 15:** `117.45 BPM` (`1.96 Hz`) — `7.83 * 15`
* **Schumann * 20:** `156.60 BPM` (`2.61 Hz`) — `7.83 * 20`

### Schumann and ZVS Trigger Frequencies (Hz)
* **Schumann 1st Mode:** `469.80 BPM` (`7.83 Hz`) — Earth-ionosphere fundamental
* **Schumann 2nd Mode:** `858.00 BPM` (`14.30 Hz`) — Second Schumann harmonic
* **Schumann 3rd Mode:** `1,248.00 BPM` (`20.80 Hz`) — Third Schumann harmonic
* **432 Hz Carrier:** `25,920.00 BPM` (`432.00 Hz`) — Scientific pitch base
* **High-Frequency Test Bands:** `60,000` to `1,200,000 BPM` (`1.00 kHz`, `10.0 kHz`, `20.0 kHz`)

### Golden Ratio (Phi = 1.618034)
* **Inverse Phi (`100 / Phi`):** `61.80 BPM` (`1.03 Hz`)
* **Phi Second (`60 * Phi`):** `97.08 BPM` (`1.62 Hz`)
* **Phi * 100 (`100 * Phi`):** `161.80 BPM` (`2.70 Hz`)

### 432 Hz and Natural Ratios
* **Solar Second:** `60.00 BPM` (`1.00 Hz`) — `1 pulse/sec`
* **432 / 4 (Default):** `108.00 BPM` (`1.80 Hz`)
* **432 / 3 (Fibonacci F12):** `144.00 BPM` (`2.40 Hz`)

---

## 3. File Structure

* **`index.html`:** `#metronome-card` markup using Timeless Explorer's `.card`, `.card-header`, `.badge.gold`, and `button.primary` conventions.
* **`css/style.css`:** Mobile-first stacked layout, custom progress-filled range sliders (`--metro-progress`, `--pw-progress`), and responsive LED pulse indicators (`.metro-dot`, `.compact`).
* **`js/audio.js`:**
  * `playMetronomeClick(time, { isAccent, mode, pulseWidthMs })` — lookahead-scheduled audio click and gated rectangular carrier burst generator.
  * `setContinuousTrigger(freqHz, active)` — continuous square-wave oscillator for `50 Hz` to `20 kHz`.
* **`js/app.js`:** `initCleverMetronome()` controller managing the `15 ms` Web Audio lookahead scheduler (`100 ms` lookahead window), floating-point BPM/Hz conversion, logarithmic slider scaling, and duty-cycle clamping.

---

## 4. Hardware Interfacing Notes (ZVS and Tesla Coil)

**Electrical Isolation Warning:** ZVS flyback drivers and Tesla coils generate high-voltage inductive transients and strong EMI. Never connect a computer or mobile phone audio jack directly to a ZVS power stage.

* **Rectification and Thresholding:** Feed the audio output through a fast signal diode (such as a `1N4148`) and small filter capacitor (or Schmitt trigger) to convert the `432 Hz` / `864 Hz` carrier burst into a clean DC gate envelope matching your chosen `Pulse Width (ms)`.
* **Galvanic Isolation:** Drive the LED side of a high-speed optocoupler (such as a `6N137` or `PC817` with an appropriate current-limiting resistor and reverse-protection diode) to isolate your device from the ZVS driver's DC bus and switching MOSFETs.
