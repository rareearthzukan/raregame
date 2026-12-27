/*
 * coingift.js ── 元素メダルのごほうび家具・セット・交換レートの定義（seisei.html と home.html が読み込む）
 * 家具の絵は kagu_<ID>.png（例: kagu_cg_nightlight.png）を置くと表示されます（無いあいだは絵文字）。
 * 数値（bonus 居心地ボーナス / size 大きさ / y 置く高さ）は home.html の他の家具を見ながら調整してください。
 */
(function (g) {
  'use strict';

  // ───── かけらの価値と交換コスト（段階は areaconfig.js の出現率にあわせています）─────
  //   ふつう : 軽レアアース6種（全体抽選で重み×3）
  //   レア   : 重レアアースのうち、どこかの産地で「出やすい元素」になっているもの
  //   超レア : どの産地でも出やすい元素になっていない Pm・Tm（南鳥島でしか出やすくならない）
  //   かぶったメダル1枚 = dup 個のかけら ／ 好きなメダル1枚と交換 = (その元素の dup) × 3 個
  const TIERS = [
    { id: 'common', name: 'ふつう', stars: 1, dup: 1, keys: ['La', 'Ce', 'Pr', 'Nd', 'Sm', 'Sc'] },
    { id: 'rare',   name: 'レア',   stars: 2, dup: 2, keys: ['Y', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Yb', 'Lu'] },
    { id: 'ultra',  name: '超レア', stars: 3, dup: 4, keys: ['Pm', 'Tm'] }
  ];

  // ───── ごほうび家具 ─────
  const ITEMS = {
    // 3種セット
    cg_nightlight: { name: '屋外工事現場用の夜間ライト',     emoji: '🚧', bonus: 0.3, size: 14, y: 86 },
    cg_magtable:   { name: '磁気浮上フローティングテーブル',   emoji: '🧲', bonus: 0.3, size: 26, y: 90 },
    cg_starlamp:   { name: '星型の光が浮かぶアンティークランプ', emoji: '🌟', bonus: 0.4, size: 14, y: 86 },
    cg_atomsofa:   { name: '原子マーク入りのふかふかソファ', emoji: '⚛️', bonus: 0.5, size: 32, y: 90 },
    cg_floatsofa:  { name: '浮遊型カプセルソファ',           emoji: '🛸', bonus: 0.6, size: 30, y: 88 },
    cg_flowerarch: { name: '花いっぱいのガーデンアーチ',     emoji: '🌸', bonus: 0.5, size: 40, y: 90 },
    // 4〜5種セット
    cg_crystalbed: { name: '七色に輝くクリスタル花壇',       emoji: '💎', bonus: 0.6, size: 34, y: 90 },
    cg_swing:      { name: 'つる植物に囲まれた大型ブランコ', emoji: '🌿', bonus: 0.7, size: 44, y: 90 },
    cg_dome:       { name: 'ガラスドームのガーデン東屋',     emoji: '🏛️', bonus: 0.8, size: 46, y: 90 },
    cg_pond:       { name: '滝のある小さな池と木製橋',       emoji: '⛲', bonus: 0.8, size: 50, y: 90 },
    cg_cafe:       { name: '南国風の屋外カフェテラス',       emoji: '🍹', bonus: 0.8, size: 46, y: 90 },
    cg_rov:        { name: '水中無人探査機',                 emoji: '🤿', bonus: 0.7, size: 24, y: 88 },
    cg_mudsep:     { name: '解泥装置',                       emoji: '🧪', bonus: 0.8, size: 36, y: 90 },
    // ミッシュメタルチーム（La・Ce・Pr・Nd を各◯枚）＝重機
    cg_loader:     { name: 'ホイールローダー',               emoji: '🚜', bonus: 0.4, size: 40, y: 90 },
    cg_excavator:  { name: '油圧ショベル',                   emoji: '🏗️', bonus: 0.5, size: 46, y: 90 },
    cg_bulldozer:  { name: '鉱山用ブルドーザー',             emoji: '🚧', bonus: 0.6, size: 50, y: 90 },
    cg_crusher:    { name: '破砕機',                         emoji: '⚙️', bonus: 0.7, size: 44, y: 90 },
    cg_tbm:        { name: 'トンネル掘削機（マイニングTBM）', emoji: '🕳️', bonus: 0.9, size: 56, y: 90 },
    cg_dumptruck:  { name: '超大型ダンプトラック',           emoji: '🚛', bonus: 1.0, size: 60, y: 90 },
    // 大型セット
    cg_rainbowgarden: { name: '巨大レインボー鉱石ガーデン',   emoji: '🌈', bonus: 1.0, size: 52, y: 90 },
    cg_panel_light:   { name: '軽レアアースキャラパネル',     emoji: '🖼️', bonus: 0.5, size: 22, y: 40 },
    cg_panel_light2:  { name: '軽レアアースキャラパネル（色違い）',     emoji: '🖼️', bonus: 0.5, size: 22, y: 40 },
    cg_drillship:     { name: '掘削船',                       emoji: '🚢', bonus: 1.0, size: 60, y: 90 },
    cg_panel_heavy:   { name: '重レアアースキャラパネル',     emoji: '🖼️', bonus: 0.6, size: 22, y: 40 },
    cg_panel_heavy2:  { name: '重レアアースキャラパネル（色違い）',     emoji: '🖼️', bonus: 0.6, size: 22, y: 40 },
    cg_deepship:      { name: '地球深部探査船',               emoji: '🛳️', bonus: 1.2, size: 64, y: 90 }
  };

  // ───── セット ─────
  //   keys の元素のメダルを、プレイヤーがケースに各 need 枚はめて「完成」させる（はめたメダルは消費される。大型セットも同じ）
  //   requires      : そのセットを完成させるまで、このセットは開かない（ミッシュメタルのLv順）
  //   collect: true : （今は使っていません）メダルを消費せず、手に入れたことがある元素で自動的に点灯させたいときに付ける
  const MISCH = ['La', 'Ce', 'Pr', 'Nd'];
  const HEAVY = ['Y', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu'];
  const LIGHT = ['La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu'];
  const ALL17 = ['Y', 'La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu', 'Sc'];
  // コインケース画面に出す注意書き（軽・重の大型セット用）
  const NOTE_CLASS = '◎このゲームでの分類です（Scは別枠）。どこまでを軽・中・重にするかは、資料によって少し異なります。';
  const SETS = [
    // ── 3種セット（はじめの目標）──
    { grp: '3種セット', id: 's_nightlight', name: '夜間ライトセット（街灯の仲間）',     keys: ['Sc', 'Dy', 'Ho'], reward: ['cg_nightlight'] },
    { grp: '3種セット', id: 's_planetlamp', name: '浮上テーブルセット（蛍光体の仲間）', keys: ['Eu', 'Tb', 'Y'],  reward: ['cg_magtable'] },
    { grp: '3種セット', id: 's_starlamp',   name: '星のランプセット（色ガラスの仲間）', keys: ['Ce', 'Pr', 'Nd'], reward: ['cg_starlamp'] },
    { grp: '3種セット', id: 's_atomsofa',   name: '原子ソファセット（第3族の仲間）',    keys: ['Sc', 'Y', 'La'],  reward: ['cg_atomsofa'] },
    { grp: '3種セット', id: 's_floatsofa',  name: '浮遊ソファセット（磁石の仲間）',     keys: ['Nd', 'Dy', 'Sm'], reward: ['cg_floatsofa'] },
    { grp: '3種セット', id: 's_flowerarch', name: 'ガーデンアーチセット',               keys: ['La', 'Ce', 'Sm'], reward: ['cg_flowerarch'] },
    // ── 4〜5種セット ──
    { grp: '4〜5種セット', id: 's_crystalbed', name: 'クリスタル花壇セット（色とりどりの仲間）', keys: ['Pr', 'Nd', 'Er', 'Ho'],        reward: ['cg_crystalbed'] },
    { grp: '4〜5種セット', id: 's_swing',      name: '大型ブランコセット',                       keys: ['Pr', 'Sm', 'Sc', 'Y'],         reward: ['cg_swing'] },
    { grp: '4〜5種セット', id: 's_dome',       name: 'ガラスドーム東屋セット',                   keys: ['Ce', 'La', 'Pr', 'Y'],         reward: ['cg_dome'] },
    { grp: '4〜5種セット', id: 's_pond',       name: '池と木製橋セット',                         keys: ['Y', 'Gd', 'Sm', 'Er'],         reward: ['cg_pond'] },
    { grp: '4〜5種セット', id: 's_cafe',       name: '南国カフェテラスセット（南太平洋の仲間）', keys: ['Dy', 'Tb', 'Er', 'Yb'],        reward: ['cg_cafe'] },
    { grp: '4〜5種セット', id: 's_rov',        name: '水中無人探査機セット（アフリカの仲間）',   keys: ['Er', 'Yb', 'Lu'],              reward: ['cg_rov'] },
    { grp: '4〜5種セット', id: 's_mudsep',     name: '解泥装置セット（深海の泥の仲間）',         keys: ['Dy', 'Tb', 'Y', 'Eu', 'Gd'],   reward: ['cg_mudsep'] },
    // ── ミッシュメタルチーム（La・Ce・Pr・Nd を各◯枚。重機が1台ずつ増えていく）──
    { grp: 'ミッシュメタルチーム', id: 'm1', name: 'ミッシュメタルチーム Lv1（各1枚）', keys: MISCH, need: 1, reward: ['cg_loader'] },
    { grp: 'ミッシュメタルチーム', id: 'm2', name: 'ミッシュメタルチーム Lv2（各2枚）', keys: MISCH, need: 2, requires: 'm1', reward: ['cg_excavator'] },
    { grp: 'ミッシュメタルチーム', id: 'm3', name: 'ミッシュメタルチーム Lv3（各3枚）', keys: MISCH, need: 3, requires: 'm2', reward: ['cg_bulldozer'] },
    { grp: 'ミッシュメタルチーム', id: 'm4', name: 'ミッシュメタルチーム Lv4（各4枚）', keys: MISCH, need: 4, requires: 'm3', reward: ['cg_crusher'] },
    { grp: 'ミッシュメタルチーム', id: 'm5', name: 'ミッシュメタルチーム Lv5（各5枚）', keys: MISCH, need: 5, requires: 'm4', reward: ['cg_tbm'] },
    { grp: 'ミッシュメタルチーム', id: 'm6', name: 'ミッシュメタルチーム Lv6（各6枚）', keys: MISCH, need: 6, requires: 'm5', reward: ['cg_dumptruck'] },
    // ── 大型セット ──
    { grp: '大型セット', id: 'big_light', name: '軽レアアース 全7種',  keys: LIGHT, reward: ['cg_rainbowgarden', 'cg_panel_light', 'cg_panel_light2'], note: NOTE_CLASS },
    { grp: '大型セット', id: 'big_heavy', name: '重レアアース 全9種', keys: HEAVY, reward: ['cg_drillship', 'cg_panel_heavy', 'cg_panel_heavy2'], note: NOTE_CLASS },
    { grp: '大型セット', id: 'big_all',   name: '17元素 全部',         keys: ALL17, reward: ['cg_deepship'] }
  ];

  g.CG = { TIERS: TIERS, ITEMS: ITEMS, SETS: SETS };
})(window);
