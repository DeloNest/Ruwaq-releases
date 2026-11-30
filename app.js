// Ruwaq site: language switch, Host/Client tabs, and download links filled
// from the public releases (file names carry the version, so they are
// looked up instead of hard-coded).
(() => {
  const REPO = 'DeloNest/Ruwaq-releases';
  const html = document.documentElement;

  // ── Language ──────────────────────────────────────────────────────────
  const saved = localStorage.getItem('ruwaq_site_lang');
  const initial = saved || ((navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en');
  function setLang(lang) {
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar]').forEach((el) => {
      el.textContent = el.dataset[lang];
    });
    document.getElementById('lang').textContent = lang === 'ar' ? 'English' : 'العربية';
    document.title = lang === 'ar' ? 'رواق · Ruwaq' : 'Ruwaq · رواق';
    localStorage.setItem('ruwaq_site_lang', lang);
    renderNote();
  }
  document.getElementById('lang').addEventListener('click', () => setLang(html.lang === 'ar' ? 'en' : 'ar'));

  // ── Tabs ──────────────────────────────────────────────────────────────
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.panel').forEach((p) => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
    });
  });
  if (location.hash === '#client') document.querySelector('[data-tab="client"]').click();

  // ── Downloads ─────────────────────────────────────────────────────────
  let state = 'loading';
  function renderNote() {
    const ar = html.lang === 'ar';
    const note = document.getElementById('note');
    note.textContent = state === 'error'
      ? (ar ? 'تعذّر جلب الإصدارات الآن؛ تجدها كلها في صفحة الإصدارات.' : "Couldn't load the releases right now; find them all on the releases page.")
      : '';
  }

  function size(bytes) {
    return bytes > 1e9 ? `${(bytes / 1e9).toFixed(1)} GB` : `${Math.round(bytes / 1e6)} MB`;
  }

  async function load() {
    try {
      // The apps are only in releases where they changed: look back far
      // enough to find the newest copy of each.
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`);
      if (!res.ok) throw new Error(res.status);
      const releases = (await res.json()).filter((r) => !r.draft && !r.prerelease);
      if (!releases.length) throw new Error('none');
      document.getElementById('version').textContent = releases[0].tag_name;
      document.querySelectorAll('[data-asset]').forEach((el) => {
        const re = new RegExp(el.dataset.asset);
        const pool = el.hasAttribute('data-any-release') ? releases : releases.slice(0, 1);
        for (const r of pool) {
          const asset = r.assets.find((a) => re.test(a.name));
          if (!asset) continue;
          el.href = asset.browser_download_url;
          const small = document.createElement('small');
          small.dir = 'ltr';
          small.textContent = `${r.tag_name} · ${size(asset.size)}`;
          el.appendChild(small);
          break;
        }
        if (!el.href) el.href = `https://github.com/${REPO}/releases`;
      });
      state = 'ok';
    } catch {
      state = 'error';
      document.querySelectorAll('[data-asset]').forEach((el) => { el.href = `https://github.com/${REPO}/releases`; });
    }
    renderNote();
  }

  setLang(initial);
  load();
})();
