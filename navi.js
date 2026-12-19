/* ═══════════════════════════════════════════════════════════════
   navi.js ─ 一言ナビ（キャラ画像・表情差分・ヒント・今日は何の日）
   使い方：ページに script タグで navi.js を読み込み、
     Navi.attach({ box:'chara-guide-box', img:'navi-img', bubble:'guide-text' });
   ・img は <img>、bubble はフキダシの要素ID。見た目用のCSSはこのファイルが自動で追加します。
   ・ページ固有のセリフは Navi.addLine({ id, text, mood, priority }) で追加できます。
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ─────────── 設定（ここを書き換えるだけで調整できます） ─────────── */
  const CFG = {
    MAIN: 'Y',                 // メインのナビ役（イットリウム）
    IMG_DIR: '',               // 画像フォルダ（同じフォルダなら空）
    // ナビ用の専用画像（拡張子なし）。ここに無い元素は chara0_記号.png を使います
    // 表情：normal=通常 / think=考え中 / smile=にっこり / surprise=驚き / cheer=応援・歓喜
    IMG: {
      Y:  { normal: 'chara0_Y', think: 'chara_nav_Y1', smile: 'chara_nav_Y2', surprise: 'chara_nav_Y3', cheer: 'chara_nav_Y4' },
      La: { normal: 'chara_nav_La1' }, Ce: { normal: 'chara_nav_Ce1' }, Tb: { normal: 'chara_nav_Tb1' },
      Ho: { normal: 'chara_nav_Ho1' }, Er: { normal: 'chara_nav_Er1' }, Tm: { normal: 'chara_nav_Tm1' }, Lu: { normal: 'chara_nav_Lu1' }
    },
    // 今日の案内役・ゲストに登場できる元素（17元素すべて）
    CHARAS: ['Sc', 'Y', 'La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu'],
    GUEST_RATE: 0.15,          // ゲストキャラが話す確率
    SAVE_EARLY_COUNT: 5,       // 最初の何回は毎回「セーブ案内」を出すか（その後は1日1回）
    TYPE_MS: 30                // 文字が出る速さ（ミリ秒）
  };

  const NAME = {
    Sc: 'スカンジウム', Y: 'イットリウム', La: 'ランタン', Ce: 'セリウム', Pr: 'プラセオジム', Nd: 'ネオジム',
    Pm: 'プロメチウム', Sm: 'サマリウム', Eu: 'ユーロピウム', Gd: 'ガドリニウム', Tb: 'テルビウム', Dy: 'ジスプロシウム',
    Ho: 'ホルミウム', Er: 'エルビウム', Tm: 'ツリウム', Yb: 'イッテルビウム', Lu: 'ルテチウム'
  };

  /* ゲストの一言：マップ画面の使い方ヒントを、各キャラの口調で。
     元素の豆知識は mine.html のカメオ(ひょっこり登場)が話すので、ここでは重複させません */
  const MAPLINES = {
    Sc: ['ピンをタップすると、そのエリアで出やすい元素がわかるんだ。行く前にチェックしてみてね。'],
    La: ['金色に光るピンは、今日のボーナスエリアです…。マイルが1.5倍になるんですよ…。'],
    Ce: ['初めてのエリアに行くと、パスポートにスタンプが押されるのよ！ぜんぶ集めてみてね！'],
    Pr: ['同じエリアに通うと称号が上がるのさ。ビジターからベテランまで、目指してみなよ。'],
    Nd: ['金色のピンはボーナスエリアだよ！今日そこに行けば、マイルが1.5倍だ！'],
    Pm: ['鍵マークのエリアは、レベルが上がると行けるようになるんだ。幻じゃないから、安心してね。'],
    Sm: ['エリアごとにBGMが違う。耳をすませて聴き比べてみるといい。'],
    Eu: ['行ったことのないエリアには「未踏の地」って出るよ。ボク、ワクワクしちゃう！'],
    Gd: ['ピンをタップすると、出やすい元素の目安が確認できますよ。出発の前にチェックしましょう。'],
    Tb: ['鍵のかかったエリアは、レベルを上げれば開く。あせらず進むがよい。'],
    Dy: ['…金色のピンは、今日のボーナスだ。マイルが1.5倍になる。行くなら今日だな。'],
    Ho: ['エリアによって流れる音楽が違うんだ。お気に入りの曲を見つけてね。'],
    Er: ['🛂ボタンから、集めたスタンプが見られるわよ！ぜんぶ集めたらコンプリートね！'],
    Tm: ['行ったことのないエリアには…「未踏の地」って出ます…。いっしょに行ってみませんか…。'],
    Yb: ['同じエリアに何度も通うと、ビジター、ハンター、マスター、ベテランと称号が上がりますよ。'],
    Lu: ['移動ボタンを押すと、地図の上を飛行機が飛んでいくよ。かっこいいから見てみてね！']
  };

  /* ─────────── 今日は何の日（確実なものだけ収録。自由に追加・修正OK） ─────────── */
  // キー：'月-日'。文面は「今日は◯月◯日、【ここ】だよ！」になります
  const ANNIV = {
    '1-1': '元日', '1-5': 'いちごの日', '1-7': '七草の日', '1-10': '110番の日', '1-11': '塩の日', '1-17': '防災とボランティアの日', '1-22': 'カレーの日',
    '2-3': '節分(だいたいこの日)', '2-9': 'ふくの日', '2-11': '建国記念の日', '2-14': 'バレンタインデー', '2-22': '猫の日',
    '3-3': 'ひな祭り・耳の日', '3-6': 'メンデレーエフが元素の周期表を発表した日(1869年)', '3-8': 'ミツバチの日', '3-9': 'ありがとうの日', '3-14': '円周率の日・ホワイトデー',
    '4-1': 'エイプリルフール', '4-4': 'あんぱんの日', '4-12': 'パンの日', '4-18': '発明の日', '4-22': 'アースデー(地球の日)', '4-29': '昭和の日',
    '5-3': '憲法記念日', '5-4': 'みどりの日', '5-5': 'こどもの日', '5-20': '世界計量記念日', '5-30': 'ごみゼロの日',
    '6-4': '虫の日', '6-5': '世界環境デー', '6-9': 'ロックの日', '6-10': '時の記念日', '6-16': '和菓子の日',
    '7-7': '七夕', '7-10': '納豆の日', '7-25': 'かき氷の日',
    '8-3': 'はちみつの日', '8-7': '鼻の日', '8-10': '帽子の日', '8-11': '山の日', '8-31': '野菜の日',
    '9-1': '防災の日', '9-9': '救急の日',
    '10-1': 'コーヒーの日', '10-10': '目の愛護デー', '10-23': 'モルの日(化学の記念日)', '10-31': 'ハロウィン',
    '11-1': '犬の日', '11-3': '文化の日', '11-7': 'マリー・キュリーの誕生日', '11-15': '七五三', '11-22': 'いい夫婦の日', '11-23': '勤労感謝の日',
    '12-12': '漢字の日', '12-24': 'クリスマスイブ', '12-25': 'クリスマス', '12-31': '大晦日'
  };
  const MONTHLY = { 22: 'ショートケーキの日', 29: '肉の日' };   // 毎月の日（上の個別日が優先）

  /* ─────────── ヒント（メインのナビが話す） ─────────── */
  const SAVE_LINES = [
    { id: 'save1', mood: 'smile',    text: 'ゲームは基本的に自動保存されるけど、心配な時は念のため、ホーム🏠からデータセーブをしておいてね。' },
    { id: 'save2', mood: 'surprise', text: '機種変更やブラウザのデータを消す前には、ホーム🏠からデータセーブを忘れずにね。' }
  ];
  // sym を指定したセリフはそのキャラが話す（図鑑関連はツリウム）。cheer(歓喜)は表示時に半分ほど通常顔へ置き換わる
  const TIPS = [
    { id: 'furniture', mood: 'normal', text: '貯まったマイルで、お部屋の家具が買えるよ🛋️ 好きな家具で、自分だけの空間をつくってね。' },
    { id: 'volume',    mood: 'smile',  text: 'ホームの「音楽」タブで、ゲーム全体の音量を調節できるよ🎵 聴きやすい音量にしてね。' },
    { id: 'factory',   mood: 'cheer',  text: '工場ではじめて製品づくりに成功すると、エピソードイベントが見られるよ📖 楽しみにしていてね。' },
    { id: 'zukan',     mood: 'normal', sym: 'Tm', text: '見つけたきれいな鉱物は、図鑑に収録されます…。コンプリートを目指してみてください…。' },
    { id: 'secret',    mood: 'normal', sym: 'Tm', text: '実は…掘削では手に入らない「きれいな鉱物」も、あるみたいなんです…。どこかで出会えるかも…。' }
  ];

  /* ─────────── レベル50の予告（50未満の人にだけ出る。中身はぼかして好奇心をあおる） ─────────── */
  const getLevel = () => { try { return (JSON.parse(localStorage.getItem('rareEarthGameState')) || {}).level || 1; } catch (e) { return 1; } };
  function tipsNow() {
    const lv = getLevel(), r = TIPS.slice();
    if (lv < 50) {
      r.push({ id: 'lv50a', mood: 'think', text: 'このゲームはレベル50になると、色んなことが起きるそうなんだよ…。何が起きるかは、ひみつ。' });
      r.push({ id: 'lv50b', mood: 'think', text: 'レベル50になると、遠い海の上で、なにかが動き出すとか…。ぼくも気になるんだ…。' });
      r.push({ id: 'lv50c', mood: 'think', text: 'レベル50になると、世界のいろんな国と、やりとりができるようになるらしいよ…。' });
      if (lv >= 40) r.push({ id: 'lv50near', mood: 'think', text: `レベル50まで、あと${50 - lv}…。そのとき、色んなことが起きるそうなんだよ…。` });
    }
    return r;
  }

  /* ─────────── 内部状態 ─────────── */
  let els = null, queue = [], pending = [], extra = [], bag = [], built = false;
  let lastId = '', lastGuest = '', token = 0, typeT = null, dailySym = null;

  const rand = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const ymd = d => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const getSt = () => { try { return JSON.parse(localStorage.getItem('naviState')) || {}; } catch (e) { return {}; } };
  const putSt = s => { try { localStorage.setItem('naviState', JSON.stringify(s)); } catch (e) {} };

  /* ─────────── 画像（.png / .png.png / chara0_記号.png の順に探す） ─────────── */
  const imgCache = {};
  function imgBase(sym, mood) {
    const m = CFG.IMG[sym];
    return m ? (m[mood] || m.normal) : 'chara0_' + sym;
  }
  function resolveImg(sym, mood) {
    const base = CFG.IMG_DIR + imgBase(sym, mood);
    if (imgCache[base]) return imgCache[base];
    const cands = [base + '.png', base + '.png.png'];
    const fb = CFG.IMG_DIR + 'chara0_' + sym + '.png';
    if (!cands.includes(fb)) cands.push(fb);
    imgCache[base] = new Promise(res => {
      let i = 0;
      const tryNext = () => {
        if (i >= cands.length) return res(null);
        const im = new Image(); let done = false;
        const fin = ok => { if (done) return; done = true; ok ? res(cands[i]) : (i++, tryNext()); };
        im.onload = () => fin(true); im.onerror = () => fin(false);
        setTimeout(() => fin(false), 4000);
        im.src = cands[i];
      };
      tryNext();
    });
    return imgCache[base];
  }

  /* ─────────── セリフの組み立て ─────────── */
  function annivLabel(d) { return ANNIV[(d.getMonth() + 1) + '-' + d.getDate()] || MONTHLY[d.getDate()] || null; }
  function dailyLine(sym) {
    const d = new Date(), h = d.getHours();
    const hello = (h >= 5 && h < 11) ? 'おはよう' : (h >= 11 && h < 18) ? 'こんにちは' : 'こんばんは';
    const label = annivLabel(d);
    const date = `${d.getMonth() + 1}月${d.getDate()}日`;
    const text = label ? `${hello}！今日は${date}、${label}だよ！` : `${hello}！今日は${date}。今日もいっしょにレアアースを探そう！`;
    return { id: 'daily', sym, mood: 'normal', text, tag: '今日の案内役：' + NAME[sym] };
  }
  function factLine(sym) { return { id: 'fact_' + sym, sym, mood: 'normal', text: rand(MAPLINES[sym]), tag: (sym === CFG.MAIN ? '' : 'ゲスト：') + NAME[sym] }; }
  function saveLine(s) { return Object.assign({ sym: CFG.MAIN }, SAVE_LINES[(s.saveCount | 0) % SAVE_LINES.length]); }

  function build() {
    if (built) return; built = true;
    const s = getSt(), t = ymd();
    if (s.daily !== t) {                       // その日の最初のプレイ：今日の案内役がランダム登場
      dailySym = rand(CFG.CHARAS);
      s.daily = t; putSt(s);
      queue.push(dailyLine(dailySym));
    }
    if ((s.saveCount | 0) < CFG.SAVE_EARLY_COUNT || s.saveDate !== t) queue.push(saveLine(s));   // セーブ案内
    const lv = getLevel();
    if (lv >= 50 && lv <= 55 && !s.lv50) queue.push({ id: 'lv50done', sym: CFG.MAIN, mood: 'cheer', text: 'レベル50、おめでとう。ここから、色んなことが動き出すよ。' });
    if (dailySym && MAPLINES[dailySym]) queue.push(factLine(dailySym));   // 今日の案内役のひとこと
    queue.push(...pending); pending = [];
  }

  function draw() {
    if (Math.random() < CFG.GUEST_RATE) {      // たまにゲストキャラ
      const pool = CFG.CHARAS.filter(k => k !== CFG.MAIN && k !== lastGuest && MAPLINES[k]);
      if (pool.length) {
        const g = rand(pool); lastGuest = g;
        const l = factLine(g); l.guest = true; return l;
      }
    }
    if (!bag.length) {
      bag = shuffle(tipsNow().concat(extra).map(x => Object.assign({ sym: CFG.MAIN }, x)));
      if (bag.length > 1 && bag[0].id === lastId) bag.push(bag.shift());
    }
    return bag.shift();
  }

  /* ─────────── 表示 ─────────── */
  function ensureBubble() {
    const b = els.bubble;
    if (!b.querySelector('.navi-text')) {
      b.innerHTML = '<span class="navi-name"></span><span class="navi-text"><span class="navi-shown"></span><span class="navi-rest"></span></span>';
    }
    return { name: b.querySelector('.navi-name'), shown: b.querySelector('.navi-shown'), rest: b.querySelector('.navi-rest') };
  }
  function type(parts, text) {
    clearInterval(typeT);
    const chars = Array.from(text); let i = 0;
    parts.shown.textContent = ''; parts.rest.textContent = text;
    typeT = setInterval(() => {
      i += 2;
      parts.shown.textContent = chars.slice(0, i).join('');
      parts.rest.textContent = chars.slice(i).join('');
      if (i >= chars.length) clearInterval(typeT);
    }, CFG.TYPE_MS);
  }
  async function show(line) {
    if (!els || !line) return;
    const my = ++token;
    lastId = line.id || '';
    const s = getSt();
    if (/^save/.test(line.id || '')) { s.saveCount = (s.saveCount | 0) + 1; s.saveDate = ymd(); putSt(s); }
    if (line.id === 'lv50done') { s.lv50 = 1; putSt(s); }
    if (line.guest) { s.guests = s.guests || {}; s.guests[line.sym] = (s.guests[line.sym] | 0) + 1; putSt(s); }

    const parts = ensureBubble();
    const nm = NAME[line.sym] || '';
    let mood = line.mood;
    if (mood === 'cheer' && line.sym === CFG.MAIN && Math.random() < 0.5) mood = 'normal';   // 歓喜はたまに
    line = Object.assign({}, line, { mood, text: line.text.replace(/白雲鄂博(?!（バイユンオボ)/g, '白雲鄂博（バイユンオボ）') });
    parts.name.textContent = line.tag !== undefined ? line.tag : (line.guest ? 'ゲスト：' + nm : nm);
    parts.name.classList.toggle('guest', !!line.guest || (line.sym !== CFG.MAIN));
    const len = Array.from(line.text).length;
    els.bubble.style.fontSize = len > 80 ? '.7rem' : len > 52 ? '.76rem' : '';
    type(parts, line.text);

    const url = await resolveImg(line.sym, line.mood);
    if (my !== token) return;
    const im = els.img;
    if (url) { im.src = url; im.style.visibility = ''; } else { im.style.visibility = 'hidden'; }
    im.classList.remove('m-cheer', 'm-surprise', 'm-think', 'm-guest');
    void im.offsetWidth;
    im.classList.add(line.guest || line.sym !== CFG.MAIN ? 'm-guest' : 'm-' + (line.mood || 'normal'));
  }

  /* ─────────── 公開API ─────────── */
  function next() { if (!els) return; build(); show(queue.length ? queue.shift() : draw()); }
  function addLine(l) {
    if (!l || !l.text) return;
    l = Object.assign({ sym: CFG.MAIN, mood: 'normal' }, l);
    if (l.priority) { built ? queue.push(l) : pending.push(l); }
    else if (!extra.some(x => x.id && x.id === l.id)) extra.push(l);
  }
  function attach(o) {
    const g = x => (typeof x === 'string' ? document.getElementById(x) : x);
    els = { box: g(o.box), img: g(o.img), bubble: g(o.bubble) };
    if (!els.img || !els.bubble) { els = null; return; }
    els.img.classList.add('navi-img');
    els.img.addEventListener('click', () => next());          // キャラをタップで次のセリフ
    Object.keys(CFG.IMG.Y).forEach(m => resolveImg('Y', m));   // イットリウムの表情を先読み
    next();
  }

  /* ─────────── 見た目（CSSを自動追加） ─────────── */
  const css = `
    .navi-img{height:100%;max-height:6.2rem;width:auto;max-width:34%;object-fit:contain;flex-shrink:0;cursor:pointer;
      border:none;border-radius:0;background:none;-webkit-tap-highlight-color:transparent;transform-origin:50% 100%;
      filter:drop-shadow(0 2px 4px rgba(0,0,0,.5));animation:naviBob 2.8s ease-in-out infinite}
    .navi-img:active{transform:scale(.94)}
    .navi-img.m-cheer{animation:naviJump .6s ease-out,naviBob 2.8s ease-in-out .6s infinite}
    .navi-img.m-surprise{animation:naviShake .5s ease-out,naviBob 2.8s ease-in-out .5s infinite}
    .navi-img.m-think{animation:naviSway 1.2s ease-in-out 2,naviBob 2.8s ease-in-out 2.4s infinite}
    .navi-img.m-guest{animation:naviPop .5s cubic-bezier(.2,1.4,.4,1),naviBob 2.8s ease-in-out .5s infinite}
    @keyframes naviBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4%)}}
    @keyframes naviJump{0%{transform:translateY(0)}30%{transform:translateY(-14%)}60%{transform:translateY(0) scale(1.05,.94)}100%{transform:translateY(0)}}
    @keyframes naviShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-5%)}40%{transform:translateX(5%)}60%{transform:translateX(-3%)}80%{transform:translateX(3%)}}
    @keyframes naviSway{0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg)}}
    @keyframes naviPop{0%{transform:scale(.5);opacity:0}70%{transform:scale(1.1);opacity:1}100%{transform:scale(1)}}
    .navi-name{display:block;font-size:.62rem;font-weight:bold;color:#0f7f8a;margin-bottom:.1rem}
    .navi-name.guest{color:#c25b00}
    .navi-name:empty{display:none}
    .navi-rest{visibility:hidden}
    @media (prefers-reduced-motion:reduce){.navi-img,.navi-img[class]{animation:none}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  window.Navi = { attach, next, addLine, config: CFG };
})();
