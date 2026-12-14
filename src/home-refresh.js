// Optional, isolated Home treatment. Disable home-refresh.json and rebuild to undo.
(() => {
  const descriptions = {
    papernote: 'Un asistente conversacional para acompañar rutinas de descanso. Producto e IA al servicio de los hábitos personales.',
    foodspot: 'Agentes especializados para la administración de fincas. Contexto, documentos y consultas conectados mediante lenguaje natural.',
    zeto: 'Baloncesto profesional desde los 16 años. Una trayectoria de trabajo en equipo, disciplina y adaptación a la competición.'
  };
  const setText = (node, value) => {
    if (node && node.textContent !== value) node.textContent = value;
  };
  function enhance() {
    const active = location.pathname.replace(/\/$/, '') === '/home';
    const mode = active ? 'mediterranean' : '';
    if (document.documentElement.dataset.homeStyle !== mode) document.documentElement.dataset.homeStyle = mode;
    if (!active) return;
    const home = document.querySelector('.framer-jPBNa');
    if (!home) return;
    const banners = [...home.querySelectorAll('[data-framer-name="Horizontal Banner"]')];
    const nativeBanner = banners.find(node => !node.classList.contains('home-generated-banner'));
    if (nativeBanner) {
      for (const node of banners) if (node.classList.contains('home-generated-banner')) node.remove();
    }
    let banner = nativeBanner || banners[0];
    // Framer omits the original banner entirely on narrow screens.
    const content = home.querySelector('.framer-5zg709');
    if (!banner && content) {
      banner = document.createElement('div');
      banner.className = 'framer-17iqll3 home-generated-banner';
      banner.dataset.framerName = 'Horizontal Banner';
      for (const className of ['framer-215lx3', 'framer-1gzt8ul']) {
        const line = document.createElement('div');
        line.className = className;
        line.append(document.createElement('p'));
        banner.append(line);
      }
      content.insertBefore(banner, content.querySelector('.framer-1n8gvx8'));
    }
    if (banner) {
      const lines = banner.querySelectorAll('p');
      setText(lines[0], 'Guillem Arcos');
      setText(lines[1], 'Tecnología, producto y personas');
    }
    const intro = home.querySelector('[data-framer-name="Name + Description Section"]');
    setText(intro?.querySelector('.framer-cnzqcd p'), 'Ingeniero Multimedia y estudiante de MBA Tech. Combino tecnología y negocio con una trayectoria en el baloncesto profesional desde los 16 años.');
    if (intro && !intro.querySelector('.home-lead')) {
      const lead = document.createElement('p');
      lead.className = 'home-lead';
      lead.textContent = 'Desarrollo productos con IA para resolver necesidades reales.';
      intro.insertBefore(lead, intro.lastElementChild);
    }
    for (const card of home.querySelectorAll('[data-framer-name="Work Section"] .framer-mq3q11')) {
      const link = card.querySelector('a[href]');
      const slug = link?.getAttribute('href').split('/').pop();
      const caption = card.querySelector('[data-framer-name="Title + Button"]');
      if (!caption || !descriptions[slug] || caption.querySelector('.home-project-description')) continue;
      const description = document.createElement('p');
      description.className = 'home-project-description';
      description.textContent = descriptions[slug];
      caption.insertBefore(description, caption.lastElementChild);
    }
  }
  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; enhance(); });
  }
  document.addEventListener('framer:pageview', schedule);
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  schedule();
})();
