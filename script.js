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

// Removidos: máscaras e validação do formulário, e botão WhatsApp antigo