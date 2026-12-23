// YH 3D logo loader: shown while a page or model loads, and when moving between pages.
(() => {
  const T = k => (window.I18N ? I18N.t(k) : ({ loading: 'جاري التحميل', opening: 'جاري فتح المشروع' })[k] || k);
  const Y = 'M0 0L168 97L336 0V104L104 238V164L0 104Z';
  const H = 'M104 258L194 206V298L324 223V131L414 79V349L324 401V309L194 384V408L104 460Z';
  const N = 18; // extrusion layers
  let layers = '';
  for (let i = N - 1; i >= 0; i--) {
    const front = i === 0;
    const fill = front ? 'url(#yhg)' : `hsl(38 ${28 - i}% ${Math.max(9, 40 - i * 1.7)}%)`;
    layers += `<svg class="yhl-l${front ? ' f' : ''}" viewBox="-16 -16 446 492" style="transform:translateZ(${(-i * 1.6).toFixed(1)}px)" aria-hidden="true">${
      front ? '<defs><linearGradient id="yhg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff7e6"/><stop offset=".45" stop-color="#e3d3b3"/><stop offset="1" stop-color="#9c8458"/></linearGradient></defs>' : ''
    }<path fill="${fill}" d="${Y}"/><path fill="${fill}" d="${H}"/></svg>`;
  }
  const css = `
#yhl{position:fixed;inset:0;z-index:50;display:grid;place-items:center;background:radial-gradient(60% 60% at 50% 45%,#10131d 0%,#05060a 70%);transition:opacity .6s,visibility .6s}
#yhl.off{opacity:0;visibility:hidden;pointer-events:none}
#yhl .yhl-in{display:grid;justify-items:center;gap:30px}
#yhl .yhl-scene{width:120px;height:132px;perspective:700px}
#yhl .yhl-obj{position:relative;width:100%;height:100%;transform-style:preserve-3d;animation:yhlspin 2.8s cubic-bezier(.65,0,.35,1) infinite}
#yhl .yhl-l{position:absolute;inset:0;width:100%;height:100%;backface-visibility:visible}
#yhl .yhl-l.f{filter:drop-shadow(0 0 18px rgba(227,211,179,.35))}
#yhl .yhl-sh{width:110px;height:14px;border-radius:50%;background:radial-gradient(closest-side,rgba(227,211,179,.28),transparent);animation:yhlsh 2.8s cubic-bezier(.65,0,.35,1) infinite;margin-top:-14px}
#yhl .yhl-t{font-size:14px;color:#9a9ba6;letter-spacing:.02em;text-align:center;min-height:1.4em}
#yhl .yhl-p{font:600 12px/1 Inter,system-ui,sans-serif;color:#e3d3b3;letter-spacing:.12em;margin-top:-18px;min-height:1em}
@keyframes yhlspin{0%{transform:rotateX(12deg) rotateY(0)}50%{transform:rotateX(-8deg) rotateY(180deg)}100%{transform:rotateX(12deg) rotateY(360deg)}}
@keyframes yhlsh{0%,100%{transform:scaleX(1);opacity:1}25%,75%{transform:scaleX(.35);opacity:.6}50%{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){#yhl .yhl-obj{animation:yhlspin 6s linear infinite!important}}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const el = document.createElement('div');
  el.id = 'yhl'; el.setAttribute('role', 'status');
  el.innerHTML = `<div class="yhl-in"><div class="yhl-scene"><div class="yhl-obj">${layers}</div></div><div class="yhl-sh"></div><div class="yhl-t" id="yhlT">${T('loading')}</div><div class="yhl-p" id="yhlP"></div></div>`;
  const mount = () => document.body.prepend(el);
  document.body ? mount() : document.addEventListener('DOMContentLoaded', mount);

  const api = window.YHL = {
    show(text) { el.querySelector('#yhlT').textContent = text || T('loading'); el.querySelector('#yhlP').textContent = ''; el.classList.remove('off'); },
    text(t) { el.querySelector('#yhlT').textContent = t; },
    progress(f) { el.querySelector('#yhlP').textContent = f == null ? '' : Math.round(Math.min(1, Math.max(0, f)) * 100) + '%'; },
    hide() { el.classList.add('off'); },
  };

  // show the loader when leaving for another page of the site
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const u = new URL(a.getAttribute('href'), location.href);
    if (u.origin !== location.origin || !/\.html$/.test(u.pathname)) return;
    if (u.pathname === location.pathname && u.hash !== location.hash && !/project\.html$/.test(u.pathname)) return;
    if (u.pathname === location.pathname && u.hash === location.hash) return;
    api.show(/project\.html$/.test(u.pathname) ? T('opening') : T('loading'));
  }, true);
  addEventListener('pageshow', e => { if (e.persisted) api.hide(); });
})();
