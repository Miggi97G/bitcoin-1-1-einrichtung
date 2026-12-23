'use strict';

(() => {
  const OFFER = {
    duration: '60 Minuten',
    price: '79 CHF',
  };

  const form = document.getElementById('book-form');
  const msgEl = document.getElementById('msg');
  const copyBtn = document.getElementById('copy-btn');
  const copiedEl = document.getElementById('copied');
  const stickyCta = document.getElementById('sticky-cta');
  const bookSection = document.getElementById('buchen');

  const buildMessage = () => {
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const lines = [
      'Hoi Miggi! 👋',
      '',
      `Ich interessiere mich für deine 1:1 Bitcoin-Einrichtung (${OFFER.duration}, ${OFFER.price}).`,
      `Mein Stand: ${data.get('stand')}.`,
      `Mein Ziel: ${data.get('ziel')}.`,
      `Zeitlich passt mir: ${data.get('zeit')}.`,
      '',
      'Welche Termine hast du frei?',
    ];
    if (name) lines.push('', 'Liebe Grüsse', name);
    msgEl.textContent = lines.join('\n');
  };

  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', buildMessage);
  buildMessage();

  const legacyCopy = (text) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  };

  const selectElementText = (el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  };

  let resetTimer;
  const showFeedback = (ok) => {
    clearTimeout(resetTimer);
    copiedEl.classList.toggle('is-error', !ok);
    copiedEl.textContent = ok
      ? '✓ Kopiert – jetzt einfach einfügen & senden'
      : 'Kopieren fehlgeschlagen – Text ist markiert, bitte manuell kopieren';
    copiedEl.classList.add('show');
    copyBtn.textContent = ok ? '✓ Kopiert' : 'Nochmal versuchen';
    resetTimer = setTimeout(() => {
      copiedEl.classList.remove('show', 'is-error');
      copyBtn.textContent = 'Nachricht kopieren';
    }, ok ? 3500 : 5000);
  };

  copyBtn.addEventListener('click', async () => {
    const text = msgEl.textContent;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = legacyCopy(text);
      }
    } catch {
      ok = legacyCopy(text);
    }
    if (!ok) selectElementText(msgEl);
    showFeedback(ok);
  });

  if ('IntersectionObserver' in window && stickyCta && bookSection) {
    const io = new IntersectionObserver(
      ([entry]) => stickyCta.classList.toggle('is-hidden', entry.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(bookSection);
  }
})();
