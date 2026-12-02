(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: light)');
  let preferredTheme;

  try {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') preferredTheme = savedTheme;
  } catch {
    // Use the system setting when storage is unavailable.
  }

  const getSystemTheme = () => systemTheme.matches ? 'light' : 'dark';
  root.dataset.theme = preferredTheme || getSystemTheme();

  function syncGiscusTheme() {
    const theme = root.dataset.theme === 'dark' ? 'dark' : 'light_tritanopia';
    const frame = document.querySelector('iframe.giscus-frame');
    if (frame?.contentWindow) {
      frame.contentWindow.postMessage({ giscus: { setConfig: { theme } } }, 'https://giscus.app');
    } else {
      document.querySelector('#giscus script[data-theme]')?.setAttribute('data-theme', theme);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.theme-toggle-btn');
    function updateButtons() {
      const isDark = root.dataset.theme === 'dark';
      for (const button of buttons) {
        button.textContent = isDark ? '🌙' : '☀️';
        button.setAttribute('aria-pressed', String(isDark));
      }
    }

    function applyTheme(theme) {
      root.dataset.theme = theme;
      updateButtons();
      syncGiscusTheme();
    }

    for (const button of buttons) {
      button.addEventListener('click', () => {
        preferredTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(preferredTheme);
        try {
          localStorage.setItem('theme', preferredTheme);
        } catch {
          // Keep the selected theme for this page even if it cannot be saved.
        }
      });
    }

    systemTheme.addEventListener('change', () => {
      if (!preferredTheme) applyTheme(getSystemTheme());
    });

    // A theme change can happen while the comments iframe is still loading.
    document.addEventListener('load', event => {
      if (event.target.matches?.('iframe.giscus-frame')) syncGiscusTheme();
    }, true);

    updateButtons();
  });
})();
