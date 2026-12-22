// Cookie consent. Google Tag Manager (Analytics, Ads) loads only after the visitor accepts.
// [data-cookies] buttons reopen the banner, so consent can be withdrawn as easily as it was given.
const KEY = 'cmdx-cookie-consent';
// Live site only: devsite.cmdx.ai, localhost and previews show the banner but stay untracked.
const LIVE = location.hostname === 'cmdx.ai';
let choice = null;
let banner;
let loaded = false;

try {
  choice = localStorage.getItem(KEY);
} catch {
  // Storage blocked: ask on every page and load nothing until the visitor accepts.
}

function loadTags() {
  if (!LIVE || loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  // Google reads consent commands only from an `arguments` object, not an array.
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted',
  });
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const gtm = document.createElement('script');
  gtm.async = true;
  gtm.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-P3NQKK35';
  document.head.append(gtm);
}

function clearGoogleCookies() {
  for (const pair of document.cookie.split('; ')) {
    const name = pair.split('=')[0];
    if (!/^_(ga|gid|gat|gcl)/.test(name)) continue;
    for (const domain of ['', `; domain=${location.hostname}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
  try {
    localStorage.removeItem('_gcl_ls');
  } catch {
    // Storage blocked: nothing was saved there.
  }
}

function decide(value) {
  choice = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Storage blocked: the choice lasts for this page only.
  }
  banner.remove();
  if (value === 'granted') {
    loadTags();
    return;
  }
  clearGoogleCookies();
  // Running tags can't be unloaded, so withdrawing consent needs a fresh page.
  if (loaded) location.reload();
}

function ask() {
  if (!banner) {
    banner = document.createElement('section');
    banner.className = 'cookie-banner';
    banner.tabIndex = -1;
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML = `
      <p>With your permission, we use Google Analytics and Google Ads cookies to measure visits and ads. Google may also receive contact details you type into our forms, in hashed form. <a href="/privacy#website">Privacy policy</a></p>
      <div class="cookie-actions">
        <button type="button" class="btn btn-md btn-light btn-ring" data-consent="denied">Reject</button>
        <button type="button" class="btn btn-md btn-light btn-ring" data-consent="granted">Accept</button>
      </div>`;
    banner.addEventListener('click', (e) => {
      const button = e.target.closest('[data-consent]');
      if (button) decide(button.dataset.consent);
    });
  }
  // First in the page, so keyboard and screen reader users reach it first.
  document.body.prepend(banner);
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-cookies]')) return;
  ask();
  banner.focus();
});

if (choice === 'granted') loadTags();
else if (choice !== 'denied') ask();
