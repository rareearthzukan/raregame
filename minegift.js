/*
 * minegift.js ── 採掘エリアに通った回数のごほうび（家具）
 *
 * ・「マップでそのエリアへ移動した回数」（5・15・25・35・45回）ごとに、現地の人から家具がもらえる
 * ・回数は areaconfig.js が、mine.html に「マップから到着した」ときだけ数える（再読み込み・戻るでは数えない）
 *     → gameState.tripCount[エリアID]  ／ もらった段階 → gameState.mineGifts[エリアID]（[0,1,2…]）
 * ・ポップアップは mine.html の中に出る（mine.html は変更なし）。受け取った家具は home.html の「📦配置」に入る
 * ・家具の絵は kagu_<ID>.png（無いときは絵文字で表示）。home.html が MG.ITEMS を家具として登録する
 * ・品物や台詞を直すときは、このファイルの AREAS を編集するだけで済みます
 */
(function (global) {
  'use strict';
  const SAVE_KEY = 'rareEarthGameState';
  const TIERS = [5, 15, 25, 35, 45];          // 到着回数のしきい値

  // 品物：名前・絵文字・大きさ(%)・置く高さ(y)・居心地
  const ITEMS = {
    // マウンテンパス（アメリカ）
    us_ojmachine: { name: 'オレンジジュースマシン', emoji: '🍊', size: 24, y: 90, bonus: 0.4 },
    us_treadmill: { name: 'ランニングマシン', emoji: '🏃', size: 34, y: 90, bonus: 0.5 },
    us_latpull: { name: 'ラットプルダウンマシン', emoji: '🏋️', size: 30, y: 90, bonus: 0.5 },
    us_legpress: { name: 'レッグプレスマシン', emoji: '🦵', size: 32, y: 90, bonus: 0.5 },
    us_diner: { name: 'ダイナーのテーブルと椅子', emoji: '🍔', size: 40, y: 92, bonus: 0.7 },
    us_powerrack: { name: 'パワーラック（ベンチ付き）', emoji: '💪', size: 36, y: 90, bonus: 0.7 },
    // 白雲鄂博
    cn_cushion: { name: '刺繍のクッション', emoji: '🧶', size: 14, y: 90, bonus: 0.2 },
    cn_morinkhuur: { name: '馬頭琴', emoji: '🎻', size: 16, y: 80, bonus: 0.3 },
    cn_teaset: { name: '乳茶のティーセット', emoji: '🍵', size: 18, y: 88, bonus: 0.3 },
    cn_table: { name: 'おもてなしのテーブル', emoji: '🟥', size: 40, y: 95, bonus: 0.5 },
    cn_ger: { name: 'ゲル風のテント', emoji: '⛺', size: 46, y: 88, bonus: 0.8 },
    // マウント・ウェルド
    au_sea: { name: '珊瑚の海とウミガメの写真', emoji: '🍖', size: 24, y: 90, bonus: 0.3 },
    au_boomerang: { name: 'ブーメランの壁飾り', emoji: '🪃', size: 18, y: 45, bonus: 0.3 },
    au_watertank: { name: 'アウトバックの水タンク', emoji: '🛢️', size: 22, y: 88, bonus: 0.3 },
    au_eucalyptus: { name: 'ユーカリの鉢', emoji: '🌿', size: 16, y: 90, bonus: 0.4 },
    au_opera: { name: 'オペラハウスのミニチュア', emoji: '🗼', size: 36, y: 88, bonus: 0.8 },
    // ミャンマー
    mm_lamp: { name: '竹の灯り', emoji: '🏮', size: 14, y: 70, bonus: 0.3 },
    mm_cushion: { name: 'ロンジー柄のクッション', emoji: '🟪', size: 14, y: 90, bonus: 0.2 },
    mm_teabox: { name: '茶葉の保存箱', emoji: '📦', size: 16, y: 88, bonus: 0.3 },
    mm_bench: { name: '竹の長椅子', emoji: '🪑', size: 30, y: 90, bonus: 0.4 },
    mm_chanoma: { name: 'ミャンマー式お茶の間', emoji: '🍵', size: 44, y: 88, bonus: 0.8 },
    // アフリカ新興鉱床
    af_basket: { name: 'フルーツ屋台', emoji: '🍌', size: 16, y: 90, bonus: 0.2 },
    af_rug: { name: '織物のラグ', emoji: '🧶', size: 34, y: 95, bonus: 0.4 },
    af_telescope: { name: '象の置物', emoji: '🐘', size: 22, y: 88, bonus: 0.4 },
    af_drum: { name: '太鼓のオブジェ', emoji: '🥁', size: 18, y: 90, bonus: 0.3 },
    af_tower: { name: 'サバンナの展望台', emoji: '🗼', size: 40, y: 88, bonus: 0.8 },
    // 南太平洋
    pf_coconut: { name: 'ココナッツドリンクスタンド', emoji: '🥥', size: 28, y: 88, bonus: 0.4 },
    pf_surfboard: { name: 'サーフボード', emoji: '🏄', size: 18, y: 85, bonus: 0.3 },
    pf_tapa: { name: '貝殻のランプ', emoji: '🐚', size: 34, y: 95, bonus: 0.4 },
    pf_canoe: { name: 'アウトリガーカヌー', emoji: '🛶', size: 40, y: 92, bonus: 0.5 },
    pf_bungalow: { name: '水上コテージ', emoji: '🏝️', size: 48, y: 88, bonus: 0.9 },
    // グリーンランド
    gl_stove: { name: '薪ストーブ', emoji: '🔥', size: 24, y: 90, bonus: 0.4 },
    gl_rug: { name: 'ふわふわラグ', emoji: '🧶', size: 34, y: 95, bonus: 0.4 },
    gl_aurora: { name: 'オーロラのランプ', emoji: '🌌', size: 16, y: 70, bonus: 0.4 },
    gl_sled: { name: '犬ぞりのオブジェ', emoji: '🛷', size: 32, y: 90, bonus: 0.4 },
    gl_chandelier: { name: '氷河ガラスのシャンデリア', emoji: '🧊', size: 26, y: 35, bonus: 0.9 },
    // 南鳥島沖
    ok_buoy: { name: '観測ブイのランプ', emoji: '🛟', size: 16, y: 80, bonus: 0.3 },
    ok_aquarium: { name: '深海生物の水槽', emoji: '🐙', size: 30, y: 88, bonus: 0.5 },
    ok_sub: { name: '南国カクテル', emoji: '🚢', size: 24, y: 88, bonus: 0.4 },
    ok_table: { name: '船の舵のテーブル', emoji: '🧭', size: 30, y: 90, bonus: 0.5 },
    ok_station: { name: 'オリジナルウォーターグローブ', emoji: '🛰️', size: 44, y: 88, bonus: 0.9 }
  };

  // 台詞：[5, 15, 25, 35, 45] 回目。未指定の段階は、共通の台詞を使う
  const LINES = [
    'いつもお疲れさま！ よかったら、これを持っていきな！',
    '君、最近よく見かけるね。これを持っていきなさい。',
    'すっかり常連だね！ 今日はこれをあげよう。',
    'ここまで通ってくれる人は、めずらしいよ。とっておきをあげよう。',
    '君はもう、この土地の仲間だ。記念に、特別なものを受け取ってくれ。'
  ];
  // エリア：スタッフの名前・絵文字・各段階の品物（IDの配列）・台詞（任意）
  const AREAS = {
    america: { staff: '現地スタッフ', face: '👷', tiers: [['us_ojmachine'], ['us_treadmill'], ['us_latpull'], ['us_legpress'], ['us_diner', 'us_powerrack']],
      lines: ['いつもお疲れさま！ これ、うちの自慢のオレンジジュースマシンだ。持っていきな！', '君、最近よく見かけるね。これを持っていきなさい。体も大事にな！', null, null,
        '君はもう、町の仲間だ！ 記念に、ダイナーの席ととっておきのマシンを贈るよ。'] },
    baiyun: { staff: '鉱山のおじさん', face: '🧑‍🔧', tiers: [['cn_cushion'], ['cn_morinkhuur'], ['cn_teaset'], ['cn_table'], ['cn_ger']] },
    mount: { staff: 'ベテラン作業員', face: '👷', tiers: [['au_sea'], ['au_boomerang'], ['au_watertank'], ['au_eucalyptus'], ['au_opera']] },
    myanmar: { staff: '村の人', face: '🧑‍🌾', tiers: [['mm_lamp'], ['mm_cushion'], ['mm_teabox'], ['mm_bench'], ['mm_pavilion']] },
    africa: { staff: '地元の人', face: '🧑‍🌾', tiers: [['af_basket'], ['af_rug'], ['af_telescope'], ['af_drum'], ['af_tower']] },
    tahiti: { staff: '島の人', face: '🌺', tiers: [['pf_coconut'], ['pf_surfboard'], ['pf_tapa'], ['pf_canoe'], ['pf_bungalow']] },
    greenland: { staff: '地元の人', face: '🧣', tiers: [['gl_stove'], ['gl_rug'], ['gl_aurora'], ['gl_sled'], ['gl_chandelier']] },
    okinotori: { staff: '観測所のスタッフ', face: '🧑‍🔬', tiers: [['ok_buoy'], ['ok_aquarium'], ['ok_sub'], ['ok_table'], ['ok_station']] }
  };

  const areaName = (id) => { try { return (global.RE && global.RE.AREAS[id] && global.RE.AREAS[id].name) || id; } catch (e) { return id; } };
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function persist(gs) { try { localStorage.setItem(SAVE_KEY, JSON.stringify(gs)); } catch (e) { /* noop */ } }
  // その段階の品物ID（ITEMS に無いIDは警告を出して飛ばす。IDのつづりまちがいで、ポップアップが出なくなるのを防ぐ）
  function idsOf(p) {
    return AREAS[p.area].tiers[p.tier].filter(id => {
      if (ITEMS[id]) return true;
      try { console.warn('minegift: ITEMS に無い品物ID →', id, '（' + p.area + ' の ' + TIERS[p.tier] + '回目）'); } catch (e) { /* noop */ }
      return false;
    });
  }
  // まだ受け取っていない段階（回数が足りているもの）
  function pending(gs) {
    const out = [], trips = gs.tripCount || {}, got = gs.mineGifts || {};
    Object.keys(AREAS).forEach(a => TIERS.forEach((n, i) => {
      if ((trips[a] || 0) >= n && !(got[a] || []).includes(i) && idsOf({ area: a, tier: i }).length) out.push({ area: a, tier: i });
    }));
    return out;
  }
  function grant(gs, p) {
    const ids = idsOf(p);
    gs.homeFurnishings = Array.isArray(gs.homeFurnishings) ? gs.homeFurnishings : [];
    gs.newFurn = Array.isArray(gs.newFurn) ? gs.newFurn : [];
    ids.forEach(id => { if (!gs.homeFurnishings.includes(id)) { gs.homeFurnishings.push(id); gs.newFurn.push(id); } });
    gs.mineGifts = gs.mineGifts || {};
    gs.mineGifts[p.area] = (gs.mineGifts[p.area] || []).concat(p.tier);
    persist(gs);
  }

  // ───── ポップアップ（mine.html の上に出す。画面の色は、暗い背景＋クリーム色の手紙）─────
  function ensureStyle() {
    if (document.getElementById('mg-style')) return;
    const st = document.createElement('style'); st.id = 'mg-style';
    st.textContent = '#mg-ov{position:fixed;inset:0;background:rgba(5,10,25,.75);z-index:9500;display:flex;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif}' +
      '#mg-card{background:#fdfbf7;color:#1e293b;border:3px solid #d97706;border-radius:16px;padding:14px;width:100%;max-width:340px;max-height:92vh;overflow:auto;text-align:center;animation:mgIn .4s ease-out;box-shadow:0 10px 30px rgba(0,0,0,.5)}' +
      '@keyframes mgIn{0%{transform:translateY(60px) scale(.94);opacity:0}100%{transform:none;opacity:1}}' +
      '#mg-card .tag{display:inline-block;background:#d97706;color:#fff;font-size:11px;font-weight:bold;border-radius:10px;padding:2px 10px}' +
      '#mg-card .row{display:flex;gap:8px;align-items:flex-start;text-align:left;margin:10px 0}' +
      '#mg-card .face{width:44px;height:44px;border-radius:50%;border:2px solid #d97706;background:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0}' +
      '#mg-card .nm{font-size:10px;font-weight:bold;color:#92400e;margin-bottom:2px}' +
      '#mg-card .bub{font-size:13.5px;line-height:1.6;font-weight:bold;color:#78350f;background:#fffbeb;border:1px solid #fde68a;padding:8px 10px;border-radius:3px 14px 14px 14px}' +
      '#mg-card .gifts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}' +
      '#mg-card .gift{flex:1;min-width:110px;max-width:150px;background:#fff8e1;border:2px solid #f59e0b;border-radius:12px;padding:6px 4px}' +
      '#mg-card .pic{height:84px;position:relative;display:flex;align-items:center;justify-content:center;font-size:44px}' +
      '#mg-card .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}' +
      '#mg-card .gname{font-size:12px;font-weight:900;margin-top:2px}' +
      '#mg-card .sub{font-size:11px;color:#6b5a2f;margin:4px 0}' +
      '#mg-ok{width:100%;min-height:44px;border:none;border-radius:12px;background:linear-gradient(180deg,#fbbf24,#f59e0b);color:#3b2a00;font-weight:900;font-size:15px;cursor:pointer;font-family:inherit;margin-top:6px}';
    document.head.appendChild(st);
  }
  function popup(gs, p, done) {
    ensureStyle();
    const a = AREAS[p.area], n = TIERS[p.tier], ids = idsOf(p);
    const line = (a.lines && a.lines[p.tier]) || LINES[p.tier];
    const gifts = ids.map(id => { const it = ITEMS[id]; return `<div class="gift"><div class="pic"><img src="kagu_${id}.png" alt="${esc(it.name)}" onerror="this.style.visibility='hidden'"></div><div class="gname">${esc(it.name)}</div></div>`; }).join('');
    const ov = document.createElement('div'); ov.id = 'mg-ov';
    ov.innerHTML = `<div id="mg-card"><span class="tag">⛏️ ${esc(areaName(p.area))} ${n}回目の到着</span>
      <div class="row"><div class="face">${a.face}</div><div><div class="nm">${esc(a.staff)}</div><div class="bub">${esc(line)}</div></div></div>
      <div class="gifts">${gifts}</div><div class="sub">おへやの「📦配置」から かざれるよ</div><button id="mg-ok">ありがとう！ もらう</button></div>`;
    document.body.appendChild(ov);
    document.getElementById('mg-ok').onclick = () => { grant(gs, p); ov.remove(); setTimeout(done, 250); };
  }
  function run(gs) {
    const q = pending(gs);
    const next = () => { const p = q.shift(); if (p) { try { popup(gs, p, next); } catch (e) { console.error('minegift popup', e); next(); } } };
    if (q.length) next();
  }
  // RE.AREAS の短い待ち：ほかのお知らせ（レベルアップの案内）が出ているあいだは、あとで出す
  function check(gs) {
    if (!pending(gs).length) return;
    const go = (tries) => {
      if (document.querySelector('.re-lu-ov') && tries < 20) { setTimeout(() => go(tries + 1), 800); return; }
      run(gs);
    };
    go(0);
  }

  global.MG = { ITEMS: ITEMS, AREAS: AREAS, TIERS: TIERS, pending: pending, check: check };
})(window);
