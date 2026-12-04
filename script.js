document.documentElement.classList.add('js');

// Aperçus en direct : on réduit la page à la taille du cadre
const viewports = document.querySelectorAll('.viewport');
function fit() {
  viewports.forEach(vp => {
    const frame = vp.querySelector('iframe');
    frame.style.transform = `scale(${vp.clientWidth / 1280})`;
  });
}
fit();
window.addEventListener('resize', fit);

// Apparition douce des blocs au défilement
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
