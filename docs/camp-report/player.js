const slides = [...document.querySelectorAll('.frame')];
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const fullscreen = document.querySelector('#fullscreen');
const counter = document.querySelector('#counter');
document.documentElement.classList.add('js');
let index = 0;
function readSlide() {
  const match = /^#slide-(\d+)$/.exec(location.hash);
  index = Math.max(0, Math.min(slides.length - 1, (Number(match?.[1]) || 1) - 1));
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  previous.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  counter.textContent = (index + 1) + ' / ' + slides.length;
  document.title = slides[index].getAttribute('aria-label') + ' — ' + document.body.dataset.title;
  window.scrollTo(0, 0);
}
function go(i) {
  if (i < 0 || i >= slides.length || i === index) return;
  location.hash = 'slide-' + (i + 1);
}
previous.onclick = () => go(index - 1);
next.onclick = () => go(index + 1);
window.addEventListener('hashchange', readSlide);
window.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
  const destinations = {ArrowLeft:index-1, ArrowRight:index+1, PageUp:index-1, PageDown:index+1, Home:0, End:slides.length-1};
  if (Object.hasOwn(destinations, event.key)) { event.preventDefault(); go(destinations[event.key]); }
});
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.onclick = async () => {
  try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch { fullscreen.hidden = true; }
};
document.addEventListener('fullscreenchange', () => { fullscreen.textContent = document.fullscreenElement ? 'Свернуть' : 'На весь экран'; });
readSlide();
