// script.js
document.addEventListener("DOMContentLoaded", () => {
  const entryPage = document.getElementById("entry-page");
  const entryBtn = document.getElementById("entry-button");
  const mainContent = document.getElementById("main-content");
  const audio = document.getElementById("bgm");

  entryBtn.addEventListener("click", () => {
    // 1. Jalankan Musik
    audio.play().catch((error) => {
      console.log("Musik gagal putar, pastikan file lagu.mp3 ada di folder.");
    });

    // 2. Efek Transisi Keluar Halaman Entry
    entryPage.style.transform = "translateY(-100%)";

    // 3. Munculkan Halaman Utama dengan animasi
    setTimeout(() => {
      mainContent.classList.add("active");
      document.body.style.overflow = "auto"; // Izinkan scroll
    }, 300);
  });
});
