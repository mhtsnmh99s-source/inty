/* Przesunięcie palcem w prawo cofa o jedno okno. Zaczyna się w lewej części ekranu i działa jak przycisk „Zamknij” / „Anuluj”. */
const SWIPE_ZONE = .4, SWIPE_DONE = .33;
let drag = null, sliding = false;
const scrolledX = (el, stop) => { for (; el && el !== stop; el = el.parentElement) if (el.scrollLeft > 0 && el.scrollWidth > el.clientWidth) return true; return false; };
// Wpisany tekst, który zniknąłby po zamknięciu. Wpis i przypisywanie obrazków pytają same w acts.close.
const hasText = s => !s.form && [...s.el.querySelectorAll("textarea:not([readonly]),input:not([type=file]):not([type=search])")].some(x => x.value !== x.defaultValue);
const asks = s => s.guard?.() || s.bulk || (s.form && JSON.stringify(draft) !== original) || hasText(s);
const settleBack = el => { el.style.transition = "transform .18s ease-out"; el.style.transform = ""; setTimeout(() => { el.style.transition = ""; }, 200); };
document.addEventListener("touchstart", e => {
  drag = null; const s = sheets.at(-1), t = e.touches[0];
  if (!s || sliding || e.touches.length > 1 || !$("#ask").hidden || !$("#lock").hidden || t.clientX > innerWidth * SWIPE_ZONE || !s.el.contains(e.target) || !s.el.querySelector("header [data-act=close]")) return;
  if (e.target.closest("input[type=range],[data-noswipe]") || (e.target === document.activeElement && e.target.matches("input,textarea") && t.clientX > 30) || scrolledX(e.target, s.el)) return;
  drag = { s, x: t.clientX, y: t.clientY, at: e.timeStamp, dx: 0, on: false };
}, { passive: true });
document.addEventListener("touchmove", e => {
  if (!drag) return; if (e.touches.length > 1 || sheets.at(-1) !== drag.s) { if (drag.on) settleBack(drag.s.el); drag = null; return; }
  const t = e.touches[0], dx = t.clientX - drag.x, dy = Math.abs(t.clientY - drag.y);
  if (!drag.on) { if (Math.max(Math.abs(dx), dy) < 10) return; if (dx < dy * 1.5) { drag = null; return; } drag.on = true; }
  if (e.cancelable) e.preventDefault(); drag.dx = Math.max(0, dx); drag.s.el.style.transform = `translateX(${drag.dx}px)`; drag.s.el.classList.add("moving");
}, { passive: false });
const endSwipe = async (e, cancel) => {
  const d = drag; drag = null; if (!d?.on) return; const { s, dx } = d, el = s.el; el.classList.remove("moving");
  if (cancel || !(dx > innerWidth * SWIPE_DONE || (dx > 60 && dx / Math.max(1, e.timeStamp - d.at) > .4))) return settleBack(el);
  if (asks(s)) { settleBack(el); if (hasText(s) && !await ask("Odrzucić niezapisane zmiany?", "Odrzuć")) return; return acts.close(); }
  sliding = true; el.style.transition = "transform .18s ease-out"; el.style.transform = "translateX(100%)";
  setTimeout(() => { sliding = false; if (sheets.at(-1) === s) acts.close(); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 180);
};
document.addEventListener("touchend", e => endSwipe(e, false)); document.addEventListener("touchcancel", e => endSwipe(e, true));
