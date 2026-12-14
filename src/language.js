// Exact, reviewed translations shared by the original client and added content.
(() => {
  let language = 'es';
  try { language = localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'es'; } catch {}
  let dictionary = {}, reverse = {};
  const normalize = value => value.trim().replace(/\s+/g, ' ');
  const cvSpanish = '/cv/Guillem-Arcos-CV.pdf';
  const cvEnglish = '/cv/Guillem-Arcos-CV-EN.pdf';
  const cvSelector = `a[href="${cvSpanish}"], a[href="${cvEnglish}"]`;
  window.portfolioI18n = {
    get language() { return language; },
    text(value) {
      const spanish = reverse[normalize(value)] || value;
      return language === 'en' ? dictionary[normalize(spanish)] || spanish : spanish;
    },
    translate(root = document) {
      if (root.nodeType === Node.TEXT_NODE) {
        if (root.parentElement?.closest('script,style,noscript,[data-language-control]')) return;
        const value = this.text(root.nodeValue);
        if (normalize(value) !== normalize(root.nodeValue)) root.nodeValue = value;
        return;
      }
      if (!root.querySelectorAll) return;
      const cvHref = language === 'en' ? cvEnglish : cvSpanish;
      const cvLinks = root.matches?.(cvSelector) ? [root] : root.querySelectorAll(cvSelector);
      for (const link of cvLinks) {
        if (link.getAttribute('href') !== cvHref) link.setAttribute('href', cvHref);
      }
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) this.translate(node);
      for (const element of [root, ...root.querySelectorAll('[alt],[title],[aria-label],[placeholder]')]) {
        if (!element.getAttribute || element.closest?.('[data-language-control]')) continue;
        for (const attribute of ['alt', 'title', 'aria-label', 'placeholder']) {
          const value = element.getAttribute(attribute);
          if (value && this.text(value) !== value) element.setAttribute(attribute, this.text(value));
        }
      }
      for (const meta of root.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]')) {
        const value = meta.getAttribute('content');
        if (value && this.text(value) !== value) meta.setAttribute('content', this.text(value));
      }
    },
    setLanguage(value) {
      language = value === 'en' ? 'en' : 'es';
      try { localStorage.setItem('portfolio-language', language); } catch {}
      document.documentElement.lang = language;
      this.translate();
      this.mount();
      document.dispatchEvent(new Event('portfolio:languagechange'));
    },
    mount() {
      let control = document.querySelector('[data-language-control]');
      if (!control) {
        control = document.createElement('div');
        control.dataset.languageControl = '';
        control.className = 'desktop-language';
        control.setAttribute('role', 'group');
        for (const [code, label] of [['es', 'Español'], ['en', 'English']]) {
          const button = document.createElement('button');
          button.type = 'button';
          button.lang = code;
          button.textContent = code.toUpperCase();
          button.title = label;
          button.setAttribute('aria-label', label);
          button.addEventListener('click', () => this.setLanguage(code));
          control.append(button);
        }
        document.body.append(control);
      }
      control.setAttribute('aria-label', language === 'en' ? 'Language' : 'Idioma');
      for (const button of control.children) button.setAttribute('aria-pressed', String(button.lang === language));
    }
  };
  window.portfolioI18n.ready = fetch('/translations.en.json').then(response => {
    if (!response.ok) throw new Error('Could not load translations');
    return response.json();
  }).then(values => {
    for (const [es, en] of Object.entries(values)) {
      dictionary[normalize(es)] = en;
      reverse[normalize(en)] = es;
    }
    document.documentElement.lang = language;
    window.portfolioI18n.mount();
    window.portfolioI18n.translate();
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') window.portfolioI18n.translate(record.target);
        for (const node of record.addedNodes) window.portfolioI18n.translate(node);
      }
    }).observe(document.body, {subtree:true, childList:true, characterData:true});
  }).catch(error => { console.warn(error.message); window.portfolioI18n.mount(); });
})();
