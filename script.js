const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// About text fills with colour as it scrolls up
const fill = document.querySelector('.fill');
if (!still) {
  fill.innerHTML = fill.textContent.split(' ').map(w => `<span class="off">${w}</span>`).join(' ');
  const words = [...fill.children];
  const paint = () => {
    const r = fill.getBoundingClientRect(), h = innerHeight;
    const p = (h * .85 - r.top) / (r.height + h * .3);
    words.forEach((w, i) => w.classList.toggle('off', i / words.length >= p));
  };
  addEventListener('scroll', paint, { passive: true });
  addEventListener('resize', paint);
  paint();
}

// Ribbon text slides along the curve, only while on screen
const ribbon = document.querySelector('.ribbon'), text = ribbon.querySelector('textPath');
if (!still) document.fonts.ready.then(() => {
  const phrase = text.textContent.slice(0, text.textContent.length / 4);
  const loop = text.getSubStringLength(0, phrase.length);   // width of one repeat
  text.textContent = phrase.repeat(Math.ceil(1700 / loop) + 2);
  let raf = 0;
  const tick = t => { text.setAttribute('startOffset', -(t * .07 % loop)); raf = requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    if (e.isIntersecting) raf = requestAnimationFrame(tick);
  }).observe(ribbon);
});
