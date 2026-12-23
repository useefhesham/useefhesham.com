// Arabic / English: strings, direction, saved choice, and the switcher in the header.
(() => {
  const S = {
    ar: {
      title: 'يوسف هشام — تصميم أجنحة المعارض والفعاليات',
      me: 'يوسف هشام',
      nav_work: 'المشاريع', nav_services: 'الخدمات', nav_about: 'نبذة', nav_contact: 'تواصل',
      hero_p: 'تصميم أجنحة المعارض والفعاليات وصالات العرض، من الفكرة الأولى حتى تجربة ثلاثية الأبعاد يدخلها العميل قبل التنفيذ.',
      hero_view: 'شاهد المشاريع', hero_start: 'ابدأ مشروعك', now: 'يُعرض الآن', now_go: 'ادخل المشروع ←',
      work_title: 'المشاريع المختارة', work_hint: 'اسكرول للانتقال بين المشاريع ↓', work_jump: 'انتقل إلى مشروع',
      enter3d: 'ادخل الجناح ثلاثي الأبعاد ←', view_proj: 'شاهد المشروع ←',
      sv_title: 'الخدمات', sv_p: 'تصميم كامل للمساحة والتجربة، مع موديل ثلاثي الأبعاد ورندرات جاهزة للعرض على العميل.',
      sv1: 'أجنحة المعارض', sv1p: 'تصميم الجناح من التوزيع والمسارات حتى الهوية والإضاءة ونقاط الجذب.',
      sv2: 'الفعاليات والمؤتمرات', sv2p: 'قاعات الإطلاق والقمم: المسرح، والجمهور، ومناطق الضيافة والإعلام.',
      sv3: 'صالات العرض', sv3p: 'معارض السيارات ومتاجر العلامات الفاخرة بتجربة بيع كاملة.',
      sv4: 'التصوّر ثلاثي الأبعاد', sv4p: 'رندرات نهائية وموديلات تفاعلية يتجوّل فيها العميل قبل التنفيذ.',
      about1: 'أصمّم أجنحة المعارض والفعاليات وصالات العرض كتجربة متكاملة: كيف يدخل الزائر، وأين تقع عينه أولًا، وما الذي يبقى في ذاكرته بعد أن يغادر.',
      about2: 'كل مشروع هنا معروض بموديل ثلاثي الأبعاد حقيقي، تقدر تدخله وتتجوّل فيه كما سيراه العميل.',
      ct_title: 'لنصمّم جناحك القادم', ct_p: 'أرسل فكرة المشروع وموعد الفعالية والمساحة المتاحة، وأعود إليك بتصور أولي.',
      ct_wa: 'راسلني على واتساب', ct_mail: 'أرسل إيميل', to_top: 'للأعلى ↑', contact_me: 'تواصل معي',
      wa_msg: 'مرحبًا يوسف، شاهدت أعمالك وأود مناقشة مشروع.',
      all: 'كل المشاريع', explore: 'استكشف بنفسك', area: 'المساحة', stops: 'محطات', model3d: 'موديل تفاعلي', renders_n: 'رندر',
      scroll_in: 'اسحب للأسفل وادخل المشروع',
      gal_title: 'الرندرات', gal_p: 'لقطات نهائية للمشروع من زوايا مختلفة. اضغط على أي صورة لتكبيرها.',
      prev: 'السابق', next: 'التالي', close: 'إغلاق', next_proj: 'المشروع التالي', shot: 'لقطة',
      m_tour: 'جولة', m_orbit: 'دوران', m_walk: 'مشي', reset: 'إعادة الكاميرا', fs: 'ملء الشاشة', fs_exit: 'خروج من ملء الشاشة',
      quality: 'الجودة', q_auto: 'تلقائي', q_high: 'عالية', q_medium: 'متوسطة', q_low: 'منخفضة', back_tour: 'رجوع للعرض',
      tip_orbit: 'اسحب للف · زووم بالعجلة أو بإصبعين · زر الفأرة الأيمن للتحريك',
      tip_orbit_touch: 'اسحب بإصبع للف · قرّب بإصبعين · اسحب بإصبعين للتحريك',
      tip_walk: 'اضغط على المشهد ثم تحرّك بـ WASD ولف بالماوس · Shift للجري · Esc لتحرير الماوس',
      tip_walk_touch: 'حرّك العصا للمشي، واسحب الشاشة للالتفات',
      prep_walk: 'تجهيز وضع المشي', spots: 'المحطات',
      loading: 'جاري التحميل', opening: 'جاري فتح المشروع', loading_x: 'جاري تحميل {x}', preparing: 'تجهيز المشهد',
      load_fail: 'تعذّر تحميل الموديل ثلاثي الأبعاد، وهذه صورة من المشروع بدلًا منه.',
      no_webgl: 'المتصفح لا يدعم العرض ثلاثي الأبعاد، وهذه صورة من المشروع بدلًا منه.',
      w_audio: 'أرح سمعك', w_dhikr: 'عطّر فمك', w_hide: 'إخفاء', w_drag: 'اسحب الدراع على الاسطوانة', w_stop: 'رجّع الدراع للإيقاف',
      w_tap: 'عداد الذكر', w_reset: 'تصفير العداد', w_say: 'قل {x}، ثم اضغط. المتبقي {n}', w_done: 'تم، اضغط للبدء من جديد',
      lang_label: 'اللغة',
    },
    en: {
      title: 'Youssef Hesham — Exhibition & Event Design',
      me: 'Youssef Hesham',
      nav_work: 'Work', nav_services: 'Services', nav_about: 'About', nav_contact: 'Contact',
      hero_p: 'Exhibition stands, events and showrooms, designed from the first idea to a 3D experience clients can step into before anything is built.',
      hero_view: 'View the work', hero_start: 'Start a project', now: 'Now showing', now_go: 'Enter project →',
      work_title: 'Selected work', work_hint: 'Scroll to move through the projects ↓', work_jump: 'Jump to a project',
      enter3d: 'Step into the 3D space →', view_proj: 'View project →',
      sv_title: 'Services', sv_p: 'Complete design of the space and the experience, delivered with a 3D model and presentation-ready renders.',
      sv1: 'Exhibition stands', sv1p: 'From layout and visitor flow to identity, lighting and the moments that draw people in.',
      sv2: 'Events & conferences', sv2p: 'Launches and summits: the stage, the audience, hospitality and media areas.',
      sv3: 'Showrooms', sv3p: 'Car galleries and luxury retail, designed around the full sales experience.',
      sv4: '3D visualisation', sv4p: 'Final renders and interactive models clients can walk through before construction.',
      about1: 'I design exhibition stands, events and showrooms as complete experiences: how visitors arrive, where their eyes land first, and what stays with them after they leave.',
      about2: 'Every project here comes with a real 3D model you can step inside and explore, exactly as the client sees it.',
      ct_title: "Let's design your next stand", ct_p: "Send the project idea, event date and available space, and I'll come back with a first concept.",
      ct_wa: 'Message me on WhatsApp', ct_mail: 'Send an email', to_top: 'Back to top ↑', contact_me: 'Get in touch',
      wa_msg: "Hi Youssef, I saw your work and would like to discuss a project.",
      all: 'All projects', explore: 'Explore freely', area: 'Area', stops: 'Stops', model3d: 'Interactive model', renders_n: 'Renders',
      scroll_in: 'Scroll down to step inside',
      gal_title: 'Renders', gal_p: 'Final images of the project from different angles. Tap any image to enlarge it.',
      prev: 'Previous', next: 'Next', close: 'Close', next_proj: 'Next project', shot: 'view',
      m_tour: 'Tour', m_orbit: 'Orbit', m_walk: 'Walk', reset: 'Reset view', fs: 'Fullscreen', fs_exit: 'Exit fullscreen',
      quality: 'Quality', q_auto: 'Auto', q_high: 'High', q_medium: 'Medium', q_low: 'Low', back_tour: 'Back to tour',
      tip_orbit: 'Drag to orbit · Scroll or pinch to zoom · Right-drag to pan',
      tip_orbit_touch: 'Drag to orbit · Pinch to zoom · Two-finger drag to pan',
      tip_walk: 'Click the scene, move with WASD, look with the mouse · Shift to run · Esc to release the mouse',
      tip_walk_touch: 'Use the stick to walk, drag the screen to look around',
      prep_walk: 'Preparing walk mode', spots: 'Stops',
      loading: 'Loading', opening: 'Opening project', loading_x: 'Loading {x}', preparing: 'Preparing the scene',
      load_fail: "The 3D model couldn't load, so here is a render of the project instead.",
      no_webgl: "Your browser can't display 3D, so here is a render of the project instead.",
      w_audio: 'Rest your ears', w_dhikr: 'Dhikr', w_hide: 'Hide', w_drag: 'Drag the arm onto the record', w_stop: 'Move the arm back to stop',
      w_tap: 'Dhikr counter', w_reset: 'Reset counter', w_say: 'Say {x}, then tap. {n} left', w_done: 'Done, tap to start again',
      lang_label: 'Language',
    },
  };

  let lang = null;
  try { lang = localStorage.getItem('lang'); } catch (e) {}
  if (lang !== 'ar' && lang !== 'en') {
    const langs = navigator.languages || [navigator.language || 'ar'];
    lang = langs.some(l => /^ar\b/i.test(l)) ? 'ar' : 'en';
  }
  const subs = [];
  const fmt = (s, v) => v ? s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '') : s;
  const I = window.I18N = {
    get lang() { return lang; },
    t(k, v) { return fmt((S[lang] && S[lang][k]) ?? S.ar[k] ?? k, v); },
    // a project's field in the current language (English data lives in projects-en.js)
    p(proj, field) { if (lang === 'en') { const e = (window.PROJECTS_EN || {})[proj.slug]; if (e && e[field] != null) return e[field]; } return proj[field]; },
    stop(proj, i) { const s = proj.stops[i]; if (lang === 'en') { const e = (window.PROJECTS_EN || {})[proj.slug]; if (e && e.stops && e.stops[i]) return e.stops[i]; } return [s[2], s[3], s[4], s[5]]; },
    on(cb) { subs.push(cb); },
    apply() { apply(); },
    glyph(el, text) { glyph(el, text); },
    glyphAll(root) { (root || document).querySelectorAll('.gt[data-t]').forEach(el => glyph(el)); },
    set(l) { if (l === lang) return; lang = l; try { localStorage.setItem('lang', l); } catch (e) {} apply(); subs.forEach(f => { try { f(lang); } catch (e) { console.error(e); } }); },
  };

  // Headings are drawn from outlined SVG words (glyphs.js), so no display font is downloaded.
  // The real text stays in the element for screen readers and search engines.
  const AR = /[\u0600-\u06FF]/;
  function tokens(t) {
    const w = String(t).trim().split(/\s+/).filter(Boolean);
    if (!AR.test(t)) return w;
    const out = [];
    for (const x of w) { if (!AR.test(x) && out.length && !AR.test(out[out.length-1])) out[out.length-1] += ' ' + x; else out.push(x); }
    return out;
  }
  const escH = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function glyph(el, text) {
    const G = window.GLYPHS || {};
    if (text == null) text = el.dataset.t ?? el.textContent;
    el.dataset.t = text;
    const toks = tokens(text);
    if (!toks.length || !toks.every(t => G[t])) { el.textContent = text; return; }   // unknown text: plain font
    el.innerHTML = `<span class="gt-sr">${escH(text)}</span><span class="gt-v" aria-hidden="true">` +
      toks.map(t => `<i class="gw" style="width:${G[t][1]}em;--m:url(assets/type/${G[t][0]}.svg)"></i>`).join(' ') + '</span>';
  }
  function apply() {
    const h = document.documentElement;
    h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => { if (el.classList.contains('gt')) glyph(el, I.t(el.dataset.i18n)); else el.textContent = I.t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', I.t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = I.t(el.dataset.i18nAlt); });
    document.querySelectorAll('.langsw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
    const sw = document.querySelector('.langsw'); if (sw) sw.dataset.on = lang;
  }
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const css = `
.langsw{position:relative;display:inline-flex;align-items:center;padding:3px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);direction:ltr;pointer-events:auto}
.langsw button{position:relative;z-index:1;border:0;background:none;min-width:38px;height:32px;padding:0 10px;border-radius:999px;color:rgba(243,241,236,.6);font:600 12px/1 "IBM Plex Sans Arabic",system-ui,sans-serif;letter-spacing:.06em;transition:color .3s}
.langsw button[data-l="ar"]{font-size:15px;letter-spacing:0}
.gt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}
.gt-v{display:inline}
.gw{display:inline-block;height:1.25em;vertical-align:-.25em;background:currentColor;-webkit-mask:var(--m) no-repeat 0 0/100% 100%;mask:var(--m) no-repeat 0 0/100% 100%}
.langsw button[aria-pressed="true"]{color:#05060a}
.langsw i{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:999px;background:#f3f1ec;transition:transform .35s cubic-bezier(.3,.7,.3,1)}
.langsw[data-on="en"] i{transform:translateX(100%)}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function mountSwitch() {
    const host = document.querySelector('[data-langsw]'); if (!host) return;
    host.innerHTML = `<div class="langsw" role="group" aria-label="Language / اللغة" data-on="${lang}"><i></i><button type="button" data-l="ar" aria-pressed="${lang==='ar'}" lang="ar">ع</button><button type="button" data-l="en" aria-pressed="${lang==='en'}" lang="en">EN</button></div>`;
    host.querySelector('.langsw').addEventListener('click', e => { const b = e.target.closest('button'); if (b) I.set(b.dataset.l); });
  }
  const ready = () => { mountSwitch(); apply(); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ready) : ready();
})();
