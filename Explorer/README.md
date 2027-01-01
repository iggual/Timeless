# Timeless Explorer

A lightweight interactive web application for converting and exploring dates across historical, religious, astronomical, and cosmological timekeeping systems—including a **384-Pole Tesla Cycle** engine, Scientific Metronome and a traditional **I Ching (*Gua Qi*) Cosmological Cycle** tracker.

---

## Features

### Live Clock, Timers & Anchor Epoch
* **Live Local Time:** Real-time `HH:MM:SS` readout with automatic timezone detection.
* **Stopwatch & Countdown Timer:** Built-in precision timer featuring a synthesized **432 Hz harmonic triad chime** (`432 → 540 → 648 → 864 Hz`) via the Web Audio API upon countdown completion.
* **Anchor Epoch Comparison:** Compare any selected date and time against a customizable reference timestamp (defaulted to `1968-08-08 19:35`) to measure exact elapsed **days, hours, and minutes**, completed **260-day Tzolk'in cycles**, **384-day Tesla cycles**, and **solar years**.

### [Scientific Metronome](METRONOME.md) & Signal Trigger

* **Dual Operating Modes:** Switch between **Audio Mode** (`30.00` to `260.00 BPM`) for musical practice and **Trigger Mode** (`0.17 Hz` to `20.00 kHz` / `10` to `1,200,000 BPM`) for prototyping ZVS drivers and optical Tesla coil interrupters via an audio output jack.
* **432 Hz Harmonic Synthesis:** Produces low-pass filtered square clicks tuned to `864 Hz` on accents (orange LED) and `432 Hz` on standard beats (cyan LED), with a one-click **Accent** toggle for uniform pulse trains.
* **Harmonic & Physical Presets:** Quick-select dropdown covering Schumann resonances (`7.83 Hz`, `14.30 Hz`, `20.80 Hz`, and sub-harmonics), Golden Ratio (`Phi`) tempos, and `432 Hz` divisions alongside editable floating-point BPM/Hz input and rolling 4–8 tap tempo.
* **Standard & Exotic Time Signatures:** Supports `2/4` through `6/8` plus compound/odd meters (`7/8`, `9/8`, `11/8`, `12/8`, `13/8`) with grouped sub-beat accents.
* **ZVS Pulse Width & Safety Controls:** Gated rectangular carrier bursts (`1–100 ms` pulse width with a hard `25%` duty-cycle cap) below `50 Hz`, transitioning to a continuous hardware-rate square oscillator up to `20 kHz`.

### World & Astronomical Calendars
* **Gregorian Calendar:** Standard civil solar calendar accompanied by the continuous **Julian Day Number (JDN)** astronomical day count.
* **Julian Calendar:** Historical solar reckoning showing the exact day offset relative to the Gregorian calendar.
* **Olympiad Calendar:** Julian-aligned 4-year cycle tracking anchored to `2020 = Year 0` (`Olympiad 0.0`).
* **Astronomical Lunar Phase:** Real-time calculation of the 8 lunar phases, illumination percentage, and lunar age in days across the synodic cycle (`29.5306` days).
* **Mayan Long Count & Haab':** Mesoamerican Long Count (*B'ak'tun.K'atun.Tun.Winal.K'in*) paired with the 365-day *Haab'* civil calendar (GMT `584283` correlation).
* **Mayan Tzolk'in (260-Day Sacred):** Dedicated sacred calendar card displaying the active Tone (`1–13`), Day Sign (`1–20`) and archetype, current **13-day Trecena** wave, completed cycles since the Anchor Epoch, and the exact Gregorian date of the next Tzolk'in New Year (`1 Imix`).
* **Hebrew Calendar:** Traditional *Anno Mundi* (AM) lunisolar calendar.
* **Islamic (Hijri) Calendar:** Lunar reckoning via the Umm al-Qura tabular system.
* **Chinese Calendar:** Traditional lunisolar date aligned with the sexagenary stem-branch cycle.

---

## Tesla Cycles (384-Pole Alternator & 13-Moon System)

Inspired by Nikola Tesla's **384-pole high-frequency alternator** (`3 × 128` / `6 × 64`) and anchored to his birth in Smiljan (**July 10, 1856 Gregorian / June 28, 1856 Julian**, `JDN 2399141`), this system bridges electromagnetic, lunar, and genetic symmetries:
* **13-Moon Lunar Alignment (`384 ÷ 13 = 29.5385` days):** Each 384-day cycle is divided into 13 alternating 30-day and 29-day months (*Impulse, Oscillation, Triad, Resonance, Flux, Vortex, Aether, Octave, Culmination, Induction, Transmission, Coherence, Return*), matching the `29.5306`-day synodic lunar month within minutes.
* **64 × 6 Hexagram & DNA Codon Resonance:** Dividing 384 poles by 6 yields **64 waves** of 6 days each—mirroring both the **64 I Ching hexagrams** (6 lines each) and the **64 DNA codons** (`4³` nucleotide triplets).
* **3-6-9 Vortex Phase:** Tracks each individual pole (`1–384`) across a continuous `3-6-9` rotational triad.

---

## I Ching Cosmological Cycle (*Gua Qi*)

In classical Han-dynasty cosmology (developed by scholars such as **Meng Xi** and **Jing Fang**), the 64 hexagrams of the *Book of Changes* (*I Ching*) are mapped onto the solar year to model the waxing and waning of Yin and Yang energy across seasons, months, and days.

### 1. The Four Principal Hexagrams (*Si Zheng Gua* — Seasons)
Four cardinal hexagrams are set apart to preside over the four seasons:
* **Winter (`#29 Kan` — The Abysmal):** Winter Solstice to Spring Equinox. Deep water, endurance, and hidden potential.
* **Spring (`#51 Zhen` — The Arousing):** Spring Equinox to Summer Solstice. Thunder, awakening, and upward movement.
* **Summer (`#30 Li` — The Clinging):** Summer Solstice to Autumn Equinox. Fire, radiance, and peak clarity.
* **Autumn (`#58 Dui` — The Joyous):** Autumn Equinox to Winter Solstice. Lake, harvest, and inward gathering.

### 2. The 12 Sovereign Hexagrams (*Xiao Xi Gua* — Solar Months)
Also known as the **Waxing and Waning Hexagrams**, these 12 hexagrams trace the annual rise and fall of Yang (solid lines) and Yin (broken lines) one line per month, anchored to the Winter Solstice:

| Solar Month | Approx. Window | Hexagram | Yin/Yang Shift |
| :--- | :--- | :--- | :--- |
| **1** | Dec 21 – Jan 20 | **#24 Fu** (Return) | 1st Yang line enters at bottom (Winter Solstice) |
| **2** | Jan 20 – Feb 19 | **#19 Lin** (Approach) | 2nd Yang line rises |
| **3** | Feb 19 – Mar 21 | **#11 Tai** (Peace) | 3 Yang below, 3 Yin above (Equilibrium) |
| **4** | Mar 21 – Apr 20 | **#34 Da Zhuang** (Great Power) | 4th Yang line advances |
| **5** | Apr 20 – May 21 | **#43 Guai** (Breakthrough) | 5th Yang line clears remaining Yin |
| **6** | May 21 – Jun 21 | **#1 Qian** (The Creative) | All 6 lines Yang (Peak light) |
| **7** | Jun 21 – Jul 22 | **#44 Gou** (Coming to Meet) | 1st Yin line enters at bottom (Summer Solstice) |
| **8** | Jul 22 – Aug 23 | **#33 Dun** (Retreat) | 2nd Yin line rises |
| **9** | Aug 23 – Sep 23 | **#12 Pi** (Standstill) | 3 Yin below, 3 Yang above |
| **10** | Sep 23 – Oct 23 | **#20 Guan** (Contemplation) | 4th Yin line advances |
| **11** | Oct 23 – Nov 22 | **#23 Bo** (Splitting Apart) | 5th Yin line leaves one Yang at top |
| **12** | Nov 22 – Dec 21 | **#2 Kun** (The Receptive) | All 6 lines Yin (Deepest stillness) |

### 3. The 60 Meng Xi Cycle (*Gua Qi* — 6-Day Periods & Active Lines)
Setting aside the 4 seasonal hexagrams (`#29`, `#30`, `#51`, `#58`), the remaining **60 hexagrams** divide the 365.24-day solar year into **60 equal periods** of ~`6.087` days each (5 hexagrams per solar month):
* **Reading the Bars:** Hexagrams are always read **from bottom to top** (Line 1 at the base to Line 6 at the crown). Solid gold bars represent **Yang** (active, firm, expansive); broken bars represent **Yin** (receptive, yielding, reflective).
* **Active Moving Line (Lines 1–6):** Each hexagram governs 6 lines—roughly **1 day per line** across its 6-day period. Day 1 activates Line 1 (initial stirrings), progressing upward to Line 6 (culmination and transition) before shifting to the next hexagram in the sequence.

---

## Project Structure

* `index.html`: Main markup, header cards, and Anchor Epoch configuration.
* `css/style.css`: Dark-theme CSS variables, responsive card grid, and custom range sliders.
* `js/data.js`: Calendar constants, Tesla cycle names, and cosmological lookup tables.
* `js/calendrics.js`: Date conversion math across historical, astronomical, and I Ching systems.
* `js/audio.js`: Web Audio API 432 Hz chime synthesizer, gated burst generator, and continuous square trigger.
* `js/app.js`: UI state, clock loop, timer logic, and `initCleverMetronome()` lookahead scheduler.


## Usage

1. **Zero Dependencies:** Everything runs in pure vanilla HTML, CSS, and JavaScript—no build tools, servers, or external libraries required.
2. **Run Locally:** Download `index.html` and open it directly in any desktop or mobile browser.
3. **Navigate Time:** Use the date/time pickers or the **−1 Year / −1 Day / Today / +1 Day / +1 Year** controls to inspect any past or future date simultaneously across all systems.

---

## License

Open-source and free to use, modify, and share.
