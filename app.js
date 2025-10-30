document.addEventListener('DOMContentLoaded', () => {
  // --- Tabs ---
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const panels = Array.from(document.querySelectorAll('.panel'));

  function setActiveTab(targetId) {
    // tabs
    tabs.forEach(t => {
      const active = t.dataset.tab === targetId;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    // panels
    panels.forEach(p => {
      const active = p.id === targetId;
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-hidden', active ? 'false' : 'true');
      if (active) {
        p.setAttribute('tabindex', '-1');
        setTimeout(() => p.focus(), 0);
      }
    });
    // sincroniza el hash (opcional)
    if (history.replaceState) {
      history.replaceState(null, '', `#${targetId}`);
    }
  }

  // click en tabs
  tabs.forEach(tab => {
    tab.addEventListener('click', () => setActiveTab(tab.dataset.tab));
    tab.addEventListener('keydown', (e) => {
      // navegación por teclado (← →)
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const idx = tabs.indexOf(tab);
        const next = tabs[(idx + dir + tabs.length) % tabs.length];
        next.focus();
        setActiveTab(next.dataset.tab);
      }
    });
  });

  // Tab inicial desde el hash o "about"
  const initial = (location.hash || '#about').replace('#','');
  const exists = panels.some(p => p.id === initial);
  setActiveTab(exists ? initial : 'about');

  // --- Audio (play/pause manual por el usuario) ---
  const audio = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');

  function updateMusicBtn() {
    const playing = !audio.paused;
    musicBtn.textContent = playing ? '⏸' : '♪';
    musicBtn.setAttribute('aria-label', playing ? 'Pausar música' : 'Reproducir música');
    musicBtn.title = playing ? 'Pausar música' : 'Reproducir música';
  }

  musicBtn.addEventListener('click', async () => {
    try {
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
      updateMusicBtn();
    } catch (err) {
      console.warn('No se pudo reproducir el audio hasta que el usuario interactúe:', err);
    }
  });

  // Estado inicial del botón
  updateMusicBtn();
});
