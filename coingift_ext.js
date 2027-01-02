// 17元素メダルセットのLv2〜Lv5（coingift.js の後に読み込む）
(function () {
  var CG = window.CG;
  if (!CG) return;
  var KEYS = ['Sc','Y','La','Ce','Pr','Nd','Pm','Sm','Eu','Gd','Tb','Dy','Ho','Er','Tm','Yb','Lu'];
  // いまある「17種類を1枚ずつ」のセット（Lv1）
  var base = CG.SETS.find(function (s) { return s.keys.length === 17 && !s.collect && (s.need || 1) === 1; });
  CG.ITEMS.gold_globe = { name: '黄金製の地球儀', emoji: '🌐', bonus: 3, size: 28, y: 88 };
  CG.ITEMS.prism_tower = { name: '17元素プリズム・クリスタルタワー', emoji: '💎', bonus: 4, size: 28, y: 88 };
  CG.ITEMS.world_holotable = { name: '世界鉱床ホログラム・マップテーブル', emoji: '🗺️', bonus: 5, size: 40, y: 90 };
  var prev = base && base.id, grp = base ? base.grp : '17元素コンプリート';
  function add(lv, name, reward, extra) {
    var set = { id: 'all17_lv' + lv, name: name, grp: grp, keys: KEYS, need: lv, reward: reward, requires: prev };
    for (var k in extra) set[k] = extra[k];
    CG.SETS.push(set);
    prev = set.id;
  }
  add(2, '17元素 Lv2（各2枚）', [], { label: '屋外テイスト3種（海上・海底・鉱山）', where: 'ホームの「🎨テイスト」で選べるよ！' });
  add(3, '17元素 Lv3（各3枚）', ['gold_globe']);
  add(4, '17元素 Lv4（各4枚）', ['prism_tower']);
  add(5, '17元素 Lv5（各5枚）', ['world_holotable']);
})();
