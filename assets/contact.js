// "Get started" contact dialog, opened by any [data-contact] link (its mailto href is the no-JS fallback).
// Send posts to the Worker's /contact route (worker/), which emails the team and confirms to the sender.
// Also the "Get early access" subscribe dialog, opened by held buttons ([data-notify]; href #subscribe-email is
// the no-JS fallback). Its form is [data-subscribe], so subscribe.js handles the submit.
import { ENDPOINT } from './subscribe.js';

const TO = 'hello@cmdx.ai';
let dlg, note;

function dialog(labelledby, html) {
  const d = document.createElement('dialog');
  d.className = 'contact';
  d.setAttribute('aria-labelledby', labelledby);
  d.innerHTML = html;
  document.body.append(d);
  // Clicks on the dialog box itself (not its content) are backdrop clicks. A click whose press
  // started inside the content (e.g. a text selection dragged outside) also targets the dialog,
  // so the press must start on the backdrop too.
  let pressedBackdrop = false;
  d.addEventListener('pointerdown', (e) => { pressedBackdrop = e.target === d; });
  d.addEventListener('click', (e) => {
    if ((e.target === d && pressedBackdrop) || e.target.closest('[data-close]')) d.close();
  });
  return d;
}

const close = '<button type="button" class="contact-x" data-close aria-label="Close">×</button>';

function buildNote() {
  note = dialog('notify-title', `
    <div class="contact-body">
      <div class="contact-head">
        <div class="stack" style="gap:8px">
          <div class="eyebrow">Opens January&nbsp;1,&nbsp;2027</div>
          <h2 id="notify-title">Get early access</h2>
        </div>
        ${close}
      </div>
      <p style="margin:0;font-size:17px;line-height:1.5">Subscribe to get the code before the January&nbsp;1,&nbsp;2027 release. The first 50 organizations also get a free setup call in January.</p>
      <form class="subscribe" data-subscribe style="margin:0">
        <div class="subscribe-row"><input name="email" type="email" required autocomplete="email" placeholder="you@company.com" aria-label="Email" autofocus><button type="submit" class="btn btn-lime btn-md">Subscribe</button></div>
        <input name="hp" class="subscribe-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="subscribe-status" role="status"></p>
      </form>
      <p style="margin:0;font-size:15px;color:#7a7a7a">Want to see it now? <a href="https://demo.cmdx.ai" target="_blank" rel="noopener">Try the live demo</a> or <a href="mailto:${TO}?subject=Getting%20started%20with%20CMDX" data-contact>talk to us</a>.</p>
    </div>`);
}

function build() {
  dlg = dialog('contact-title', `
    <div class="contact-body">
      <div class="contact-head">
        <div class="stack" style="gap:8px">
          <div class="eyebrow">Get started</div>
          <h2 id="contact-title">Tell us about your organization</h2>
        </div>
        ${close}
      </div>
      <form>
        <div class="contact-row">
          <label><span>Name</span><input name="name" type="text" required autocomplete="name" autofocus></label>
          <label><span>Work email</span><input name="email" type="email" required autocomplete="email"></label>
        </div>
        <label><span>Organization</span><input name="organization" type="text" autocomplete="organization"></label>
        <label><span>How can we help?</span><textarea name="message" rows="4" maxlength="5000"></textarea></label>
        <input name="hp" class="subscribe-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="contact-err" role="alert"></p>
        <div class="contact-foot">
          <span>We reply within two working days.</span>
          <button type="submit" class="btn btn-lime" style="padding:0 24px;font-size:16px">Send</button>
        </div>
      </form>
      <div class="contact-done">
        <div class="contact-tick"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" style="display:block"><path d="M9.55 17.65 4.6 12.7l1.4-1.4 3.55 3.55 8.45-8.45 1.4 1.4Z" fill="currentColor"/></svg></div>
        <p>Thanks. We've got your message and will be in touch within two working days.</p>
        <p class="muted" style="font-size:15px">We've sent a confirmation to your inbox.</p>
        <div><button type="button" class="btn btn-light btn-ring" data-close style="padding:0 24px;font-size:16px">Close</button></div>
      </div>
    </div>`);
  const form = dlg.querySelector('form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = form.querySelector('.contact-err');
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    err.textContent = '';
    let msg = `We couldn't send that just now. Try again, or email us at ${TO}.`;
    try {
      // URLSearchParams keeps this a "simple" CORS request, so there is no preflight.
      const res = await fetch(`${ENDPOINT}/contact`, { method: 'POST', body: new URLSearchParams(new FormData(form)) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        dlg.classList.add('sent');
        return;
      }
      if (data.error) msg = data.error;
    } catch {
      // Network error: keep the generic message.
    } finally {
      button.disabled = false;
    }
    err.textContent = msg;
  });
}

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-notify]')) {
    e.preventDefault();
    if (!note) buildNote();
    note.querySelector('form').reset();
    note.querySelector('[role="status"]').textContent = '';
    note.showModal();
    return;
  }
  if (!e.target.closest('[data-contact]')) return;
  e.preventDefault();
  note?.close();
  if (!dlg) build();
  dlg.classList.remove('sent');
  dlg.querySelector('form').reset();
  dlg.querySelector('.contact-err').textContent = '';
  dlg.showModal();
});
