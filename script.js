const tanggal = new Date();

const namaBulan = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember"
];

const bulanIni =
  namaBulan[tanggal.getMonth()];

const tahunIni =
  tanggal.getFullYear();

const labelBulan =
  document.querySelector(".month-pill");

if (labelBulan) {
  labelBulan.textContent =
    bulanIni.toUpperCase() + " " + tahunIni;
}

// Animasi sederhana saat halaman dibuka
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(
    ".hero, .stat, .panel"
  );

  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(15px)";

    setTimeout(() => {
      card.style.transition =
        "all 0.5s ease";

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 100);
  });
});
