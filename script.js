document.documentElement.classList.add('js');

// Cadre de remplacement si une capture d'écran est absente
document.querySelectorAll('.shot').forEach(shot => {
  const img = shot.querySelector('img');
  const missing = () => shot.classList.add('no-img');
  img.addEventListener('error', missing);
  if (img.complete && img.naturalWidth === 0 && img.currentSrc) missing();
});

// Apparition douce des blocs au défilement
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
