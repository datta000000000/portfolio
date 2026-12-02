(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const menu = $('#menu'), nav = $('nav');
  const setMenu = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
  menu?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav?.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => e.key === 'Escape' && nav && setMenu(false));

  $('#copy')?.addEventListener('click', async e => {
    const el = $('#email');
    try { await navigator.clipboard.writeText(el.textContent); e.target.textContent = 'Copied'; }
    catch { getSelection().selectAllChildren(el); e.target.textContent = 'Selected, press copy'; }
  });

  // Inside the claude.ai preview, plain downloads are blocked, so save through the viewer instead.
  if (window.claude?.use) window.claude.use('downloads').then(d => {
    if (!d) return;
    $$('a[download]').forEach(a => a.addEventListener('click', async e => {
      e.preventDefault();
      try { const blob = await (await fetch(a.getAttribute('href'))).blob();
        await d.save({ filename: a.getAttribute('href').split('/').pop(), data: blob }); } catch {}
    }));
  });
})();
