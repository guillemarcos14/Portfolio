// Reuse the original desktop icon and Portfolio window, including their presets.
(() => {
  const menuHTML = "<div class=\"framer-1eh6hl8-container\"><div class=\"framer-bxjz7 framer-rzgVt framer-dwurze framer-v-dwurze\" data-framer-name=\"Variant 1\" style=\"opacity: 1;\"><div class=\"framer-1kyckef\" data-framer-component-type=\"RichTextContainer\" style=\"--framer-link-text-color: rgb(0, 153, 255); --framer-link-text-decoration: underline; transform: none; opacity: 1;\"><p class=\"framer-text framer-styles-preset-1x5vaqn\" data-styles-preset=\"EEAB6T6NR\">Archivo</p></div><div class=\"framer-1tjltzi\" style=\"background-color: rgb(0, 0, 0); opacity: 1;\"></div></div></div><div class=\"framer-1g8geyc-container\"><div class=\"framer-bxjz7 framer-rzgVt framer-dwurze framer-v-dwurze\" data-framer-name=\"Variant 1\" style=\"opacity: 1;\"><div class=\"framer-1kyckef\" data-framer-component-type=\"RichTextContainer\" style=\"--framer-link-text-color: rgb(0, 153, 255); --framer-link-text-decoration: underline; transform: none; opacity: 1;\"><p class=\"framer-text framer-styles-preset-1x5vaqn\" data-styles-preset=\"EEAB6T6NR\">Editar</p></div><div class=\"framer-1tjltzi\" style=\"background-color: rgb(0, 0, 0); opacity: 1;\"></div></div></div><div class=\"framer-d3q5zk-container\"><div class=\"framer-bxjz7 framer-rzgVt framer-dwurze framer-v-dwurze\" data-framer-name=\"Variant 1\" style=\"opacity: 1;\"><div class=\"framer-1kyckef\" data-framer-component-type=\"RichTextContainer\" style=\"--framer-link-text-color: rgb(0, 153, 255); --framer-link-text-decoration: underline; transform: none; opacity: 1;\"><p class=\"framer-text framer-styles-preset-1x5vaqn\" data-styles-preset=\"EEAB6T6NR\">Ver</p></div><div class=\"framer-1tjltzi\" style=\"background-color: rgb(0, 0, 0); opacity: 1;\"></div></div></div><div class=\"framer-t9emxx-container\"><div class=\"framer-bxjz7 framer-rzgVt framer-dwurze framer-v-dwurze\" data-framer-name=\"Variant 1\" style=\"opacity: 1;\"><div class=\"framer-1kyckef\" data-framer-component-type=\"RichTextContainer\" style=\"--framer-link-text-color: rgb(0, 153, 255); --framer-link-text-decoration: underline; transform: none; opacity: 1;\"><p class=\"framer-text framer-styles-preset-1x5vaqn\" data-styles-preset=\"EEAB6T6NR\">Ir</p></div><div class=\"framer-1tjltzi\" style=\"background-color: rgb(0, 0, 0); opacity: 1;\"></div></div></div><div class=\"framer-hke0lq-container\"><div class=\"framer-bxjz7 framer-rzgVt framer-dwurze framer-v-dwurze\" data-framer-name=\"Variant 1\" style=\"opacity: 1;\"><div class=\"framer-1kyckef\" data-framer-component-type=\"RichTextContainer\" style=\"--framer-link-text-color: rgb(0, 153, 255); --framer-link-text-decoration: underline; transform: none; opacity: 1;\"><p class=\"framer-text framer-styles-preset-1x5vaqn\" data-styles-preset=\"EEAB6T6NR\">Ayuda</p></div><div class=\"framer-1tjltzi\" style=\"background-color: rgb(0, 0, 0); opacity: 1;\"></div></div></div>";
  const folderImage = '/assets/framerusercontent.com/images/2Y0qnlYBc1DjTRHfNJ5iulr9Yak.svg';
  const cv = '/cv/Guillem-Arcos-CV.pdf';
  const entries = [
    ['/home', 'Mi perfil', 'My profile'],
    ['/portfolio', 'Portfolio', 'Portfolio'],
    [cv, 'CV', 'CV'],
    ['/contact', 'Contacto', 'Contact']
  ];
  const en = () => window.portfolioI18n?.language === 'en';
  const name = () => en() ? 'About me' : 'Sobre mí';
  const route = () => location.pathname.replace(/\/$/, '');
  // Cloned native icons need the same client-side route transition as React links.
  const routes = {'/about': 'aboutLocal', '/home': 'Mz0ckimwT', '/portfolio': 'PPgENBHh8', '/contact': 'cmvzqVjVr'};
  document.addEventListener('click', event => {
    const link = event.target.closest?.('[data-about-icon] a, a[data-about-link]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const path = new URL(link.href).pathname;
    if (!Object.hasOwn(routes, path) || !history.state?.routeId) return;
    event.preventDefault();
    const state = {...history.state, routeId: routes[path], hash: null, pathVariables: {}, entryId: crypto.randomUUID()};
    history.pushState(state, '', path);
    window.dispatchEvent(new PopStateEvent('popstate', {state}));
  });
  let adapting = false;
  function adapt() {
    if (adapting) return;
    adapting = true;
    try {
      document.body.classList.toggle('is-desktop', route() === '/desktop');
      document.body.classList.toggle('is-about', route() === '/about');
      document.querySelectorAll('img[src*="guillem-retro"]').forEach(img => {
        img.parentElement?.parentElement?.setAttribute('data-mobile-portrait', '');
      });
      const music = document.querySelector('a[data-framer-name="Desktop Icon"][href="./music"],a[data-framer-name="Desktop Icon"][href="/music"]');
      if (music && !document.querySelector('[data-about-icon]')) {
        const holder = music.parentElement.cloneNode(true);
        holder.className = 'about-icon-container';
        holder.dataset.aboutIcon = '';
        const link = holder.querySelector('a');
        link.href = '/about';
        const img = link.querySelector('img');
        img.src = folderImage; img.removeAttribute('srcset');
        link.querySelector('p').textContent = name();
        music.parentElement.after(holder);
      }
      const label = document.querySelector('[data-about-icon] p');
      if (label && label.textContent !== name()) label.textContent = name();
      if (route() !== '/about') return;
      for (const window of document.querySelectorAll('[data-framer-name="Window"]')) {
      const title = window.querySelector('[data-framer-name="Page Title"] .framer-text');
      if (title && title.textContent !== name()) title.textContent = name();
      const menu = window.querySelector('[data-framer-name="Window Settings"]');
      if (menu && !menu.querySelector('p')) {
        const template = document.createElement('template'); template.innerHTML = menuHTML;
        menu.prepend(template.content);
      }
      const content = window.querySelector('[data-framer-name="Content Area (Edit the content inside this container)"]');
      if (content && !content.querySelector('[data-about-links]')) {
        const nav = document.createElement('nav');
        nav.dataset.aboutLinks = '';
        for (const [href, spanish, english] of entries) {
          const original = href === cv ? null : [...document.querySelectorAll('a[href]')].find(a =>
            a.closest('[data-framer-name="Taskbar"], [data-framer-name="Task Bar"]') && new URL(a.href).pathname === href)
            || [...document.querySelectorAll('a[href]')].find(a => new URL(a.href).pathname === href && a.querySelector('img'));
          const icon = href === cv ? '/icons/cv-pixel.svg' : original?.querySelector('img')?.src;
          if (!icon || !music) continue;
          const link = music.cloneNode(true);
          link.href = href;
          if (href === cv) {
            link.target = '_blank';
            link.rel = 'noopener';
          }
          link.querySelector('img').src = icon;
          link.querySelector('img').removeAttribute('srcset');
          link.querySelector('p').textContent = en() ? english : spanish;
          link.dataset.aboutLink = href;
          nav.append(link);
        }
        if (nav.children.length === entries.length) content.replaceChildren(nav);
      }
      for (const [href, es, english] of entries) {
        const p = content?.querySelector('[data-about-link="' + href + '"] p');
        if (p && p.textContent !== (en() ? english : es)) p.textContent = en() ? english : es;
      }
      const status = window.querySelector('[data-framer-name="Status Bar"] p');
      const count = entries.length + (en() ? ' object(s)' : ' objeto(s)');
      if (status && status.textContent !== count) status.textContent = count;
      }
    } finally { adapting = false; }
  }
  document.addEventListener('framer:pageview', () => { adapt(); setTimeout(adapt, 250); });
  window.addEventListener('resize', adapt);
  document.addEventListener('portfolio:languagechange', adapt);
  new MutationObserver(adapt).observe(document.documentElement, {childList: true, subtree: true, characterData: true});
  adapt();
})();
