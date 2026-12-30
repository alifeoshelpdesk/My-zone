const SUPABASE_URL = 'https://wwvukedeearqoulcilec.supabase.co';
const SUPABASE_KEY = 'sb_publishable_0RzA3eApMTNx4OPbZBe5iw_W9Yg0Y2K';
window.auroraSb = (window.supabase && typeof window.supabase.createClient === 'function')
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

window.auroraEsc = function(s){
  const d = document.createElement('div');
  d.textContent = s == null ? '' : String(s);
  return d.innerHTML;
};

(function initLayout(){
  const saved = localStorage.getItem('aurora_web_theme');
  if (saved === 'dark') {
    document.body.classList.add('theme-dark');
    document.body.classList.remove('theme-light');
  } else {
    document.body.classList.add('theme-light');
    document.body.classList.remove('theme-dark');
  }

  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const navItems = [
    { href: './index.html', label: 'Home' },
    { href: './features.html', label: 'Features' },
    { href: './pricing.html', label: 'Pricing' },
    { href: './get-the-app.html', label: 'Get the App' },
    { href: './privacy.html', label: 'Privacy' },
    { href: './faq.html', label: 'FAQ' },
    { href: './contact.html', label: 'Contact' }
  ];

  const isActive = (href) => page === href.replace('./','') || (page === '' && href === './index.html');

  const promoEl = document.getElementById('sitePromoSlot');
  if (promoEl) {
    promoEl.innerHTML = `<div id="promoBar" class="promo-bar"><span id="promoText"></span><a id="promoCta" class="promo-cta" href="./account.html?next=get-app">Get App</a></div>`;
  }

  const navEl = document.getElementById('siteNavSlot');
  if (navEl) {
    navEl.innerHTML = `<nav class="nav">
      <div style="display:flex;align-items:center;gap:10px;">
        <button class="mobile-menu-btn" id="mobileMenuBtn" type="button" aria-label="Open menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <a class="brand" href="./index.html">
          <span class="brand-mark">
            <svg width="26" height="26" viewBox="0 0 40 40" fill="none">
              <defs>
                <linearGradient id="webAu1" x1="4" y1="30" x2="36" y2="10" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#5BE7A9"/><stop offset="52%" stop-color="#59C3FF"/><stop offset="100%" stop-color="#9F7AEA"/>
                </linearGradient>
                <linearGradient id="webAu2" x1="6" y1="34" x2="34" y2="16" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#9F7AEA"/><stop offset="55%" stop-color="#59C3FF"/><stop offset="100%" stop-color="#5BE7A9"/>
                </linearGradient>
              </defs>
              <rect width="40" height="40" rx="10" fill="#111116"/>
              <path d="M-2 29 C6 19, 13 31, 22 19 C28 11, 35 16, 42 9 L42 20 C35 26, 29 22, 22 29 C13 38, 6 27, -2 36 Z" fill="url(#webAu1)" opacity="0.92"/>
              <path d="M-2 35 C8 25, 16 35, 25 25 C31 19, 36 23, 42 18 L42 42 L-2 42 Z" fill="url(#webAu2)" opacity="0.52"/>
              <path d="M20 5.5 L21.7 10.3 L26.5 12 L21.7 13.7 L20 18.5 L18.3 13.7 L13.5 12 L18.3 10.3 Z" fill="#FFD93D"/>
              <circle cx="9.5" cy="10" r="1.4" fill="#F7F5F2" opacity="0.85"/>
              <circle cx="31.5" cy="7.5" r="1.1" fill="#5BE7A9" opacity="0.9"/>
            </svg>
          </span>
          <span>Aurora Life OS</span>
        </a>
      </div>
      <div class="nav-links">
        ${navItems.map(n => `<a href="${n.href}" class="${isActive(n.href) ? 'active' : ''}">${n.label}</a>`).join('')}
      </div>
      <div class="nav-actions">
        <button class="btn" id="themeToggleBtn" type="button" title="Toggle Light/Dark Theme">${saved === 'dark' ? 'Light' : 'Dark'}</button>
        <a class="btn" href="./account.html" title="Account, Register &amp; Purchase" aria-label="Account">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </a>
        <a class="btn btn-primary" href="./account.html?next=get-app">Get App</a>
      </div>
    </nav>
    <div class="mobile-drawer-backdrop" id="mobileDrawerBackdrop"></div>
    <aside class="mobile-drawer" id="mobileDrawer" aria-label="Mobile Navigation">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <strong class="display" style="font-size:17px;">Aurora Life OS</strong>
        <button class="btn" id="mobileDrawerClose" type="button" style="padding:5px 10px;">✕</button>
      </div>
      ${navItems.map(n => `<a href="${n.href}" class="${isActive(n.href) ? 'active' : ''}">${n.label}</a>`).join('')}
      <a href="./account.html" class="${isActive('./account.html') ? 'active' : ''}">Account &amp; Orders</a>
      <button class="btn" id="mobileThemeBtn" type="button" style="margin-top:6px;">Switch Theme (${saved === 'dark' ? 'Light' : 'Dark'})</button>
      <a class="btn btn-primary" style="margin-top:auto;" href="./account.html?next=get-app">Get App →</a>
    </aside>`;

    const toggleDrawer = (open) => {
      document.getElementById('mobileDrawer').classList.toggle('open', open);
      document.getElementById('mobileDrawerBackdrop').classList.toggle('open', open);
    };
    document.getElementById('mobileMenuBtn').addEventListener('click', () => toggleDrawer(true));
    document.getElementById('mobileDrawerClose').addEventListener('click', () => toggleDrawer(false));
    document.getElementById('mobileDrawerBackdrop').addEventListener('click', () => toggleDrawer(false));

    const applyThemeToggle = () => {
      const isDark = document.body.classList.toggle('theme-dark');
      document.body.classList.toggle('theme-light', !isDark);
      localStorage.setItem('aurora_web_theme', isDark ? 'dark' : 'light');
      document.getElementById('themeToggleBtn').textContent = isDark ? 'Light' : 'Dark';
      const mt = document.getElementById('mobileThemeBtn');
      if (mt) mt.textContent = `Switch Theme (${isDark ? 'Light' : 'Dark'})`;
    };
    document.getElementById('themeToggleBtn').addEventListener('click', applyThemeToggle);
    const mtBtn = document.getElementById('mobileThemeBtn');
    if (mtBtn) mtBtn.addEventListener('click', applyThemeToggle);
  }

  const footEl = document.getElementById('siteFooterSlot');
  if (footEl) {
    footEl.innerHTML = `<footer>
      <span>© 2026 MC Enterprise • Aurora Life OS</span>
      <div class="footer-links">
        <a href="./features.html">Features</a>
        <a href="./pricing.html">Pricing</a>
        <a href="./privacy.html">Privacy</a>
        <a href="./faq.html">FAQ</a>
        <a href="./contact.html">Contact</a>
        <a href="./account.html?next=get-app">Get App</a>
      </div>
    </footer>`;
  }

  if (window.auroraSb) {
    window.auroraSb.from('site_events').insert({
      event_type: 'pageview',
      page: location.pathname || '/',
      referrer: document.referrer || ''
    }).then(() => {});

    window.auroraSb.from('app_config').select('*').eq('id', 1).maybeSingle().then(({ data: cfg }) => {
      if (!cfg) return;
      if (cfg.seo_description) {
        const md = document.querySelector('meta[name="description"]');
        if (md) md.setAttribute('content', cfg.seo_description);
      }
      if (cfg.seo_keywords) {
        const mk = document.querySelector('meta[name="keywords"]');
        if (mk) mk.setAttribute('content', cfg.seo_keywords);
      }
      if (cfg.announcement_enabled && cfg.announcement_text && document.getElementById('promoBar')) {
        document.getElementById('promoText').textContent = cfg.announcement_text;
        const cta = document.getElementById('promoCta');
        cta.textContent = cfg.announcement_cta_label || 'Get App';
        cta.href = './account.html?next=get-app';
        document.getElementById('promoBar').classList.add('show');
      }
      if (cfg.hero_headline && document.getElementById('heroHeadline')) {
        document.getElementById('heroHeadline').textContent = cfg.hero_headline;
      }
      if (cfg.hero_subheadline && document.getElementById('heroSubheadline')) {
        document.getElementById('heroSubheadline').textContent = cfg.hero_subheadline;
      }
    }).catch(() => {});
  }

  const revEls = Array.from(document.querySelectorAll('.card, .metric, .section-block, .theme-stage, .cta-box'));
  if ('IntersectionObserver' in window && revEls.length) {
    revEls.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = ((idx % 4) * 55) + 'ms';
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revEls.forEach(el => io.observe(el));
  }
})();
