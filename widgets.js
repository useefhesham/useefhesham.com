// Fixed side widgets (record player + dhikr counter), shared by every page.
(() => {
const st = document.createElement('style');
st.textContent = '#side.wfade{opacity:0;visibility:hidden;pointer-events:none;transform:translateY(-8px);transition:opacity .5s ease,transform .5s ease,visibility 0s linear .5s}\n#side.wfade.in{opacity:1;visibility:visible;pointer-events:auto;transform:none;transition:opacity .5s ease,transform .5s ease,visibility 0s}\n#side{position:fixed;z-index:8;top:72px;inset-inline-end:clamp(12px,3vw,40px);width:176px;display:flex;flex-direction:column;gap:10px}\n.lg{position:relative;isolation:isolate;border-radius:26px;background:linear-gradient(145deg,rgba(255,255,255,.16),rgba(255,255,255,.05) 45%,rgba(255,255,255,.09));backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 1px rgba(255,255,255,.12),inset 0 0 14px rgba(255,255,255,.06),0 12px 32px rgba(0,0,0,.38)}\n.lg::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;background:radial-gradient(120% 70% at 20% 0%,rgba(255,255,255,.22),transparent 55%),radial-gradient(80% 50% at 100% 100%,rgba(255,255,255,.08),transparent 60%)}\n.wd{padding:10px 12px 12px}\n.wd[hidden]{display:none}\n.wd .hd{display:flex;justify-content:space-between;align-items:center;gap:6px}\n.wd h4{margin:0;font-size:14px;font-weight:600;color:rgba(255,255,255,.92);letter-spacing:.01em}\n.x{width:26px;height:26px;border-radius:50%;border:0;background:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.35);color:rgba(255,255,255,.85);font-size:14px;line-height:1;display:grid;place-items:center;position:relative}\n.x::after{content:"";position:absolute;inset:-9px}\n.x:hover{background:rgba(255,255,255,.2)}\n#tt{display:block;width:100%;height:auto;margin-top:6px;touch-action:none;user-select:none;-webkit-user-select:none}\n#rec{transform-origin:70px 85px;transform-box:view-box;animation:spin 1.8s linear infinite;animation-play-state:paused}\n#tt.playing #rec{animation-play-state:running}\n@keyframes spin{to{transform:rotate(360deg)}}\n#arm{transform-origin:140px 28px;transform-box:view-box;cursor:grab;outline:none}\n#arm.drag{cursor:grabbing}\n#arm.ease{transition:transform .5s cubic-bezier(.3,.7,.3,1)}\n#arm:focus-visible .hs{stroke:#fff;stroke-width:1.5}\n.tthint{font-size:11px;color:rgba(255,255,255,.55);text-align:center;margin-top:2px}\n.cnt{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:10px}\n.tap{width:92px;height:92px;border-radius:50%;border:0;color:#fff;display:grid;place-items:center;font:600 30px/1 "Inter",sans-serif;background:radial-gradient(circle at 35% 25%,rgba(255,255,255,.35),rgba(255,255,255,.06) 55%,rgba(255,255,255,.12));box-shadow:inset 0 1.5px 0 rgba(255,255,255,.6),inset 0 -6px 14px rgba(0,0,0,.25),0 6px 18px rgba(0,0,0,.35);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:transform .12s}\n.tap:active{transform:scale(.94)}\n.rst{width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.35);display:grid;place-items:center;align-self:flex-end}\n.rst svg{width:16px;height:16px;fill:none;stroke:rgba(255,255,255,.85);stroke-width:2;stroke-linecap:round}\n.dl{list-style:none;margin:8px 0 0;padding:0;font-size:12.5px;line-height:1.75}\n.dl li{color:rgba(255,255,255,.4);transition:color .3s}\n.dl li.now{color:#fff;font-weight:600}\n.dl li.done{color:rgba(255,255,255,.28)}\n.dl li.done::after{content:" ✓";font-size:11px}\n.tap.fin{font-size:26px}\n.chips{display:flex;gap:6px;flex-wrap:wrap}\n.chips[hidden]{display:none}\n.chips button{border-radius:999px;padding:7px 12px;font-size:12px;color:#fff;border:1px solid rgba(255,255,255,.22);min-height:34px}\nbody.exp #side{top:56px}\nbody.menu-open #side{display:none}\n@media(max-width:600px){#side{top:64px;width:150px}.tap{width:76px;height:76px;font-size:26px}}\n';
document.head.appendChild(st);
const wrap = document.createElement('div');
wrap.innerHTML = `<aside id="side">
  <div class="wd lg" id="wAudio">
    <div class="hd"><h4 data-i18n="w_audio"></h4><button class="x" data-hide="wAudio" data-i18n-aria="w_hide">×</button></div>
    <svg id="tt" viewBox="0 0 160 160" aria-label="مشغل اسطوانات">
      <defs>
        <radialGradient id="vin" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#1a1a1c"/><stop offset=".7" stop-color="#0c0c0e"/><stop offset="1" stop-color="#202024"/></radialGradient>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#fff" stop-opacity=".08"/><stop offset=".9" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f4f6"/><stop offset=".5" stop-color="#9a9aa2"/><stop offset="1" stop-color="#e2e2e6"/></linearGradient>
        <radialGradient id="lbl" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#e9e3d8"/><stop offset="1" stop-color="#a59d90"/></radialGradient>
      </defs>
      <circle cx="70" cy="85" r="64" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.18)"/>
      <g id="rec">
        <circle cx="70" cy="85" r="58" fill="url(#vin)"/>
        <g id="grooves" fill="none" stroke="#fff" stroke-opacity=".07"></g>
        <circle cx="70" cy="85" r="18" fill="url(#lbl)"/>
        <circle cx="70" cy="85" r="15.5" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".6"/>
        <rect x="68.6" y="69" width="2.8" height="6" rx="1.2" fill="#000" fill-opacity=".35"/>
      </g>
      <circle cx="70" cy="85" r="58" fill="url(#sheen)" pointer-events="none"/>
      <circle cx="70" cy="85" r="2.2" fill="url(#metal)"/>
      <circle cx="140" cy="28" r="12" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.25)"/>
      <g id="arm" tabindex="0" role="slider" aria-label="ذراع التشغيل: اسحبه على الاسطوانة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <rect x="120" y="10" width="40" height="122" fill="transparent"/>
        <path d="M140 28 L140 104 Q140 112 136 117" fill="none" stroke="url(#metal)" stroke-width="3.2" stroke-linecap="round"/>
        <rect class="hs" x="130" y="114" width="10" height="14" rx="2" transform="rotate(28 135 121)" fill="url(#metal)" stroke="rgba(0,0,0,.35)" stroke-width=".6"/>
        <rect x="136" y="16" width="8" height="10" rx="2" fill="url(#metal)"/>
        <circle cx="140" cy="28" r="6.5" fill="url(#metal)" stroke="rgba(0,0,0,.3)" stroke-width=".6"/>
        <circle cx="140" cy="28" r="2" fill="#555"/>
      </g>
    </svg>
    <div class="tthint" id="ttHint"></div>
    <audio id="aud" src="assets/audio.mp3" preload="none"></audio>
  </div>
  <div class="wd lg" id="wDhikr">
    <div class="hd"><h4 data-i18n="w_dhikr"></h4><button class="x" data-hide="wDhikr" data-i18n-aria="w_hide">×</button></div>
    <ol class="dl" id="dl"></ol>
    <div class="cnt">
      <button class="tap" id="tap" data-i18n-aria="w_tap"><span id="cnt">0</span></button>
      <button class="rst" id="rst" data-i18n-aria="w_reset"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4h4"/></svg></button>
    </div>
  </div>
  <div class="chips" id="chips" hidden></div>
</aside>`;
document.body.appendChild(wrap.firstElementChild);
if (window.I18N) I18N.apply();  // fill the widget labels
const $ = id => document.getElementById(id);
const T = (k, v) => window.I18N ? I18N.t(k, v) : k;
// side widgets: turntable + counter
const aud = $('aud'), tt = $('tt'), arm = $('arm');
$('grooves').innerHTML = Array.from({length:18},(_,i)=>`<circle cx="70" cy="85" r="${21+i*2.05}"/>`).join('');
const REST = 0, START = 16, END = 32, MAXA = 34, ON = 11;
let ang = REST, dragging = false;
const setArm = (a, smooth) => { ang = a; arm.classList.toggle('ease', !!smooth); arm.style.transform = `rotate(${a}deg)`; arm.setAttribute('aria-valuenow', Math.round(Math.max(0,(a-START)/(END-START))*100)); };
const progA = () => START + (END-START) * (aud.duration ? aud.currentTime/aud.duration : 0);
function svgPt(e){ const p = tt.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(tt.getScreenCTM().inverse()); }
function startPlay(){
  setArm(progA(), true);
  aud.play().catch(()=>{ setArm(REST, true); });
}
function stopPlay(){ aud.pause(); setArm(REST, true); }
arm.addEventListener('pointerdown', e => { dragging = true; arm.classList.add('drag'); arm.setPointerCapture(e.pointerId); e.preventDefault(); });
arm.addEventListener('pointermove', e => {
  if (!dragging) return;
  const p = svgPt(e); let a = Math.atan2(-(p.x-140), p.y-28) * 180/Math.PI;
  setArm(Math.max(REST, Math.min(MAXA, a)), false);
});
const release = () => {
  if (!dragging) return; dragging = false; arm.classList.remove('drag');
  if (ang >= ON) startPlay();
  else stopPlay();
};
arm.addEventListener('pointerup', release); arm.addEventListener('pointercancel', release);
arm.addEventListener('keydown', e => { if (e.key==='Enter' || e.key===' ') { e.preventDefault(); if (aud.paused) startPlay(); else stopPlay(); } });
const hintTxt = () => { $('ttHint').textContent = T(aud.paused ? 'w_drag' : 'w_stop'); };
aud.addEventListener('play', () => { tt.classList.add('playing'); hintTxt(); saveAud(); });
aud.addEventListener('pause', () => { tt.classList.remove('playing'); hintTxt(); saveAud(); });
aud.addEventListener('timeupdate', () => { if (!dragging && !aud.paused) setArm(progA(), false); });
aud.addEventListener('ended', () => { aud.currentTime = 0; setArm(REST, true); });
const TITLES = {wAudio:'w_audio', wDhikr:'w_dhikr'};
function drawChips(){
  const hid = Object.keys(TITLES).filter(id => $(id).hidden);
  $('chips').hidden = !hid.length;
  $('chips').innerHTML = hid.map(id => `<button class="lg" data-show="${id}">${T(TITLES[id])}</button>`).join('');
}
$('side').addEventListener('click', e => {
  const h = e.target.closest('[data-hide]'), sh = e.target.closest('[data-show]');
  if (h) { const id = h.dataset.hide; $(id).hidden = true; if (id === 'wAudio') stopPlay(); drawChips(); saveHidden(); }
  if (sh) { $(sh.dataset.show).hidden = false; drawChips(); saveHidden(); }
});
const DHIKR = ['سبحان الله','الحمد لله','لا إله إلا الله','الله أكبر','لا حول ولا قوة إلا بالله'];
let left = DHIKR.length;
try { const v = parseInt(localStorage.getItem('dhikrLeft'), 10); if (v >= 0 && v <= DHIKR.length) left = v; } catch(e) {}
function drawC(){
  const done = DHIKR.length - left;
  $('dl').innerHTML = DHIKR.map((d,i)=>`<li class="${i<done?'done':i===done?'now':''}">${d}</li>`).join('');
  $('cnt').textContent = left ? left : '✓';
  $('tap').classList.toggle('fin', !left);
  $('tap').setAttribute('aria-label', left ? T('w_say', { x: DHIKR[done], n: left }) : T('w_done'));
  try { localStorage.setItem('dhikrLeft', left); } catch(e) {}
}
$('tap').addEventListener('click', () => { left = left ? left - 1 : DHIKR.length; drawC(); if (navigator.vibrate) navigator.vibrate(8); });
$('rst').addEventListener('click', () => { left = DHIKR.length; drawC(); });
drawC();

// ---- shown on the home page only; on project pages they stay hidden but keep working ----
const side = $('side');
const onHome = !document.body.classList.contains('proj');
side.classList.add('wfade');
if (onHome) requestAnimationFrame(() => requestAnimationFrame(() => side.classList.add('in')));
side.setAttribute('aria-hidden', onHome ? 'false' : 'true');
if (!onHome) side.inert = true;

// remember which widgets the visitor closed
function saveHidden(){ try { localStorage.setItem('wHidden', JSON.stringify(Object.keys(TITLES).filter(id => $(id).hidden))); } catch(e) {} }
try { (JSON.parse(localStorage.getItem('wHidden') || '[]')).forEach(id => { if ($(id)) $(id).hidden = true; }); drawChips(); } catch(e) {}

// keep the music going across pages: save where it was, resume on the next page
function saveAud(){ try { sessionStorage.setItem('aud', JSON.stringify({ on: !aud.paused, t: aud.currentTime || 0 })); } catch(e) {} }
let lastSave = 0;
aud.addEventListener('timeupdate', () => { const n = Date.now(); if (n - lastSave > 1000) { lastSave = n; saveAud(); } });
addEventListener('pagehide', saveAud);
try {
  const s = JSON.parse(sessionStorage.getItem('aud') || 'null');
  if (s && s.on && !$('wAudio').hidden) {
    aud.preload = 'auto';
    const go = () => { try { aud.currentTime = s.t || 0; } catch(e) {} return aud.play(); };
    const resume = () => { go().then(() => setArm(progA(), true)).catch(() => {}); ['pointerdown','keydown','touchstart'].forEach(ev => removeEventListener(ev, resume, true)); };
    aud.addEventListener('loadedmetadata', () => { try { aud.currentTime = s.t || 0; } catch(e) {} }, { once: true });
    go().then(() => setArm(progA(), true)).catch(() => {
      // the browser wants a tap first: start on the first touch or key press
      ['pointerdown','keydown','touchstart'].forEach(ev => addEventListener(ev, resume, true));
    });
  }
} catch(e) {}
hintTxt();
if (window.I18N) I18N.on(() => { hintTxt(); drawChips(); drawC(); });
})();
