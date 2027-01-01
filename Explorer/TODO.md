
# Timeless Explorer — Feature & UX Roadmap

## 1. Live Clock Card: Freeze & Capture
- [ ] **Freeze / Resume Toggle:** Add a `Freeze` button in the Local Time card header (next to the `Live` badge) to pause `tickClock()` on the exact captured timestamp.
- [ ] **Send to Explorer Action:** When frozen, reveal an `Inspect ↓` button that pushes the frozen date and time directly into the main Explorer inputs and triggers `updateUI()`.
- [ ] **Visual State:** Update the `Live` badge to `Frozen` (styled in `--gold`) when paused.

## 2. JDN Master Engine & Multi-Scale Harmonic Stepper
- [ ] **Fractional JDN Master State:** Store the active timestamp as fractional Julian Day Number internally so BCE dates and 5–6 digit deep-time cosmic years render cleanly without HTML `<input type="date">` browser limits.
- [ ] **Unified Time-Shift Engine:** Upgrade `shiftDays()` to handle exact minute, day, and year offsets cleanly across midnight, leap years, and centuries.
- [ ] **Multi-Scale Harmonic Stepper (`−` / `+`):**
  - **Solar Micro-Cycles:** `3 min`, `5 min` (Solar photospheric acoustic oscillation)
  - **Bio-Sacred & Binary Harmonics:** `8 d` (8 Trigrams / Moon phases), `16 d`, `20 d` (20 Standard Amino Acids / 20 Tzolk'in Day Signs), `32 d`, `64 d` (64 I Ching Hexagrams / 64 DNA Codons / 64 Tesla Waves), `128 d`, `260 d` (Mayan Tzolk'in), `384 d` (Tesla 384-Pole Cycle)
  - **Lunar & Macro-Historical Cycles:** `29.53 d` (Synodic Moon), `4 yrs` (Greek Olympiad), `11 yrs` (Schwabe Solar Sunspot Cycle), `19 yrs` (Metonic Cycle), `60 yrs` (Chinese Sexagenary Cycle), `137 yrs` (Alpha Constant Resonance), `138 yrs` (Phoenix Chronology Cycle), `2,178 yrs` (`2178 × 4 = 8712` Palindromic Reversal Constant)
  - **Planetary Orbital Periods:** `Mercury (87.97 d)`, `Venus (224.70 d)`, `Mars (686.98 d)`, `Jupiter (11.86 yrs)`, `Saturn (29.46 yrs)`, `Uranus (84.01 yrs)`, `Neptune (164.79 yrs)`
  - **Cosmic & Milanković Orbital Cycles:** `1,461 yrs` (Egyptian Sothic Cycle), `2,160 yrs` (Precessional Great Month), `5,125 yrs` (Mayan 13-Baktun Great Cycle), `25,772 yrs` (Milanković Axial Precession / Platonic Great Year), `41,000 yrs` (Milanković Obliquity / Axial Tilt Cycle), `100,000 yrs` (Milanković Orbital Eccentricity Cycle)
  - **Custom Step Option:** Numeric input when "Custom..." is selected.

## 3. Milanković Revised Julian & 64-Codon Resonance Layer
- [ ] **Revised Julian (Milanković 1923) Sub-Readout:** Display the Milanković 900-year leap-rule date alongside the Old Julian card (noting divergence after 2800 CE and ~2 sec/yr solar precision).
- [ ] **64-Codon ↔ Hexagram Mapping:** Pair each of the 64 I Ching Hexagrams / Tesla Waves with its binary-mapped RNA/DNA Codon triplet (`4³ = 64`) and encoded Amino Acid (including Start/Stop codons).

## 4. Symmetry, Palindrome Scanners & Bookmarks
- [ ] **Palindrome & 2178 Scanners:**
  - `Prev / Next Palindrome`: Scan backward/forward for the nearest `YYYY-MM-DD` or `MMDDYYYY` numerical date palindrome.
  - `±2178 Day Reversal Jump`: Step by `2,178` days (`2178 × 4 = 8712`) and highlight when elapsed day counts or year digits exhibit `2178` / reverse-multiple symmetry.
- [ ] **Anchor Reflection:** `Mirror Anchor` button to jump to the symmetrical reflection across the Anchor Epoch (`Anchor - Elapsed` ↔ `Anchor + Elapsed`).
- [ ] **Curated & Custom Bookmarks:** Preset dropdown (*Tesla's Birth*, *Mayan 13.0.0.0.0*, *J2000 Epoch*, *Solstices/Equinoxes*) plus `+ Save Bookmark` persisted in `localStorage`.

## 5. Clever Web Audio Metronome (Sub-Hz to BPM + Wavelengths)
- [ ] **3rd Timer Tab:** Add `Metronome` alongside `Stopwatch` and `Countdown` in the top-right utility card.
- [ ] **Precision Audio Scheduler:** Implement a Web Audio API lookahead scheduler (`AudioContext.currentTime`) for drift-free pulse timing down to `0.5 Hz` (`30 BPM`).
- [ ] **Tap Tempo, ELF Presets & Live Wavelengths:**
  - `Tap` button averaging the last 4–8 taps into BPM/Hz, plus fine-step controls (`-1`, `+1`, `/2`, `×2`).
  - **ELF & Harmonic Presets:** `0.5 Hz` (30 BPM), `1.0 Hz` (60 BPM), `1.618 Hz` (Golden Ratio $\phi$ / `97.08 BPM`), `4.0 Hz`, and `7.83 Hz` (Fundamental Schumann Resonance).
  - **Live Wavelength Readout:** Display both Electromagnetic ($\lambda = c / f$ in km / Earth circumferences) and Acoustic ($\lambda = 343\text{ m/s} / f$ in meters) wavelengths in real time.
- [ ] **Harmonic Accent Modes:** `Standard` beat grouping (root accent on Beat 1) and `3-6-9 Vortex` accent mode using clean `432 Hz`-based harmonic intervals.

## 6. Planetary Orbital Anchor Age Readout
- [ ] **Planetary Revolutions Since Anchor:** Display exact orbital revolutions elapsed since the Anchor Epoch across **Mercury**, **Venus**, **Mars**, **Jupiter**, **Saturn** (highlighting Saturn Returns at `1.0`, `2.0`, `3.0` cycles), **Uranus**, and **Neptune** inside the Elapsed card.

## 7. Lo Shu 3×3 Magic Square, Tesla 3-6-9 & Golden Ratio (8-1-6)
- [ ] **Interactive 3×3 Lo Shu Grid Card:** Render the classical 3×3 Lo Shu magic square (`4-9-2 / 3-5-7 / 8-1-6`, magic constant `15`, total `45`) inside the I Ching Cosmological section.
- [ ] **Vortex 3-6-9 & Phi 8-1-6 Geometry:**
  - Highlight the **`3-6-9`** Vortex apex triangle (`3` East, `6` NW, `9` South, sum `18 → 9`) contrasted against the `1-2-4-8-7-5` doubling circuit.
  - Highlight the bottom **`8-1-6`** row encoding Fibonacci numbers (`1, 8`) and the Golden Ratio digits ($\phi = 1.618...$ / $1/\phi = 0.618...$).
- [ ] **Dynamic Flying Star & Vortex Resonance:** Compute the active **Year Star** and **Day Star** (`1`–`9`) along the traditional Lo Shu flight path, flagging a **`3-6-9 Vortex Sync`** whenever the Lo Shu Day Star aligns with the active Tesla 384-Pole Vortex (`3`, `6`, or `9`).

## 8. Background Execution, App Mode & Documentation
- [ ] **Inline Web Worker Timer Thread:** Spawn an in-memory `Blob` Web Worker for the `25ms` lookahead scheduler so the Metronome and Countdown never throttle when the browser tab is hidden.
- [ ] **Screen Wake Lock & Installable PWA:** Add an optional `Wake Lock` toggle (`navigator.wakeLock`) and inline Web App Manifest for standalone app installation without external build tools.
- [ ] **Shareable URL State & Keyboard Scrubbing:** Sync active timestamp/anchor to URL query params and support `ArrowLeft` / `ArrowRight` scrubbing.
- [ ] **Documentation (`README.md`):** Document all calendar engines, Milanković orbital/calendar math, 64-codon/hexagram symmetry, 2178 reversal math, Lo Shu 3-6-9 / $\phi$ geometry, and ELF wavelength physics.
