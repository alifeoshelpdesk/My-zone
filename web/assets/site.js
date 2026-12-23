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

  const promoEl = document.getElementById('sitePromoSlot');
  if (promoEl) {
    promoEl.innerHTML = `<div id="promoBar" class="promo-bar"><span id="promoText"></span><a id="promoCta" class="promo-cta" href="https://aurora-life-os-peach.vercel.app/">Open App</a></div>`;
  }

  const navEl = document.getElementById('siteNavSlot');
  if (navEl) {
    navEl.innerHTML = `<nav class="nav">
      <a class="brand" href="./index.html">
        <span class="brand-mark">
          <svg width="20" height="20" viewBox="0 0 128 128" fill="none">
            <path d="M0 92 C24 62,48 98,74 62 C92 38,112 50,128 30 L128 66 C112 84,92 72,74 96 C48 122,24 88,0 116 Z" fill="#5BE7A9"/>
            <path d="M64 18 L69.5 33.5 L85 39 L69.5 44.5 L64 60 L58.5 44.5 L43 39 L58.5 33.5 Z" fill="#FFD93D"/>
          </svg>
        </span>
        <span>Aurora Life OS</span>
      </a>
      <div class="nav-links">
        ${navItems.map(n => `<a href="${n.href}" class="${page === n.href.replace('./','') || (page === '' && n.href === './index.html') ? 'active' : ''}">${n.label}</a>`).join('')}
      </div>
      <div class="nav-actions">
        <button class="btn" id="themeToggleBtn" type="button" title="Toggle Light/Dark Theme">Theme</button>
        <a class="btn" href="./account.html" title="Account, Register &amp; Purchase" aria-label="Account">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </a>
        <a class="btn btn-primary" href="https://aurora-life-os-peach.vercel.app/">Open App</a>
      </div>
    </nav>`;

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const isDark = document.body.classList.toggle('theme-dark');
      document.body.classList.toggle('theme-light', !isDark);
      localStorage.setItem('aurora_web_theme', isDark ? 'dark' : 'light');
    });
  }

  const footEl = document.getElementById('siteFooterSlot');
  if (footEl) {
    footEl.innerHTML = `<footer>
      <span>© 2026 Aurora Life OS • Personal Mission Control</span>
      <div class="footer-links">
        ${navItems.map(n => `<a href="${n.href}">${n.label}</a>`).join('')}
        <a href="https://aurora-life-os-peach.vercel.app/">Open App</a>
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
        cta.textContent = cfg.announcement_cta_label || 'Open App';
        cta.href = cfg.announcement_cta_url || 'https://aurora-life-os-peach.vercel.app/';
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

  // Scroll-triggered reveal animations across all marketing pages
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
