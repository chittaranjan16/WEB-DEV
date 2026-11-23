const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover)').matches;

/* Live clock (India time) */
const clock = $('#clock');
const tick = () => clock.textContent = new Date().toLocaleTimeString('en-IN',
  { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST';
tick(); setInterval(tick, 30000);

/* Typing effect: edit the words to match your stack */
const words = ['React', 'Spring Boot', 'MySQL', 'Node.js'];
const typed = $('#typed');
let w = 0, c = 0, del = false;
(function type() {
  if (reduce) return;
  const t = words[w];
  c += del ? -1 : 1;
  typed.textContent = t.slice(0, c);
  let d = del ? 50 : 100;
  if (!del && c === t.length) { del = true; d = 1400; }
  else if (del && c === 0) { del = false; w = (w + 1) % words.length; d = 300; }
  setTimeout(type, d);
})();

/* Cursor spotlight on cards */
$$('.card').forEach(el => el.addEventListener('pointermove', e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', e.clientX - r.left + 'px');
  el.style.setProperty('--my', e.clientY - r.top + 'px');
}));


/* Expandable cards: the panel grows out of the clicked card */
let active = null;
const clip = (d, src) => {
  const r = d.getBoundingClientRect(), s = src.getBoundingClientRect();
  return `inset(${s.top - r.top}px ${r.right - s.right}px ${r.bottom - s.bottom}px ${s.left - r.left}px round 15px)`;
};


function countUp(d) {
  $$('[data-count]', d).forEach(n => {
    const to = +n.dataset.count, t0 = performance.now();
    const step = t => {
      const p = Math.min((t - t0) / 900, 1);
      n.textContent = Math.round(to * p);
      if (p < 1) requestAnimationFrame(step);
    };
    reduce ? n.textContent = to : requestAnimationFrame(step);
  });
}


function openPanel(id) {
  if (active) return;
  const d = document.getElementById(id);
  const src = $(`.expand[data-open="${id}"]`);
  d.showModal();
  active = { d, src };
  if (!reduce) d.animate(
    { clipPath: [clip(d, src), 'inset(0px 0px 0px 0px round 20px)'] },
    { duration: 550, easing: 'cubic-bezier(.2,.8,.2,1)' });
  countUp(d);
}


function closePanel() {
  if (!active) return;
  const { d, src } = active;
  const done = () => { d.getAnimations().forEach(a => a.cancel()); d.close(); active = null; };
  if (reduce) return done();
  d.animate({ clipPath: ['inset(0px 0px 0px 0px round 20px)', clip(d, src)] },
    { duration: 400, easing: 'ease-in', fill: 'forwards' }).onfinish = done;
}


$$('.panel').forEach(d => {
  $('.close', d).addEventListener('click', closePanel);
  d.addEventListener('click', e => { if (e.target === d) closePanel(); });
  d.addEventListener('cancel', e => { e.preventDefault(); closePanel(); });
});


$$('[data-open]').forEach(t => {
  t.addEventListener('click', e => { e.preventDefault(); openPanel(t.dataset.open); });
  if (t.getAttribute('role') === 'button') t.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPanel(t.dataset.open); }
  });
});


/* Flip cards: hover/focus on desktop (CSS), tap on touch screens */
$$('.flip').forEach(f => {
  f.addEventListener('click', e => {
    if (canHover || e.target.closest('a, button')) return;
    f.classList.toggle('flipped');
  });
});


/* Nav "Contact" flips the contact card */
$('#navContact').addEventListener('click', e => {
  e.preventDefault();
  const card = $('#contactCard');
  card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  card.classList.add('flipped');
  setTimeout(() => card.classList.remove('flipped'), 5000);
});


/* Copy email */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#mail').textContent); toast('Email copied'); }
  catch { toast('Copy failed, select the email manually'); }
});
