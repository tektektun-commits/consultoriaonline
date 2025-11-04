// Utilidades simples
const qs = (sel, el = document) => el.querySelector(sel);
const qsa = (sel, el = document) => [...el.querySelectorAll(sel)];

// Atualiza ano no footer
qs('#year').textContent = new Date().getFullYear();

// Smooth scroll para âncoras internas
qsa('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = qs(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Modal de aviso que fecha em 15s
(() => {
  const overlay = qs('#disclaimer-modal');
  if (!overlay) return;
  const closeBtn = qs('.modal-close', overlay);
  const okBtn = qs('#modal-ok', overlay);
  const countdownEl = qs('#modal-countdown', overlay);

  let remaining = 15;
  let intervalId = null;

  const updateCountdown = () => {
    if (countdownEl) countdownEl.textContent = String(remaining);
  };

  const closeDisclaimer = () => {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    if (intervalId) { clearInterval(intervalId); intervalId = null; }
  };

  const openDisclaimer = () => {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    remaining = 15;
    updateCountdown();
    intervalId = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        closeDisclaimer();
      } else {
        updateCountdown();
      }
    }, 1000);
    (okBtn || closeBtn)?.focus?.();
  };

  window.addEventListener('load', openDisclaimer);
  if (closeBtn) closeBtn.addEventListener('click', closeDisclaimer);
  if (okBtn) okBtn.addEventListener('click', closeDisclaimer);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeDisclaimer(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDisclaimer(); });
})();

// Removidos: máscaras e validação do formulário, e botão WhatsApp antigo