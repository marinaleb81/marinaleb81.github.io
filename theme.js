(() => {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');
  if (!(button instanceof HTMLButtonElement)) return;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'portfolio-theme';
  let choice;
  try { choice = localStorage.getItem(key); } catch { /* use system theme */ }
  const render = () => {
    const dark = choice === 'dark' || (choice !== 'light' && system.matches);
    if (choice === 'dark' || choice === 'light') root.dataset.theme = choice;
    else delete root.dataset.theme;
    button.setAttribute('aria-pressed', String(dark));
  };
  button.hidden = false;
  render();
  system.addEventListener('change', render);
  button.addEventListener('click', () => {
    choice = button.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
    try { localStorage.setItem(key, choice); } catch { /* still change this page */ }
    render();
  });
})();
