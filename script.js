// script.js

// Jadwal salat contoh untuk Bogor (edit sesuai kebutuhan)
const prayerTimes = {
  fajr: "04:45",
  dhuhr: "12:00",
  asr: "15:15",
  maghrib: "18:00",
  isha: "19:15"
};

// Fungsi update jam digital dan tanggal
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");
  document.getElementById("clock").textContent = `${h}:${m}:${s}`;

  const dateOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  document.getElementById("date").textContent = now.toLocaleDateString("id-ID", dateOptions);

  updateNextPrayer(now);
}

// Tampilkan jadwal salat
function displayPrayerTimes() {
  document.getElementById("fajr").textContent = prayerTimes.fajr;
  document.getElementById("dhuhr").textContent = prayerTimes.dhuhr;
  document.getElementById("asr").textContent = prayerTimes.asr;
  document.getElementById("maghrib").textContent = prayerTimes.maghrib;
  document.getElementById("isha").textContent = prayerTimes.isha;
}

// Hitung adzan berikutnya
function updateNextPrayer(now) {
  const times = Object.entries(prayerTimes).map(([name, time]) => {
    const [hour, minute] = time.split(":").map(Number);
    const t = new Date(now);
    t.setHours(hour, minute, 0, 0);
    return { name, time: t };
  });

  // cari adzan berikutnya
  let next = times.find(p => p.time > now);
  if (!next) {
    // kalau sudah lewat Isya, next = Fajr besok
    const [hour, minute] = prayerTimes.fajr.split(":").map(Number);
    const t = new Date(now);
    t.setDate(t.getDate() + 1);
    t.setHours(hour, minute, 0, 0);
    next = { name: "fajr", time: t };
  }

  const diffMs = next.time - now;
  const diffSec = Math.floor(diffMs / 1000);
  const h = String(Math.floor(diffSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
  const s = String(diffSec % 60).padStart(2, "0");

  document.getElementById("nextPrayerName").textContent = next.name.toUpperCase();
  document.getElementById("nextPrayerTime").textContent =
    `${String(next.time.getHours()).padStart(2, "0")}:${String(next.time.getMinutes()).padStart(2, "0")}`;
  document.getElementById("countdown").textContent = `${h}:${m}:${s}`;

  // Jika tepat waktu adzan
  if (diffSec === 0) {
    document.getElementById("adzanAudio").play();
  }
}

// Inisialisasi
displayPrayerTimes();
setInterval(updateClock, 1000);
updateClock();