{
  const nav = document.querySelector('.nav');
  const menuBtn = document.querySelector('.menu-btn');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
      menuBtn.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }
  // Dropdowns: tap to open on mobile / touch
  document.querySelectorAll('.nav .has-drop > button').forEach(btn => {
    btn.addEventListener('click', () => {
      const li = btn.parentElement;
      const wasOpen = li.classList.contains('open');
      document.querySelectorAll('.nav .has-drop.open').forEach(x => x.classList.remove('open'));
      if (!wasOpen) li.classList.add('open');
      btn.setAttribute('aria-expanded', !wasOpen);
    });
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.has-drop')) document.querySelectorAll('.nav .has-drop.open').forEach(x => x.classList.remove('open'));
  });

  // Scroll reveal
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));

  // Back to top
  const top = document.querySelector('.to-top');
  if (top) {
    window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 600), { passive: true });
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
