// Smooth scroll ke atas saat klik judul
document.querySelector("h1").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
