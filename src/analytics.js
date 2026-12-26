// Google Analytics is loaded in index.html, on the live site only.
// Never pass a visitor's name, phone, email or message to these events.
export function track(name, params = {}) {
  window.gtag?.('event', name, params);
}

export function trackContactClicks() {
  document.addEventListener('click', (e) => {
    const href = e.target.closest?.('a')?.getAttribute('href') || '';
    if (href.startsWith('tel:')) track('call_click');
    else if (href.startsWith('https://wa.me/')) track('whatsapp_click');
  });
}
