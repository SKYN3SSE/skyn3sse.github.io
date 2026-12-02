// Cadre de remplacement si une capture d'écran est absente
document.querySelectorAll('.shot').forEach(shot => {
  const img = shot.querySelector('img');
  const missing = () => shot.classList.add('no-img');
  img.addEventListener('error', missing);
  if (img.complete && img.naturalWidth === 0 && img.currentSrc) missing();
});
