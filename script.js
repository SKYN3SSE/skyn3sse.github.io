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

// Formulaire de contact (envoi par Web3Forms)
const form = document.getElementById('contact-form');
const msg = document.getElementById('form-msg');
form.addEventListener('submit', async e => {
  e.preventDefault();
  let ok = true;
  [...form.elements].forEach(el => {
    if (el.name && el.type !== 'hidden' && el.type !== 'checkbox') {
      const bad = !el.checkValidity();
      el.classList.toggle('error', bad);
      if (bad) ok = false;
    }
  });
  msg.classList.toggle('error', !ok);
  if (!ok) { msg.textContent = 'Merci de compléter les champs en rouge.'; return; }
  if (form.elements.access_key.value === 'VOTRE_CLE_ICI') {
    msg.classList.add('error');
    msg.textContent = 'Le formulaire n’est pas encore activé. Écrivez-moi directement à roanknz01@gmail.com.';
    return;
  }
  const btn = form.querySelector('button');
  btn.disabled = true;
  msg.classList.remove('error');
  msg.textContent = 'Envoi en cours…';
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json();
    if (!data.success) throw new Error();
    msg.textContent = 'Merci, votre message est bien envoyé. Je vous réponds sous 48 heures.';
    form.reset();
  } catch (err) {
    msg.classList.add('error');
    msg.textContent = 'L’envoi a échoué. Écrivez-moi directement à roanknz01@gmail.com.';
  }
  btn.disabled = false;
});
