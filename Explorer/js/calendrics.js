function teslaBirthEpoch(jd) {
  const diff = jd - 2399141; // July 10, 1856 Greg. / June 28, 1856 Jul.
  const cyc = Math.floor(diff / 384);
  const pos = (((diff % 384) + 384) % 384) + 1;
  return { cyc, pos, wave: Math.floor((pos - 1) / 6) + 1 };
}
function computeTesla(jd) {
  const diff = jd - 2399141;
  const cyc = Math.floor(diff / 384);
  let rem = ((diff % 384) + 384) % 384;
  const p = rem + 1;
  let m = 0;
  while (rem >= TESLA_DAYS[m]) {
    rem -= TESLA_DAYS[m];
    m++;
  }
  const wave = Math.floor((p - 1) / 6) + 1;
  const line = ((p - 1) % 6) + 1;
  const vortex = (p % 3 === 1) ? 3 : (p % 3 === 2 ? 6 : 9);
  return {
    main: `Cycle ${cyc} • M${m + 1} ${TESLA_NAMES[m]} • D${rem + 1}`,
    sub: `Pole ${p}/384 • Wave ${wave}/64 (Line ${line}) • Vortex ${vortex} • Epoch: Jul 10, 1856 (Jun 28 Jul.)`
  };
}
function calcOlympiad(jdn) {
  const c = jdn + 32082;
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const julianYear = d - 4800 + Math.floor(m / 10);
  const totalYears = julianYear - 2020;
  const olympiad = Math.floor(totalYears / 4);
  const cycleYear = ((totalYears % 4) + 4) % 4;
  return {
    main: `Year ${totalYears} (Olympiad ${olympiad}. ${cycleYear})`,
    sub: `Julian-aligned • Cycle Year ${cycleYear} of 0–3`
  };
}
function calcMoon(jdn) {
  const age = (((jdn - 2451550.1) % 29.530588853) + 29.530588853) % 29.530588853;
  const illum = Math.round((1 - Math.cos((age / 29.530588853) * 2 * Math.PI)) * 50);
  const names = ["New Moon","Waxing Crescent","First Quarter","Waxing Gibbous","Full Moon","Waning Gibbous","Last Quarter","Waning Crescent"];
  return { label: names[Math.floor(((age + 1.845) / 29.530588853) * 8) % 8], info: `Illumination: ${illum}% • Age: ${age.toFixed(1)}d` };
}
let currentDate = new Date();
function getJulianDayNumber(date) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  const a = Math.floor((14 - m) / 12);
  const y2 = y + 4800 - a;
  const m2 = m + 12 * a - 3;
  return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
}
function getJulianCalendar(jdn) {
  const c = jdn + 32082;
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = d - 4800 + Math.floor(m / 10);
  const months = "January,February,March,April,May,June,July,August,September,October,November,December".split(",");
  return `${months[month - 1]} ${day}, ${year}`;
}
function getMayanCalendar(jdn) {
  const days = jdn - 584283;
  const baktun = Math.floor(days / 144000);
  let rem = ((days % 144000) + 144000) % 144000;
  const katun = Math.floor(rem / 7200);
  rem %= 7200;
  const tun = Math.floor(rem / 360);
  rem %= 360;
  const uinal = Math.floor(rem / 20);
  const kin = rem % 20;
  const tNum = (((days + 3) % 13) + 13) % 13 + 1;
  const tName = TZOLKIN_NAMES[(((days + 19) % 20) + 20) % 20];
  const hDayYear = (((days + 348) % 365) + 365) % 365;
  const hMonth = HAAB_MONTHS[Math.floor(hDayYear / 20)];
  const hDay = hDayYear % 20;
  return {
    longCount: `${baktun}.${katun}.${tun}.${uinal}.${kin}`,
    round: `Tzolk'in: ${tNum} ${tName} • Haab': ${hDay} ${hMonth}`
  };
}
function getTzolkinDetail(jdn) {
  const days = jdn - 584283;
  const tone = (((days + 3) % 13) + 13) % 13 + 1;
  const signIdx = (((days + 19) % 20) + 20) % 20;
  // Trecena starts on Tone 1 of the current 13-day wave
  const trecenaSignIdx = (((signIdx - (tone - 1)) % 20) + 20) % 20;
  return {
    main: `${tone} ${TZOLKIN_NAMES[signIdx]}`,
    sub: `${TZOLKIN_MEANINGS[signIdx]} • Trecena of 1 ${TZOLKIN_NAMES[trecenaSignIdx]}`
  };
}
function getHexLines(num) {
  const val = KING_WEN_TO_BIN[num - 1];
  return [0, 1, 2, 3, 4, 5].map(bit => (val >> bit) & 1);
}