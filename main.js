'use strict';

// Korean copy lives in the page so the game list and stores work without JS.
const one = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const menu = one('.menu-switch');
const mast = one('.mast');
const byLocale = {
  ko: { title: document.title, meta: one('meta[name="description"]').content },
  ja: {
    title: 'Unnamed Moon Inc. | 公式サイト',
    meta: 'ひとつの世界を舞台に、異なる時代の物語を描くゲームスタジオ、Unnamed Moon。『Trauma Record』『春の音はまるで君に似てて』『RE:FURBISHED HEARTS』をご紹介します。',
    skip: '作品一覧へ', menu: 'メニュー', close: '閉じる', expand: '画像を拡大', language: '言語を選択', navGames: 'ゲーム', navStudio: 'スタジオ', navCompany: '会社情報',
    featured: '注目の作品', choose: '作品を選ぶ', prev: '前の作品', next: '次の作品', prevImage: '前の画像', nextImage: '次の画像',
    detail: '作品紹介', watch: 'PVを見る', official: '公式PV', demo: 'Steam 体験版',
    trLine: '5発の弾丸で、5人の魔法使いに復讐を。', trGenre: 'サイバーパンク・ビジュアルノベル',
    trStory: '10年前の傷を抱えて生きてきたレン、カガヤ、アマラ。復讐を誓った3人は、5人の魔法使いを追う。どちらのヒロインに寄り添うかによって、物語は異なる結末へと向かう。',
    trPlatforms: 'PC・PlayStation 5・Nintendo Switch・iOS・Androidで発売予定',
    springLine: 'ピアノをやめた夜、君の歌を聴いた。', springGenre: '百合キネティックノベル', springTitle: '春の音はまるで君に似てて',
    springStory: 'ピアノをやめた夜、愛理は公園でひとりの少女の歌声を耳にする。新学期の初日、同じ教室にいたのは、あの夜の歌の主、蒼だった。ふたりで四季を過ごすうちに、憧れは恋に変わっていく。',
    springPlatforms: '対応言語　日本語・韓国語',
    heartsLine: '新ネオ東京の裏路地で、今日も診療が始まる。', heartsGenre: '診療所経営シミュレーション',
    heartsStory: '新ネオ東京の裏路地にある小さな診療所。患者の事情と予算に合わせてパーツを選び、手術台の上でパズルのように組み合わせる。誰にどんな治療を施すか。その選択が診療所の明日を変えていく。',
    released: '発売中', inDev: '開発中', target: '開発中・2027年発売目標',
    studioTitle: '同じ空の下、異なる時代の物語',
    studioBody: 'オタクのためのゲームをつくるスタジオ、Unnamed Moonです。現代の教室から遠い未来の街まで、時代もジャンルも異なる物語のどこかに、別の作品とのつながりが隠れています。次の作品で、ふと見覚えのある名前に出会う。そんな瞬間のために、私たちはゲームをつくっています。',
    company: '商号', companyName: 'Unnamed Moon Inc.（언네임드문 주식회사）', ceo: '代表', ceoName: '金 柱允（Juyoon Kim）', address: '所在地', contact: 'メール',
    privacy: 'プライバシーポリシー', top: 'ページ上部へ',
    trArt: 'カガヤ、レン、アマラ', springArt: '屋上で笑い合う愛理と蒼', heartsArt: '機械の指先に手を伸ばす少女',
    kagaya: '輝夜朱翼（カガヤ・アゲハ）', amara: 'アマラ・モーガン', barrage: '全弾射撃', school: '春の教室', bench: 'ベンチで写真を撮る愛理と蒼', fireworks: '花火を見上げるふたり'
  },
  en: {
    title: 'Unnamed Moon Inc.',
    meta: 'Unnamed Moon is a narrative game studio. Explore Trauma Record, The Sound of Spring Is Like You, and RE:FURBISHED HEARTS.',
    skip: 'Skip to games', menu: 'Menu', close: 'Close', expand: 'Enlarge image', language: 'Language', navGames: 'Games', navStudio: 'Studio', navCompany: 'Company',
    featured: 'Featured games', choose: 'Choose a game', prev: 'Previous game', next: 'Next game', prevImage: 'Previous image', nextImage: 'Next image',
    detail: 'Game details', watch: 'Trailer', official: 'Official trailer', demo: 'Steam demo',
    trLine: 'Five bullets. Five mages. One act of revenge.', trGenre: 'Cyberpunk visual novel',
    trStory: 'Ten years after a tragedy, Ren, Kagaya and Amara hunt down the five mages responsible. Choose which of two heroines to stand beside and follow her story to one of several endings.',
    trPlatforms: 'Coming to PC, PlayStation 5, Nintendo Switch, iOS and Android',
    springLine: 'The night I gave up the piano, I heard you sing.', springGenre: 'Yuri kinetic novel', springTitle: 'The Sound of Spring Is Like You',
    springStory: 'The night Airi gives up the piano, she hears a girl singing in the park. On the first day of the new school year, she finds the same girl, Aoi, sitting in her classroom. Over four seasons, admiration turns to love.',
    springPlatforms: 'Game languages: Korean and Japanese',
    heartsLine: 'A backstreet clinic opens its doors in Shin Neo-Tokyo.', heartsGenre: 'Clinic management sim',
    heartsStory: 'Run a small clinic in the backstreets of Shin Neo-Tokyo. Listen to each patient, choose parts they can afford and fit them together on the operating table. Who you treat and how you treat them will shape the future of your clinic.',
    released: 'Out now', inDev: 'In development', target: 'In development · Targeting 2027',
    studioTitle: 'Different eras, one sky',
    studioBody: 'Unnamed Moon is a studio making games for otaku. All our stories share one world. A classroom today and a city in the distant future may seem far apart. We write the connections between them for the moment you come across a familiar name in your next game.',
    company: 'Company', companyName: 'Unnamed Moon Inc. (언네임드문 주식회사)', ceo: 'CEO', ceoName: 'Juyoon Kim', address: 'Address', contact: 'Email',
    privacy: 'Privacy Policy', top: 'Back to top',
    trArt: 'Kagaya, Ren and Amara', springArt: 'Airi and Aoi laughing on the rooftop', heartsArt: 'A girl reaching for a mechanical hand',
    kagaya: 'Kagaya', amara: 'Amara Morgan', barrage: 'Full barrage', school: 'A classroom in spring', bench: 'Airi and Aoi taking a photo on a bench', fireworks: 'The two girls watching fireworks'
  }
};
byLocale.ja.office = byLocale.en.office = 'Rm 5, 6, 8, 11, 3F, Hanjin Bldg, 67 Geonwon-daero, Guri-si, Gyeonggi-do, Republic of Korea';

const panels = all('[data-feature]');
const choices = all('[data-select]');
const stage = one('.stage');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
function showGame(index) {
  current = (index + panels.length) % panels.length;
  for (const panel of panels) {
    const active = panel === panels[current];
    if (active && panel.hidden && !reducedMotion.matches) {
      panel.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' });
    }
    panel.hidden = !active;
    panel.setAttribute('aria-hidden', String(!active));
  }
  for (const button of choices) {
    button.setAttribute('aria-pressed', String(button.dataset.select === panels[current].dataset.feature));
  }
  one('#current').textContent = String(current + 1).padStart(2, '0');
  one('.meter').style.setProperty('--offset', current * 100 + '%');
}
function selectFromStrip(button) {
  showGame(panels.findIndex(p => p.dataset.feature === button.dataset.select));
  if (stage.getBoundingClientRect().top < -45) stage.scrollIntoView({ block: 'start' });
}
for (const button of choices) button.addEventListener('click', () => selectFromStrip(button));
for (const button of all('[data-move]')) button.addEventListener('click', () => showGame(current + Number(button.dataset.move)));

function enableGestures(area, move) {
  let start;
  area.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, { passive: true });
  area.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.6)) move(dx < 0 ? 1 : -1);
  }, { passive: true });
  area.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      move(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
}
enableGestures(stage, step => showGame(current + step));
one('.lineup').addEventListener('keydown', event => {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  event.preventDefault();
  const at = choices.indexOf(event.target);
  const button = choices[(at + (event.key === 'ArrowLeft' ? -1 : 1) + choices.length) % choices.length];
  button.focus({ preventScroll: true });
  selectFromStrip(button);
});

const viewer = one('#viewer');
const [previousFrame, nextFrame] = all('.viewer-bar button');
let moveViewer;
one('.close-viewer').onclick = () => viewer.close();
viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
previousFrame.onclick = () => moveViewer(-1);
nextFrame.onclick = () => moveViewer(1);
enableGestures(viewer, step => moveViewer(step));

for (const gallery of all('[data-gallery]')) {
  const slides = all('img', gallery);
  const controls = document.createElement('div');
  controls.className = 'gallery-nav';
  controls.innerHTML = `
    <button data-label="prevImage" aria-label="이전 장면"><svg class="back"><use href="#chevron"/></svg></button>
    <span aria-live="polite"></span>
    <button data-label="nextImage" aria-label="다음 장면"><svg><use href="#chevron"/></svg></button>`;
  const zoom = document.createElement('button');
  zoom.className = 'expand';
  zoom.dataset.label = 'expand';
  zoom.setAttribute('aria-label', '크게 보기');
  zoom.setAttribute('aria-haspopup', 'dialog');
  zoom.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/></svg>';
  gallery.append(zoom);
  if (slides.length > 1) gallery.append(controls);
  let shown = 0;
  function advance(step) {
    shown = (shown + step + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = shown !== i; });
    const count = (shown + 1) + ' / ' + slides.length;
    one('span', controls).textContent = count;
    if (viewer.open) {
      const image = slides[shown].cloneNode();
      image.loading = 'eager';
      one('.enlarged').replaceChildren(image);
      one('#viewer-caption').textContent = image.alt + (slides.length > 1 ? '　' + count : '');
    }
  }
  const [prev, next] = all('button', controls);
  prev.onclick = () => advance(-1);
  next.onclick = () => advance(1);
  zoom.onclick = () => {
    moveViewer = advance;
    previousFrame.hidden = nextFrame.hidden = slides.length === 1;
    viewer.showModal();
    advance(0);
  };
  enableGestures(gallery, advance);
  advance(0);
}

const copy = [
  ['[data-t]', 't', 'textContent'],
  ['[data-label]', 'label', 'ariaLabel'],
  ['[data-alt]', 'alt', 'alt']
].flatMap(([selector, key, prop]) => all(selector).map(el => {
  const id = el.dataset[key];
  byLocale.ko[id] = el[prop];
  return { el, id, prop };
}));
function setLanguage(code) {
  const dict = byLocale[code];
  document.documentElement.lang = code;
  document.title = dict.title;
  one('meta[name="description"]').content = dict.meta;
  for (const { el, id, prop } of copy) el[prop] = dict[id];
  if (code === 'ja') {
    const name = one('[data-select="spring"] strong');
    const phrase = document.createElement('span');
    phrase.textContent = 'まるで';
    name.replaceChildren('春の音は', phrase, '君に似てて');
  }
  const logo = one('.spring-logo');
  logo.alt = dict.springTitle;
  if (code !== 'en') logo.src = 'assets/spring-' + code + '.webp';
  for (const link of all('[data-region]')) {
    link.hidden = code !== 'en' && code !== link.dataset.region;
    const region = link.dataset.region === 'ja' ? 'Japan' : 'Korea';
    link.textContent = code === 'en' ? 'Nintendo Switch (' + region + ')' : 'Nintendo Switch';
  }
  one('#privacy-link').href = 'privacy.html?lang=' + code;
  for (const button of all('[data-lang]')) button.setAttribute('aria-pressed', String(code === button.dataset.lang));
  try { localStorage.setItem('umLang', code); } catch { /* Storage is optional. */ }
}
function preferredLanguage() {
  const query = new URLSearchParams(location.search).get('lang');
  if (Object.hasOwn(byLocale, query)) return query;
  try {
    const saved = localStorage.getItem('umLang');
    if (Object.hasOwn(byLocale, saved)) return saved;
  } catch { /* Continue with browser language. */ }
  const lang = navigator.language.slice(0, 2);
  return Object.hasOwn(byLocale, lang) ? lang : 'en';
}
for (const button of all('[data-lang]')) {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.lang);
    if (location.search.includes('lang=')) {
      const url = new URL(location.href);
      url.searchParams.set('lang', button.dataset.lang);
      try { history.replaceState(null, '', url); } catch { /* Local preview. */ }
    }
  });
}
setLanguage(preferredLanguage());

function closeMenu() { menu.setAttribute('aria-expanded', 'false'); }
menu.onclick = () => {
  const opening = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(opening));
  if (opening) one('#navigation > a').focus({ preventScroll: true });
};
document.addEventListener('click', event => {
  if (!mast.contains(event.target) || event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
mast.addEventListener('focusout', event => { if (!mast.contains(event.relatedTarget)) closeMenu(); });
matchMedia('(max-width: 740px)').addEventListener('change', closeMenu);
