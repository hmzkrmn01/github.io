// Namaz vakitlerini hesaplayan yardımcı fonksiyonlar.
// Vakitler adhan kütüphanesi ile hesaplanır ve Türkiye saati (UTC+3) olarak verilir.
window.Prayer = (function () {
  const TR_OFFSET_MIN = 180; // Türkiye UTC+3
  const PRAYER_KEYS = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

  const METHODS = {
    turkey: { label: "Diyanet İşleri Başkanlığı (Türkiye)", make: () => adhan.CalculationMethod.Turkey() },
    mwl: { label: "Müslüman Dünya Birliği", make: () => adhan.CalculationMethod.MuslimWorldLeague() },
    egyptian: { label: "Mısır Genel Araştırma Kurumu", make: () => adhan.CalculationMethod.Egyptian() },
    karachi: { label: "Karaçi İslami İlimler Üniversitesi", make: () => adhan.CalculationMethod.Karachi() },
    ummalqura: { label: "Ümmü'l-Kurâ (Mekke)", make: () => adhan.CalculationMethod.UmmAlQura() },
    northamerica: { label: "ISNA (Kuzey Amerika)", make: () => adhan.CalculationMethod.NorthAmerica() },
    kuwait: { label: "Kuveyt", make: () => adhan.CalculationMethod.Kuwait() },
    qatar: { label: "Katar", make: () => adhan.CalculationMethod.Qatar() },
    dubai: { label: "Dubai", make: () => adhan.CalculationMethod.Dubai() },
    singapore: { label: "Singapur", make: () => adhan.CalculationMethod.Singapore() },
    moonsighting: { label: "Moonsighting Committee", make: () => adhan.CalculationMethod.MoonsightingCommittee() }
  };

  // Türkiye duvar saati bilgisi (UTC+3).
  function turkeyParts(date) {
    const t = new Date((date ? date.getTime() : Date.now()) + TR_OFFSET_MIN * 60000);
    return {
      y: t.getUTCFullYear(),
      m: t.getUTCMonth() + 1,
      d: t.getUTCDate(),
      minutes: t.getUTCHours() * 60 + t.getUTCMinutes(),
      seconds: t.getUTCSeconds(),
      weekday: t.getUTCDay()
    };
  }

  function turkeyDateKey(date) {
    const p = turkeyParts(date);
    return p.y + "-" + String(p.m).padStart(2, "0") + "-" + String(p.d).padStart(2, "0");
  }

  // Verilen Türkiye takvim günü için vakitleri dakika cinsinden döndürür (00:00'dan itibaren).
  function timesForDay(lat, lng, y, m, d, methodKey) {
    const localDate = new Date(y, m - 1, d, 12, 0, 0);
    const deviceOffset = -localDate.getTimezoneOffset(); // doğu pozitif, dakika
    const shift = TR_OFFSET_MIN - deviceOffset;
    const coords = new adhan.Coordinates(lat, lng);
    const method = (METHODS[methodKey] || METHODS.turkey).make();
    const pt = new adhan.PrayerTimes(coords, localDate, method);
    const res = {};
    ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"].forEach(function (k) {
      const t = pt[k];
      let mins = t.getHours() * 60 + t.getMinutes() + shift;
      mins = ((mins % 1440) + 1440) % 1440;
      res[k] = mins;
    });
    return res;
  }

  function formatMinutes(mins) {
    mins = ((Math.round(mins) % 1440) + 1440) % 1440;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
  }

  function formatCountdown(totalSeconds) {
    if (totalSeconds < 0) totalSeconds = 0;
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = Math.floor(totalSeconds % 60);
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  // Bugünün vakitleri, sonraki vakit ve geri sayım bilgisi.
  function getStatus(lat, lng, methodKey, now) {
    now = now || new Date();
    const today = turkeyParts(now);
    const todayTimes = timesForDay(lat, lng, today.y, today.m, today.d, methodKey);

    const tomorrowDate = new Date(Date.UTC(today.y, today.m - 1, today.d + 1));
    const tomorrowTimes = timesForDay(lat, lng, tomorrowDate.getUTCFullYear(), tomorrowDate.getUTCMonth() + 1, tomorrowDate.getUTCDate(), methodKey);

    const prevDate = new Date(Date.UTC(today.y, today.m - 1, today.d - 1));
    const prevTimes = timesForDay(lat, lng, prevDate.getUTCFullYear(), prevDate.getUTCMonth() + 1, prevDate.getUTCDate(), methodKey);

    const nowAbsMin = today.minutes + today.seconds / 60;

    // Sıradaki farz vakit (güneş doğuşu sayılmaz).
    let nextKey = null;
    let nextAbs = null;
    for (let i = 0; i < PRAYER_KEYS.length; i++) {
      const k = PRAYER_KEYS[i];
      if (todayTimes[k] > nowAbsMin) {
        nextKey = k;
        nextAbs = todayTimes[k];
        break;
      }
    }
    if (!nextKey) {
      nextKey = "fajr";
      nextAbs = tomorrowTimes.fajr + 1440;
    }

    // Önceki farz vakit.
    let prevKey = null;
    let prevAbs = null;
    for (let i = PRAYER_KEYS.length - 1; i >= 0; i--) {
      const k = PRAYER_KEYS[i];
      if (todayTimes[k] <= nowAbsMin) {
        prevKey = k;
        prevAbs = todayTimes[k];
        break;
      }
    }
    if (!prevKey) {
      prevKey = "isha";
      prevAbs = prevTimes.isha - 1440;
    }

    const remainingSeconds = Math.max(0, (nextAbs - nowAbsMin) * 60);
    const progress = Math.min(1, Math.max(0, (nowAbsMin - prevAbs) / (nextAbs - prevAbs)));

    return {
      parts: today,
      today: todayTimes,
      tomorrow: tomorrowTimes,
      nextKey: nextKey,
      nextAbs: nextAbs,
      prevKey: prevKey,
      prevAbs: prevAbs,
      remainingSeconds: remainingSeconds,
      progress: progress,
      currentKey: prevKey,
      update: function () {
        return getStatus(lat, lng, methodKey, now);
      }
    };
  }

  return {
    METHODS: METHODS,
    PRAYER_KEYS: PRAYER_KEYS,
    turkeyParts: turkeyParts,
    turkeyDateKey: turkeyDateKey,
    timesForDay: timesForDay,
    formatMinutes: formatMinutes,
    formatCountdown: formatCountdown,
    getStatus: getStatus
  };
})();
