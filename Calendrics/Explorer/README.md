
# World Calendar & I Ching Explorer

A lightweight, single-file interactive web application for converting and exploring dates across historical, religious, astronomical, and cosmological timekeeping systems—including a traditional **I Ching (*Gua Qi*) Cosmological Cycle** engine.

---

## ✨ Features

### 🌍 World & Astronomical Calendars
* **Gregorian Calendar:** Standard civil solar calendar accompanied by the continuous **Julian Day Number (JDN)** astronomical day count.
* **Julian Calendar:** Historical solar reckoning showing the exact day offset relative to the Gregorian calendar.
* **Mayan Calendar:** Full Mesoamerican Long Count (*B'ak'tun.K'atun.Tun.Winal.K'in*) alongside the 260-day *Tzolk'in* sacred round and 365-day *Haab'* civil calendar (anchored to the GMT `584283` correlation).
* **Hebrew Calendar:** Traditional *Anno Mundi* (AM) lunisolar calendar.
* **Islamic (Hijri) Calendar:** Lunar reckoning via the Umm al-Qura tabular system.
* **Chinese Calendar:** Traditional lunisolar date aligned with the sexagenary stem-branch cycle.
* **Astronomical Lunar Phase:** Real-time calculation of the 8 lunar phases, illumination percentage, and lunar age in days from the synodic cycle (`29.5306` days).
* **Olympiad Calendar:** Julian-aligned 4-year cycle tracking anchored to `2020 = Year 0` (`Olympiad 0.0`).

---

## ☯️ I Ching Cosmological Cycle (*Gua Qi*)

In classical Han-dynasty cosmology (developed by scholars such as **Meng Xi** and **Jing Fang**), the 64 hexagrams of the *Book of Changes* (*I Ching*) are mapped onto the solar year to model the waxing and waning of Yin and Yang energy across seasons, months, and days.

### 1. The Four Principal Hexagrams (*Si Zheng Gua* — Seasons)
Four cardinal hexagrams are removed from the 64-hexagram pool to preside over the four seasons and their cardinal directions:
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

## 🚀 Usage

1. **Zero Dependencies:** Everything runs in pure vanilla HTML, CSS, and JavaScript—no build tools, servers, or external libraries required.
2. **Run Locally:** Download `index.html` and open it directly in any desktop or mobile browser.
3. **Navigate Time:** Use the date picker or the **−1 Year / −1 Day / Today / +1 Day / +1 Year** controls to inspect any past or future date simultaneously across all systems.

---

## 📄 License

Open-source and free to use, modify, and share.
