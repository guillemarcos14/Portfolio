// Add the detailed case study without replacing React-owned page nodes.
(() => {
  let template;
  let pending = false;
  async function mount() {
    const active = location.pathname.replace(/\/$/, '') === '/portfolio/foodspot';
    if (!active) {
      document.querySelector('#civitas-case')?.remove();
      for (const node of document.querySelectorAll('[data-civitas-case]')) node.removeAttribute('data-civitas-case');
      return;
    }
    const content = document.querySelector('main.framer-q9v8yt');
    if (!content || content.querySelector('#civitas-case') || pending) return;
    pending = true;
    try {
      template ||= fetch('/civitas-case.html').then(response => {
        if (!response.ok) throw new Error('Civitas case could not load');
        return response.text();
      });
      const html = await template;
      if (location.pathname.replace(/\/$/, '') !== '/portfolio/foodspot' || !content.isConnected) return;
      const fragment = document.createElement('template');
      fragment.innerHTML = html;
      content.append(fragment.content.cloneNode(true));
      content.setAttribute('data-civitas-case', 'true');
    } catch (error) {
      template = null;
      console.warn(error.message);
    } finally {
      pending = false;
    }
  }
  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; mount(); });
  }
  document.addEventListener('framer:pageview', schedule);
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  schedule();
})();
