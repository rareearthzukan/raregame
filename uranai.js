/* ============================================================
   uranai.js - イットリウムの「レアアース診断」全画面UI（リニューアル版）
   使い方: メインのHTMLの </script> のあと（</body>の直前）に
           <script src="uranai.js"></script>
   を1行追加するだけ。旧 openGameUranai / calcGameUranai は上書きされます。

   【内容】
   ・診断（12問）… 計算方法は公式サイト（①）と同じ（軸ごとに合計→距離が近い順）
   ・結果画面 … 演出つき。位置相関図・次に近い元素・相性のいい元素つき
   ・図鑑 … 全17キャラの診断結果（性格・アドバイス・相性）を見られる
   ・相関図 … 17キャラの位置を地図で表示（あなたの位置もわかる）
   ・相性診断 … 自分の元素 × 好きな元素 ／ 相性ランキング ／ 公式の運命ペア
   ============================================================ */
(function(){
/* ───────── データ（①のサイトの説明文・座標・相性） ───────── */
const DATA={"EL": [{"k": "Tm", "n": "ツリウム", "e": "🌫", "catch": "必要な時にだけ現れる、幻の救世主", "short": "控えめな実力者。いざという時の決定打。", "long": "あなたは必要なときに力を発揮する、「レアな安定感を持つ、隠れた実力派」です。\n目立たず騒がず、しかし求められた瞬間に完璧な仕事をこなします。その希少な存在感と、決して裏切らない安定した実力は、玄人から高く評価されています。「いざという時の決定打」のような存在です。\n\n【アドバイス】\n「自分なんて」と控えめになりすぎないで。あなたが必要とされる場面は必ず来ます。その時のために、自分の牙を磨き続けておいてください。", "bp": "Yb", "bpr": "言葉のいらない「魂の休息」。お互いの高い能力を認めつつ、無言でも通じ合えるため、過度な気遣いで疲れることなく、本来の力を100%発揮できます。", "c": [-4, -0.5, 2.5, 1], "z": 69}, {"k": "Sc", "n": "スカンジウム", "e": "🧲", "catch": "あらゆる可能性を底上げする、希代の補強材", "short": "信頼で強くする人。土台を支える安定型。", "long": "あなたは「土台を静かに固める、隠れた功労者」。\n派手なパフォーマンスは好まないけれど、あなたが加わるだけで全体の強度が劇的に上がる、土台を支える力があります。\n自分では「当たり前」と思っている日々の努力が、実はチームの崩壊を防いでいます。\n\n【アドバイス】\n無理に目立とうとしなくて大丈夫。あなたの価値は、あなたがいなくなった時に誰もが痛感する「本物の強度」にあります。", "bp": "Nd", "bpr": "あなたは相手にとって、そのポテンシャルを何倍にも引き上げる『価値の増幅器』のような存在。そしてあなた自身にとっても、ネオジムは特別な相手。相手の放つ強力なエネルギーに乗ることで、自分一人では到達できない広い世界へ連れて行ってもらえます。", "c": [-1, 1.5, 2.5, 0.5], "z": 21}, {"k": "Y", "n": "イットリウム", "e": "🧩", "catch": "バラバラの個体をつなぎ止める、世界の接着剤", "short": "場を整えるつなぎ役。天性の調律師。", "long": "あなたは「場の摩擦を消し去る、天性の調律師」。\n個性が強い人たちの間にそっと入り、全体を整える力があります。気づかれにくいけれど、いないと全体が崩れます。\n人の役に立つことに安心を覚えるタイプで、あなたの存在が周囲の潤滑油になっています。\n\n【アドバイス】\n縁の下の力持ちは、一番重い場所。たまには自分の「やりたいこと」を優先して、自分の心のネジも締め直してあげてください。", "bp": "Eu", "bpr": "あなたは、光を鮮やかな虹に変える「プリズム」のような存在。相手が持つ強烈なエネルギーがあなたを通ることで、温かく柔らかな希望の光へと変わります。相手を輝かせることが、巡り巡ってあなた自身の人生を色彩豊かに彩り、 毎日を鮮やかに照らしてくれる。そんな不思議な運命を感じられるパートナーです。", "c": [-0.5, 5.5, -2.5, -0.5], "z": 39}, {"k": "La", "n": "ランタン", "e": "🌞", "catch": "未来を照らす、安定の蓄電池", "short": "場を明るく回すまとめ役。エネルギーの源泉。", "long": "あなたは「自然と人が集まる、エネルギーの源泉」。人をまとめる才能があります。\n前に立つと自然と空気が明るくなり、混沌とした状況もあなたの号令でまとまり始めます。\n責任感が強く、周囲に安心感を与える「太陽」のような存在です。\n\n【アドバイス】\n常に明るく振る舞うことに、時々疲れていませんか？それは責任感が強い証拠です。\nあなたが弱音を吐いても、その安心感は揺らぎません。たまには誰かに甘えてもいいのです。", "bp": "Ce", "bpr": "あなたは、理想の場所へと導く「優しい風」。実務に強い相手がしっかりとした帆を張ってくれるおかげで、あなたは自分らしく軽やかなまま、描いた夢が次々と現実になる喜びを味わえます。 信頼して身を委ねることで、一人では辿り着けなかった景色を一緒に見に行ける関係です。", "c": [4.5, 1, 1.5, -1.5], "z": 57}, {"k": "Ce", "n": "セリウム", "e": "⚙", "catch": "澱みを磨き上げる、完璧な研磨師", "short": "現場を回す実務家。改善のプロ。", "long": "あなたは改善のプロ、「無駄を削ぎ落とし、輝きを引き出す実務家」です。\n効率を何よりも重んじ、停滞している現状を改善することに情熱を燃やします。\n厳しく見られがちですが、それは「もっと良くしたい」という純粋な責任感の表れ。\n\n【アドバイス】\n正論は時に人を突き放します。相手の「感情」という非効率な部分にも少し寄り添うと、あなたの改善案はもっとスムーズに受け入れられます。", "bp": "Pr", "bpr": "あなたは、相手の感性を形にする「名工（マイスター）」。相手の独自の感性にあなたの技術が加わると、世界に一つだけの宝物が生まれます。あなたのこだわりが、誰よりも深く、そして正しく評価される場所。 自分の才能が「本物の価値」として認められる喜びを、存分に味わえる相手です。", "c": [2, -1.5, 1, 4.5], "z": 58}, {"k": "Pr", "n": "プラセオジム", "e": "🎨", "catch": "世界に独自の彩りを与える、孤高の色彩家", "short": "感性の職人。日常に彩りを与える人。", "long": "あなたは「日常に彩りを与えるアーティスト」。\n他の人には見えない微細な「違い」に気づける人。静かだけど、美意識が高く、自分の世界を持っています。\n流行に流されず、自分の「好き」を貫く姿は、密かに周囲の憧れになっています。周囲の\n評価よりも自分自身の“納得”を大切にする、あなたの色は真似できません。\n\n【アドバイス】\n納得できないことに妥協するのは苦痛かもしれません。粉々に砕け散る前に、あなたの「こだわり」を言葉にして伝えると、理解者はもっと増えるはずです。", "bp": "Gd", "bpr": "繊細なあなたの「理解者と盾」。相手の深い優しさが、あなたの独創性を否定せず守ってくれます。安心して自分の世界に没頭できる至福の環境が手に入ります。", "c": [-1, 3, 2.5, -4.5], "z": 59}, {"k": "Nd", "n": "ネオジム", "e": "🧲", "catch": "すべてを惹きつけ、世界を回す最強のエンジン", "short": "動かすリーダー。推進力のエース。", "long": "あなたは、行動力と影響力を持ち「引力で周囲を巻き込む、圧倒的リーダー」。\n止まっていることが最大の苦痛で、常に何かを動かしていたいエネルギーの塊。強さの裏には、負けず嫌い。\nあなたの決断力と推進力は、困難なプロジェクトを成功へと導く強力な磁力になります。最強の磁石として世界を支えるネオジムのようなあなたは“推進力のエース”です。\n\n【アドバイス】\n磁力が強すぎて、ついてこれない人を置いてきぼりにすることも。時々後ろを振り返る余裕を持つと、より大きな組織を動かせるようになります。", "bp": "Dy", "bpr": "信頼の「ブレーキとアクセル」。暴走しがちなあなたを、相手が冷静に支えます。おかげであなたは迷わず全速力で走り続け、最大の戦果を手にできます。", "c": [4, -1, 2.5, 0.5], "z": 60}, {"k": "Pm", "n": "プロメチウム", "e": "🔬", "catch": "闇の中で自ら光る、神秘の探求者", "short": "深く考える人。知の求道者。", "long": "あなたは「静寂の中に独自の光を灯す、知の求道者」。\nどこかミステリアスで、一人の時間を愛する理論派。多弁ではありませんが、その内側には「知の炎」が静かに燃えており、誰もが諦めた難問に一筋の解決策を見出す力があります。\n数は少ないけれど、存在感は濃い、プロメチウムのようなあなたは“研究の光”です。\n\n【アドバイス】\n自分の世界を大切にするあまり、孤独を感じることもあるのでは？あなたが勇気を持って言葉を発することは、迷える周囲にとって「暗闇を切り裂く一筋の希望」になるはずです。", "bp": "Sm", "bpr": "未知の道を切り拓く「未来の灯火」。独特なあなたの世界観を、相手が根気強く理解し、現実へと繋いでくれます。一人で温めていたアイデアが、誰かの毎日を明るく照らす力に変わる。その確かな手応えと喜びを、相手と一緒に分かち合える関係です。", "c": [-3.5, -1.5, 1.5, 2.5], "z": 61}, {"k": "Sm", "n": "サマリウム", "e": "🔥", "catch": "熱を力に変える、不屈の耐熱ランナー", "short": "耐える人。タフな不屈派。", "long": "あなたは「過酷な環境でこそ真価を出す、タフな不屈派」。\n熱くても崩れない。困難でこそ強い。あなたは持久力のある人です。\nプレッシャーがかかる場面や、他人が投げ出すような困難でも、熱を帯びるほどに粘り強さを発揮します。弱音を吐かずにやり遂げる姿は、周囲の希望です。\n\n【アドバイス】\n「自分が頑張ればいい」と抱え込みがち。熱に強いあなたでも、冷却期間は必要です。意識的に「何もしない日」を作ってみてください。", "bp": "Pm", "bpr": "唯一無二の「共鳴者」。あなたが大切に守ってきた信念を、相手が知性をもって世界に伝え、大きな共感へと繋いでくれます。一人で抱えていた重荷が、二人で分かち合う「宝物」に変わる。 背中を預けられるパートナーを得ることで、心からの安心感と飛躍する勇気を得られるでしょう。", "c": [2, -2.5, 4, -1], "z": 62}, {"k": "Eu", "n": "ユウロピウム", "e": "✨", "catch": "暗闇を鮮やかに染める、光の表現者", "short": "輝く表現者。華やかさは才能。", "long": "あなたは「周囲の視線をエネルギーに変える、生粋の表現者」。\n注目されるほどにパフォーマンスが上がり、あなたの明るさがチームの雰囲気を一変させます。表現すること自体があなたの生存戦略であり、華やかさは才能です。\n\n【アドバイス】\n遠慮して個性を消すと、あなたの魅力は半減します。自分らしく輝くことが、結果として周りを勇気づけるのだと信じて突き進んでください。", "bp": "Y", "bpr": "共に光を作り出す「光の共鳴者」。相手が場を整えてくれることで、あなたは安心して自分らしさを発揮でき、そんなあなたの輝きを見守ることが相手にとっても一番の喜びとなります。「あなたが輝くこと」が「二人の幸せ」になる。一緒にいるだけで心が満たされていくような、温かな関係です。", "c": [4.5, 3, -1.5, -4], "z": 63}, {"k": "Tb", "n": "テルビウム", "e": "🧠", "catch": "一分の狂いも許さない、知性の設計図", "short": "設計する人。知性の戦略家。", "long": "あなたは精密さを持った、「理想を形にするための最短距離を知る、戦略家」です。\n中途半端を嫌い、細部までこだわり抜く精密さを持っています。少し頑固に見えるのは、あなたが「最高の結果」を出すための正解をすでに見ているからです。\n\n【アドバイス】\n遊びのない機械は壊れやすいもの。あえて「余白」や「遊び」を作ることで、あなたの緻密な計画はより柔軟で強固なものになります。", "bp": "Gd", "bpr": "冷徹な知性に宿る「温かな命」。あなたの緻密な計画に、相手が「人の心」という温もりを吹き込みます。あなたの正しさが相手の優しさと溶け合うことで、自分の功績が多くの人に愛される喜びを実感でき、孤独だった知性が「誰かとの絆」へと変わる手応えを感じられます。", "c": [-1.5, -2.5, 2, 2.5], "z": 65}, {"k": "Dy", "n": "ジスプロシウム", "e": "🛡", "catch": "最後の砦を守り抜く、鉄壁のディフェンダー", "short": "守りを固める人。最強の守護神。", "long": "あなたは責任感がとても強く、「逆境で真価を発揮する、最強の守護神」です。\nどんなに厳しい状況でも、大切なものを守り抜くために踏ん張れる人。慎重なのは、あなたがそれだけ大きな責任を背負っている証拠。鉄壁の信頼を誇ります。\n\n【アドバイス】\n不安を感じるのは、あなたが未来を予測できている証拠。その慎重さを「自信」に変えることで、あなたはもっと楽に動けるようになります。", "bp": "Nd", "bpr": "揺るぎない信念を貫く「伝説の守護者」。あなたのサポートがあるからこそ、相手は限界を超えて輝き続けることができます。相手という最高のパートナーを得ることで、あなたの秘めたる真価も100%引き出され、二人で一つの『最強』になれる。 支え、支えられる喜びの中で、巨大な成果を生む運命のペアです。", "c": [-0.5, 1, 2, 2.5], "z": 66}, {"k": "Ho", "n": "ホルミウム", "e": "🎯", "catch": "一点突破で壁を穿つ、集中力の狙撃手", "short": "一点集中型の爆発的スペシャリスト。", "long": "あなたは「一つのことに魂を注ぎ込める、爆発的スペシャリスト」。\n興味がある対象を見つけた時の没頭力は、17元素の中でもナンバーワン。周囲が驚くような熱量で専門性を磨き上げ、他の誰にも真似できない領域に到達する力があります。\nムラがあるのは、それだけ高いエネルギーを一点に凝縮している証拠。誰にも真似できない熱量を持つホルミウムのようなあなたは“爆発力の専門家”です。\n\n【アドバイス】\n興味のないことへの無関心が弱点になることも。自分の専門性と、他人の得意分野を組み合わせる「掛け算」を意識すると、世界が広がります。", "bp": "Er", "bpr": "狙い撃つの「視界と弾丸」。一点に集中しすぎるあなたに、相手が広い視野と正確な情報でナビゲートしてくれます。あなたの努力が百発百中で成果に変わる、最高の快感が得られます。", "c": [-0.5, -5.5, 2.5, 0.5], "z": 67}, {"k": "Er", "n": "エルビウム", "e": "📡", "catch": "情報を光速でつなぐ、無口な司令塔", "short": "静かな参謀。未来を予測する人。", "long": "あなたは流れを作る人、「全体の流れを読み、未来を予測するナビゲーター」です。\n表で騒ぐよりも、情報の糸をたぐり寄せて全体をコントロールすることに長けています。あなたの助言一つで、組織の進むべき道が明確になります。\n\n【アドバイス】\nあなたには見えている景色も、他人には見えていないことが多いです。もっと積極的に「情報の共有」をすると、周囲はさらにあなたを頼ります。", "bp": "Ho", "bpr": "戦略を形にする「最強の矛」。あなたの分析を信じて、相手が持ち前の行動力でどんな壁も突破してくれます。「分かってほしい」というあなたの微かなサインを相手がしっかり受け止めてくれるので、言葉にしなくても心が通じ合う心地よさを味わえるはず。二人でいればどんな願いも形になる、絶対的な安心感と喜びに包まれる関係です。", "c": [-1.5, 1.5, -0.5, 5], "z": 68}, {"k": "Yb", "n": "イッテルビウム", "e": "🌙", "catch": "静寂の中で真実を映す、銀色の観測鏡", "short": "観測者。高精度のセンサー。", "long": "あなたは「微かな変化を逃さない、繊細なセンサーの持ち主」。\n周囲をよく観察しており、他人が気づかない空気の変化や本音を察知します。無理に主張はしませんが、心の中では常に状況を冷静に分析しています。\n無理に主張しない。あえて深入りしない。でも内側ではフル回転している「高精度のセンサー」です。\n\n【アドバイス】\n敏感すぎて疲れてしまうことも。気づいたことをすべて自分に取り込まず、鏡のように「映して受け流す」意識を持つと、心が軽くなります。", "bp": "Lu", "bpr": "高感度センサーの「拠り所」。あなたが察知した微かな不安や兆しを、相手が圧倒的な決断力で解決してくれます。繊細なあなたが心から安らげる場所です。", "c": [-4, 3, -1, 2.5], "z": 70}, {"k": "Lu", "n": "ルテチウム", "e": "👑", "catch": "揺らぎを安定に変える、最後の拠り所", "short": "精神的支柱. 本物の安定感。", "long": "あなたは「周囲に無言の安心感を与える、精神的支柱」です。\n自分から積極的に仕切るタイプではありませんが、あなたが「いいよ」と言えば周囲が安心し、あなたが「違う」と言えば空気が引き締まる。そんな、言葉に重みがある人です。\nレアアースの中で最も密度が高く、固く、極めて希少なルテチウムのようなあなたは“本物の安定感”を持つ人です。\n\n【アドバイス】\nあなたが思っている以上に、周囲はあなたの顔色や一言を信頼の指標にしています。無理に動かなくても、あなたがどっしりと構えているだけで、チームや家族は正しい方向へ進むことができます。", "bp": "Yb", "bpr": "揺るぎない安心感で包み込む「安らぎの港」。どっしり構えるあなたに、相手が繊細な気づきや優しさをそっと届けてくれます。相手の細やかな視点が、あなたの決断に温かな「心」を添えてくれるはず。二人でいればどんな嵐の日も穏やかに笑って過ごせる、揺るがない深い絆を築いていける最高のパートナーです。", "c": [-2, 1.5, 2, 0.5], "z": 71}, {"k": "Gd", "n": "ガドリニウム", "e": "🏥", "catch": "見えない傷を察知する、静かなる守護聖人", "short": "静かなヒーロー。慈愛の人。", "long": "あなたは守る人、「他人の痛みを自分のことのように感じる、慈愛の人」です。\n目立つ場所にはいないけれど、誰かが困っているときに一番に気づき、そっと手を差し伸べます。\nあなたの優しさは、鋭い剣よりも強い守りの盾となります。\n\n【アドバイス】\n人のケアばかりで、自分自身の傷を放置していませんか？自分を助けることが、より多くの人を助けることにつながります。", "bp": "Tb", "bpr": "大切な人を導く「静かなる北極星」。あなたの優しさに相手が明快な答えをくれることで、「誰かを助けたい」という願いが確かな幸せとして形になり、あなた自身の心も深く満たされます。 独りで抱えていた不安が消え、尽くすほどに自分も元気になれる、温かな循環が生まれる関係です。", "c": [-0.5, 4.5, 0.5, -1], "z": 64}], "PAIRS": [{"a": "Nd", "b": "Lu", "r": "攻めの推進力と動じない安定感。ネオジムが切り開いた道を、ルテチウムがどっしり支える頼もしい組み合わせです。"}, {"a": "Tm", "b": "Nd", "r": "前に出て引っぱるネオジムを、控えめなツリウムが必要な場面でそっと支えます。お互いのペースを尊重できる相性です。"}, {"a": "Sc", "b": "Yb", "r": "土台を固めるスカンジウムと、本質を見抜くイッテルビウム。着実さと観察眼で、失敗の少ないコンビになります。"}, {"a": "Sc", "b": "Er", "r": "底上げが得意なスカンジウムに、先を読むエルビウムの判断力が加わります。堅実に進める参謀付きの安定チームです。"}, {"a": "Ce", "b": "Lu", "r": "無駄を磨き上げるセリウムと、ぶれない軸を持つルテチウム。改善を重ねても土台が揺らがない関係です。"}, {"a": "Er", "b": "Lu", "r": "静かな参謀と精神的支柱。どちらも落ち着いていて、焦らず冷静に判断できるペアです。"}, {"a": "Ce", "b": "Dy", "r": "改善のプロと鉄壁の守り手。セリウムが整え、ジスプロシウムが守るので、現場がどんどん安定します。"}, {"a": "La", "b": "Er", "r": "場を明るく回すランタンと、先を読むエルビウム。勢いと先見性がかみ合い、みんなを楽しく前進させます。"}, {"a": "Sm", "b": "Tb", "r": "不屈の実行者と緻密な設計者。テルビウムの設計図を、サマリウムが粘り強くやり抜く最強の職人コンビです。"}, {"a": "Tm", "b": "Er", "r": "控えめな実力者と静かな参謀。多くを語らなくても通じ合い、必要なときに最高の連携を見せます。"}, {"a": "La", "b": "Yb", "r": "明るいまとめ役と静かな観測者。ランタンの勢いに、イッテルビウムの鋭い気づきが安心感を足します。"}, {"a": "La", "b": "Lu", "r": "人が自然と集まるランタンと、どっしり構えるルテチウム。明るさと安心感がそろった居心地のいい関係です。"}, {"a": "Pr", "b": "Nd", "r": "独自の感性を持つプラセオジムと、迷わず動くネオジム。アイデアがすぐ形になる、刺激的なペアです。"}, {"a": "Pm", "b": "Sm", "r": "深く考え抜く探究者と、折れない実行者。プロメチウムの発見を、サマリウムが粘り強く形にします。"}, {"a": "Tm", "b": "Ce", "r": "静かな実力派と現実的な実務家。ツリウムの着実さと、セリウムの改善力で、地道に成果を積み上げます。"}], "MAP": {"Tm": [36.0, 69.0], "Sc": [50.0, 50.0], "Y": [41.8, 29.5], "La": [78.0, 38.1], "Ce": [91.3, 67.6], "Pr": [14.9, 40.4], "Nd": [91.1, 40.4], "Pm": [29.5, 83.9], "Sm": [86.7, 89.9], "Eu": [64.4, 10.1], "Tb": [69.8, 66.5], "Dy": [41.8, 89.9], "Ho": [69.0, 83.5], "Er": [58.2, 30.3], "Yb": [35.4, 14.6], "Lu": [11.7, 68.6], "Gd": [27.4, 28.2]}};
const EL=DATA.EL, PAIRS=DATA.PAIRS, MAPPOS=DATA.MAP, BY={};
EL.forEach(e=>BY[e.k]=e);
const ART={Tm:'Tm2',Sc:'Sc2',Y:'Y2',La:'La2',Ce:'Ce2',Pr:'Pr2',Nd:'Nd2',Pm:'Pm2',Sm:'Sm2',Eu:'Eu3',Tb:'Tb',Dy:'Dy2',Ho:'Ho2',Er:'Er2',Yb:'Yb2',Lu:'Lu2',Gd:'Gd2'};
const AK=['E','A','S','C'];
const AX={E:['行動力','#f59e0b','⚡','内向き','外向き'],A:['気づき力','#ec4899','👀','マイペース','気づき上手'],S:['ねばり強さ','#8b5cf6','🔥','柔軟','やり抜く'],C:['計画力','#10b981','🧭','直感派','計画派']};
const QS=[
 ['E','活力','人と話すと元気になる'],
 ['E','注目','みんなの前に出たり、注目されたりすると力が出る'],
 ['E','行動','思いついたらすぐ動くほうだ'],
 ['A','支え','だれかを支えたり、守ったりするのが好きだ'],
 ['A','違和感','いつもと様子がちがうことに気づくほうだ'],
 ['A','空気','人がいる場で空気が変わるとすぐ気づく'],
 ['S','没頭','好きなことにはまわりが見えなくなるほど集中する'],
 ['S','やり抜く','いちど始めたことは、最後までやりぬくほうだ'],
 ['S','信念','自分の考えはわりと曲げないほうだ'],
 ['C','段取り','動く前に、先の流れや段取りを考えるほうだ'],
 ['C','根拠','なにかを決めるときは、理由やデータを大事にする'],
 ['C','先読み','先のことを予想して、早めに準備しておくほうだ']
];
const OPT=[[2,'とてもあてはまる'],[1,'ややあてはまる'],[0,'どちらでもない'],[-1,'あまりあてはまらない'],[-2,'まったくあてはまらない']];
const CHEER=['まずは気軽にいこう！','直感でOK！','どんどん進もう♪','いい感じ！','考えすぎなくて大丈夫','折り返し地点だよ！','あと半分ちょっと！','その調子！','ラストスパートまであと少し','あと3問！','あと2問！','最後の1問！'];
const GUIDE=['「12の質問で、あなたの中の元素キャラを見つけるよ！」','「ぼくと一緒に、あなたの元素を探そう♪」','「友だちとの相性も調べられるよ！」','「17人みんなに、それぞれ個性があるんだ」','「直感でサクサク答えてね！」'];
const URL_SHARE='https://rareearthzukan.github.io/raregame/home.html';

/* ───────── スタイル ───────── */
const css=`
.modal{max-height:92vh;overflow-y:auto}
#uranaiOv{position:fixed;inset:0;z-index:250;display:none;justify-content:center;background:rgba(5,8,25,.92)}
.ur-box{position:relative;width:100%;max-width:32rem;display:flex;flex-direction:column;color:#fff;overflow:hidden;
  background:radial-gradient(ellipse at 20% 0%,#4c1d95 0%,transparent 55%),radial-gradient(ellipse at 90% 30%,#1e3a8a 0%,transparent 55%),linear-gradient(180deg,#1e1b4b 0%,#27235f 55%,#172033 100%);
  padding-top:env(safe-area-inset-top,0);padding-bottom:env(safe-area-inset-bottom,0)}
.ur-box::before{content:"";position:absolute;inset:-10%;pointer-events:none;opacity:.8;
  background-image:radial-gradient(#fff .07rem,transparent .1rem),radial-gradient(rgba(190,210,255,.9) .05rem,transparent .09rem),radial-gradient(rgba(255,230,170,.9) .06rem,transparent .1rem);
  background-size:4.2rem 4.2rem,6.1rem 6.1rem,8.3rem 8.3rem;background-position:0 0,1.7rem 2.4rem,3.1rem .8rem;animation:urStars 40s linear infinite}
@keyframes urStars{to{transform:translateY(8.3rem)}}
.ur-head,.ur-body,.ur-nav{position:relative;z-index:1}
.ur-head{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.5rem .7rem;border-bottom:1px solid rgba(255,255,255,.16);flex-shrink:0;font-size:.85rem;background:rgba(15,12,50,.45);backdrop-filter:blur(4px)}
.ur-back{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:1rem;padding:.3rem .8rem;min-height:2rem;font-size:.72rem;font-weight:bold;cursor:pointer;font-family:inherit}
.ur-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:.8rem .9rem 1.4rem;font-size:.8rem;line-height:1.55}
.ur-nav{display:flex;gap:.2rem;padding:.3rem .4rem;border-top:1px solid rgba(255,255,255,.16);background:rgba(15,12,50,.7);flex-shrink:0}
.ur-nav button{flex:1;min-height:2.7rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.05rem;background:transparent;border:1px solid transparent;border-radius:.7rem;color:#cbd5e1;font-size:.62rem;font-weight:bold;cursor:pointer;font-family:inherit}
.ur-nav button span{font-size:1.1rem;line-height:1}
.ur-nav button.on{color:#fde68a;border-color:rgba(253,230,138,.55);background:rgba(253,230,138,.1)}
/* ボタン */
.ur-cta{position:relative;display:block;width:100%;border:none;border-radius:1.2rem;min-height:3.6rem;color:#fff;font-weight:bold;font-size:1.1rem;cursor:pointer;font-family:inherit;margin-top:1rem;
  background:linear-gradient(90deg,#f59e0b,#ec4899,#8b5cf6);background-size:200% 100%;animation:urGrad 4s linear infinite,urPulse 1.8s ease-in-out infinite;box-shadow:0 .3rem 0 rgba(0,0,0,.3)}
.ur-cta small{display:block;font-size:.66rem;font-weight:normal;opacity:.95}
.ur-cta:active{transform:translateY(.15rem);box-shadow:0 .1rem 0 rgba(0,0,0,.3)}
@keyframes urGrad{to{background-position:200% 0}}
@keyframes urPulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.18)}}
.ur-main{display:block;width:100%;background:linear-gradient(90deg,#10b981,#3b82f6);color:#fff;border:none;border-radius:.9rem;min-height:2.8rem;font-size:.9rem;font-weight:bold;cursor:pointer;font-family:inherit;margin-top:.8rem}
.ur-sub{display:block;width:100%;background:rgba(255,255,255,.04);color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:.9rem;min-height:2.4rem;font-size:.78rem;font-weight:bold;cursor:pointer;font-family:inherit;margin-top:.5rem}
.ur-row{display:flex;gap:.5rem}.ur-row>*{flex:1}
/* トップ */
.ur-hero{text-align:center;padding-top:.2rem}
.ur-title{margin:.1rem 0 .1rem;font-size:2.1rem;line-height:1.15;font-weight:900;letter-spacing:.08rem;background:linear-gradient(90deg,#fde68a,#f9a8d4,#a5b4fc,#fde68a);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:urShine 5s linear infinite;filter:drop-shadow(0 .15rem .3rem rgba(0,0,0,.4))}
@keyframes urShine{to{background-position:250% 0}}
.ur-lead{font-size:.8rem;opacity:.92;margin:.2rem 0 .4rem}
.ur-guide{display:flex;gap:.6rem;align-items:flex-end;text-align:left;margin:.6rem 0 .3rem}
.ur-guide img{width:4.6rem;height:4.6rem;object-fit:contain;flex-shrink:0;filter:drop-shadow(0 .3rem .4rem rgba(0,0,0,.4));animation:urBob 2.4s ease-in-out infinite}
@keyframes urBob{0%,100%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-.35rem) scale(1.03,.97)}}
.ur-say{position:relative;flex:1;background:#fff;color:#1e293b;border-radius:1rem;padding:.55rem .7rem;font-size:.8rem;font-weight:bold;line-height:1.5}
.ur-say::before{content:"";position:absolute;left:-.45rem;bottom:1rem;border:.5rem solid transparent;border-left:0;border-right-color:#fff}
.mq{overflow:hidden;margin:.45rem -.9rem;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.mq>div{display:flex;gap:.5rem;width:max-content;animation:urMq 38s linear infinite}
.mq.rev>div{animation-direction:reverse;animation-duration:46s}
@keyframes urMq{to{transform:translateX(-50%)}}
.chip-a{width:3.1rem;flex-shrink:0;text-align:center;font-size:.55rem;font-weight:bold;color:#e2e8f0}
.chip-a .av{width:2.8rem;height:2.8rem;margin:0 auto .1rem;border-radius:50%;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:1.4rem;border:.12rem solid rgba(255,255,255,.7)}
.av img{width:100%;height:100%;object-fit:contain}
.ur-me{display:flex;align-items:center;gap:.7rem;background:rgba(253,230,138,.12);border:1px solid rgba(253,230,138,.5);border-radius:1rem;padding:.6rem;margin-top:.9rem;text-align:left}
.ur-me .av{width:3.4rem;height:3.4rem;border-radius:50%;background:#fff;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:1.8rem;border:.15rem solid #fbbf24}
.ur-me b{font-size:.95rem}
.ur-me small{display:block;opacity:.8;font-size:.66rem}
.ur-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;margin-top:.9rem}
.ur-tile{border:0;border-radius:1rem;padding:.7rem .2rem;color:#fff;font-weight:bold;font-family:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:.15rem;box-shadow:0 .2rem 0 rgba(0,0,0,.35)}
.ur-tile span{font-size:1.7rem;line-height:1.1}.ur-tile small{font-size:.58rem;font-weight:normal;opacity:.95}
.ur-tile:active{transform:translateY(.12rem)}
.t1{background:linear-gradient(#6366f1,#4338ca)}.t2{background:linear-gradient(#0ea5e9,#0369a1)}.t3{background:linear-gradient(#ec4899,#be185d)}
/* 質問 */
.qp{display:flex;gap:.18rem;margin:.3rem 0 .8rem}
.qp i{flex:1;height:.55rem;border-radius:1rem;background:rgba(255,255,255,.16)}
.qp i.d{background:var(--c)}.qp i.n{background:var(--c);animation:urBlink 1s ease-in-out infinite}
@keyframes urBlink{50%{opacity:.35}}
.ur-tag{display:inline-block;font-size:.68rem;font-weight:bold;padding:.15rem .7rem;border-radius:1rem;color:#fff}
.ur-qcard{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.22);border-radius:1.1rem;padding:.9rem .8rem;margin:.6rem 0 .8rem;animation:urIn .25s ease-out}
@keyframes urIn{from{opacity:0;transform:translateY(.6rem)}to{opacity:1;transform:none}}
.ur-q{font-size:1.08rem;font-weight:bold;line-height:1.55;margin:.4rem 0 0}
.ur-opt{position:relative;display:flex;align-items:center;gap:.6rem;width:100%;text-align:left;background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.22);color:#fff;border-radius:.9rem;padding:.6rem .8rem;margin-bottom:.4rem;font-size:.84rem;cursor:pointer;font-family:inherit;min-height:2.9rem;overflow:hidden}
.ur-opt::before{content:"";position:absolute;left:0;top:0;bottom:0;width:.3rem;background:var(--oc)}
.ur-opt:active{transform:scale(.98)}
.ur-opt .dot{width:var(--ds);height:var(--ds);min-width:.9rem;border-radius:50%;border:2px solid var(--oc);flex-shrink:0;margin-left:.2rem}
.ur-opt.sel{background:rgba(59,130,246,.45);border-color:#38bdf8}.ur-opt.sel .dot{background:var(--oc)}
.ur-cheer{display:flex;align-items:center;gap:.5rem;margin-top:.8rem;font-size:.74rem;opacity:.95}
.ur-cheer img{width:2.6rem;height:2.6rem;object-fit:contain;animation:urBob 2.2s ease-in-out infinite}
/* 分析中 */
.ur-load{text-align:center;padding:2rem 0 1rem}
.orb{position:relative;width:11rem;height:11rem;margin:0 auto 1rem}
.orb i{position:absolute;inset:0;border-radius:50%;border:.15rem solid rgba(165,180,252,.6);animation:urSpin 2.2s linear infinite}
.orb i:nth-child(2){inset:1.2rem;border-color:rgba(249,168,212,.7);animation-duration:1.5s;animation-direction:reverse}
.orb i:nth-child(3){inset:2.4rem;border-color:rgba(253,230,138,.8);animation-duration:1s}
.orb i::after{content:"";position:absolute;top:-.4rem;left:50%;width:.7rem;height:.7rem;margin-left:-.35rem;border-radius:50%;background:currentColor;box-shadow:0 0 .8rem currentColor}
.orb i:nth-child(1){color:#a5b4fc}.orb i:nth-child(2){color:#f9a8d4}.orb i:nth-child(3){color:#fde68a}
.orb b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:3rem;animation:urBob 1.2s ease-in-out infinite}
@keyframes urSpin{to{transform:rotate(360deg)}}
.ur-ldt{font-weight:bold;font-size:.95rem;min-height:1.5rem}
/* 結果 */
.cf{position:absolute;left:0;right:0;top:0;height:0;pointer-events:none;z-index:5}
.cf i{position:absolute;top:-1rem;left:var(--x);width:.55rem;height:.9rem;background:var(--c);opacity:0;border-radius:.1rem;animation:urFall 2.6s ease-in var(--d) forwards}
@keyframes urFall{0%{opacity:1;transform:translateY(0) rotate(0)}100%{opacity:0;transform:translateY(34rem) rotate(var(--r))}}
.rs-card{position:relative;background:#fff;color:#1e293b;border-radius:1.2rem;padding:1rem .9rem;text-align:center;border-top:.4rem solid var(--ac,#3b82f6);box-shadow:0 .4rem 1.4rem rgba(0,0,0,.4),0 0 2rem var(--acg,rgba(59,130,246,.4));animation:urPop .6s cubic-bezier(.2,1.4,.4,1)}
@keyframes urPop{0%{opacity:0;transform:scale(.6) rotate(-4deg)}100%{opacity:1;transform:none}}
.rs-lbl{display:inline-block;background:var(--ac,#3b82f6);color:#fff;font-size:.68rem;font-weight:bold;border-radius:1rem;padding:.12rem .8rem}
.rs-tile{position:absolute;left:.7rem;top:2rem;width:3.3rem;border:.12rem solid var(--ac);border-radius:.4rem;padding:.1rem 0;font-weight:bold;line-height:1.1;background:#fff}
.rs-tile small{display:block;font-size:.55rem;text-align:left;padding-left:.25rem;opacity:.7}.rs-tile b{display:block;font-size:1.5rem}
.rs-card h2{margin:.5rem 0 .1rem;font-size:1.45rem}
.rs-art{width:9rem;height:9rem;margin:.4rem auto;display:flex;align-items:center;justify-content:center;font-size:5rem;animation:urBob 2.6s ease-in-out infinite}
.rs-art img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 .4rem .5rem rgba(0,0,0,.25))}
.rs-catch{color:#2563eb;font-style:italic;font-size:.8rem;margin:.1rem 0}
.rs-short{font-weight:bold;font-size:.84rem}
.rs-ring{position:relative;width:6.4rem;height:6.4rem;margin:.6rem auto .2rem}
.rs-ring svg{transform:rotate(-90deg)}
.rs-ring circle{fill:none;stroke-width:9;stroke-linecap:round}
.rs-ring .bg{stroke:#e2e8f0}.rs-ring .fg{stroke:var(--ac);stroke-dasharray:283;stroke-dashoffset:283;animation:urRing 1.4s ease-out .4s forwards}
@keyframes urRing{to{stroke-dashoffset:calc(283 - 283 * var(--p) / 100)}}
.rs-ring div{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}
.rs-ring b{font-size:1.6rem;color:#e11d48}.rs-ring small{font-size:.6rem;color:#64748b}
.chips{display:flex;gap:.3rem;justify-content:center;flex-wrap:wrap;margin:.3rem 0}
.chips span{font-size:.66rem;font-weight:bold;border-radius:1rem;padding:.08rem .6rem;color:#fff}
.sec{margin-top:1rem}
.sec h4{margin:0 0 .4rem;font-size:.92rem}
.pnl{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);border-radius:1rem;padding:.7rem}
.pnl.light{background:#f1f5f9;color:#1e293b;border:0;text-align:left;font-size:.78rem}
.ur-axis .r{display:flex;align-items:center;gap:.4rem;margin-bottom:.45rem;font-size:.68rem}
.ur-axis .n{width:4.6rem;font-weight:bold;flex-shrink:0}
.ur-axis .bar{position:relative;flex:1;height:.7rem;background:rgba(255,255,255,.15);border-radius:1rem;overflow:hidden}
.ur-axis .bar i{display:block;height:100%;border-radius:1rem;transition:width .8s}
.ur-axis .ends{display:flex;justify-content:space-between;font-size:.55rem;opacity:.7;margin:-.25rem 0 .4rem 5rem}
.nearr{display:flex;gap:.5rem}
.nearr button{flex:1;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:.9rem;padding:.5rem .2rem;font-family:inherit;cursor:pointer;font-size:.7rem;font-weight:bold}
.nearr .av{width:2.8rem;height:2.8rem;margin:0 auto .15rem;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:1.4rem}
.nearr small{display:block;font-weight:normal;opacity:.8;font-size:.6rem}
/* 相関図 */
.mp{position:relative;width:100%;aspect-ratio:1/1;border-radius:1rem;overflow:hidden;border:1px solid rgba(255,255,255,.3);
  background:linear-gradient(rgba(255,255,255,.12) .06rem,transparent .06rem) 0 0/25% 25%,linear-gradient(90deg,rgba(255,255,255,.12) .06rem,transparent .06rem) 0 0/25% 25%,
  radial-gradient(circle at 75% 25%,rgba(251,191,36,.28),transparent 55%),radial-gradient(circle at 25% 25%,rgba(244,114,182,.25),transparent 55%),radial-gradient(circle at 25% 75%,rgba(74,222,128,.25),transparent 55%),radial-gradient(circle at 75% 75%,rgba(96,165,250,.28),transparent 55%),rgba(15,23,42,.6)}
.mp.sm{max-width:22rem;margin:0 auto}
.mp::before,.mp::after{content:"";position:absolute;background:rgba(255,255,255,.5)}
.mp::before{left:50%;top:0;bottom:0;width:.1rem}.mp::after{top:50%;left:0;right:0;height:.1rem}
.mp-l{position:absolute;font-size:.58rem;font-weight:bold;color:#e2e8f0;background:rgba(15,23,42,.7);border-radius:1rem;padding:.02rem .45rem;z-index:2;white-space:nowrap}
.mp-q{position:absolute;font-size:.56rem;opacity:.55;font-weight:bold;pointer-events:none}
.mp-a{position:absolute;transform:translate(-50%,-50%);width:2.3rem;padding:0;border:0;background:none;cursor:pointer;font-family:inherit;color:#fff;z-index:3;text-align:center}
.mp-a .av{width:2.1rem;height:2.1rem;margin:0 auto;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:1.1rem;border:.1rem solid #fff;box-shadow:0 .1rem .3rem rgba(0,0,0,.5)}
.mp-a i{display:block;font-style:normal;font-size:.5rem;font-weight:bold;text-shadow:0 0 .2rem #000,0 0 .2rem #000;line-height:1}
.mp-a.hl .av{border-color:#fbbf24;box-shadow:0 0 0 .2rem rgba(251,191,36,.6),0 0 .9rem #fbbf24}
.mp-a:active{transform:translate(-50%,-50%) scale(.92)}
.mp-me{position:absolute;transform:translate(-50%,-50%);z-index:4;pointer-events:none;text-align:center}
.mp-me b{display:block;font-size:1.5rem;line-height:1;animation:urBob 1.4s ease-in-out infinite;filter:drop-shadow(0 0 .4rem #fde047)}
.mp-me span{display:inline-block;white-space:nowrap;font-size:.55rem;font-weight:bold;background:#fde047;color:#422006;border-radius:1rem;padding:0 .4rem}
.seg{display:flex;gap:.3rem;margin:.2rem 0 .6rem}
.seg button{flex:1;min-height:2.1rem;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.3);border-radius:1rem;color:#fff;font-size:.7rem;font-weight:bold;cursor:pointer;font-family:inherit}
.seg button.on{background:#6366f1;border-color:#a5b4fc}
/* 図鑑・選択グリッド */
.zk{display:grid;grid-template-columns:repeat(3,1fr);gap:.45rem}
.zk.g4{grid-template-columns:repeat(4,1fr);gap:.35rem}
.zk button{position:relative;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.25);border-radius:.9rem;color:#fff;padding:.45rem .2rem .35rem;font-family:inherit;cursor:pointer;text-align:center}
.zk button:active{transform:scale(.96)}
.zk .av{width:3.4rem;height:3.4rem;margin:0 auto .15rem;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:1.7rem}
.zk.g4 .av{width:2.7rem;height:2.7rem;font-size:1.3rem}
.zk b{display:block;font-size:.66rem;line-height:1.2}.zk small{display:block;font-size:.55rem;opacity:.75}
.zk .no{position:absolute;left:.3rem;top:.15rem;font-size:.5rem;opacity:.7;font-weight:bold}
.zk .bd{position:absolute;right:.2rem;top:.15rem;font-size:.7rem}
.zk button.me{border-color:#fbbf24;background:rgba(251,191,36,.15)}
.zk button.sel{border-color:#38bdf8;background:rgba(56,189,248,.25)}
/* 詳細 */
.dt-hero{text-align:center}
.dt-art{width:9.5rem;height:9.5rem;margin:.2rem auto;display:flex;align-items:center;justify-content:center;font-size:5rem;animation:urBob 2.6s ease-in-out infinite}
.dt-art img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 .4rem .5rem rgba(0,0,0,.4))}
.dt-name{font-size:1.4rem;font-weight:900;margin:.1rem 0}
.dt-z{display:inline-block;font-size:.66rem;font-weight:bold;border:1px solid rgba(255,255,255,.5);border-radius:.3rem;padding:0 .4rem}
.dt-catch{color:#fde68a;font-style:italic;font-size:.8rem;margin:.3rem 0}
.dt-long{white-space:normal;line-height:1.75;font-size:.8rem}
.pt{display:flex;gap:.6rem;align-items:flex-start;cursor:pointer}
.pt .av{width:3.4rem;height:3.4rem;border-radius:50%;background:#fff;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:1.7rem}
.pt p{margin:.15rem 0 0;font-size:.74rem;line-height:1.6}
/* 相性 */
.cp-top{display:flex;align-items:center;justify-content:center;gap:.4rem;margin:.2rem 0}
.cp-top .who{width:5.4rem;text-align:center;font-size:.72rem;font-weight:bold}
.cp-top .av{width:4.6rem;height:4.6rem;margin:0 auto .2rem;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:2.4rem;border:.15rem solid #fff}
.cp-heart{font-size:2rem;animation:urHeart 1s ease-in-out infinite}
@keyframes urHeart{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
.cp-tier{text-align:center;font-size:1.05rem;font-weight:900;margin:.1rem 0 .2rem}
.cp-axis{display:flex;gap:.5rem;align-items:flex-start;margin-bottom:.5rem;font-size:.72rem;line-height:1.55}
.cp-axis b{flex-shrink:0;width:4.6rem;font-size:.7rem}
.cp-off{background:rgba(253,230,138,.12);border:1px solid rgba(253,230,138,.5);border-radius:.9rem;padding:.6rem;margin-bottom:.5rem;font-size:.76rem;line-height:1.65}
.cp-off b{display:block;color:#fde68a;font-size:.72rem;margin-bottom:.15rem}
.rk{display:flex;align-items:center;gap:.5rem;width:100%;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.22);border-radius:.9rem;padding:.4rem .5rem;margin-bottom:.35rem;color:#fff;font-family:inherit;cursor:pointer;text-align:left}
.rk .no{width:1.4rem;text-align:center;font-weight:900;font-size:.9rem;flex-shrink:0}
.rk .av{width:2.6rem;height:2.6rem;border-radius:50%;background:#fff;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:1.3rem}
.rk .nm{flex:1;font-size:.78rem;font-weight:bold;line-height:1.3}.rk .nm small{display:block;font-weight:normal;font-size:.6rem;opacity:.8}
.rk .sc{font-size:1.05rem;font-weight:900;color:#fde68a;flex-shrink:0}
.rk .sb{height:.3rem;border-radius:1rem;background:rgba(255,255,255,.18);margin-top:.2rem;overflow:hidden}.rk .sb i{display:block;height:100%;background:linear-gradient(90deg,#f472b6,#fbbf24)}
.pr{display:flex;align-items:center;gap:.4rem;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.2);border-radius:.9rem;padding:.4rem .5rem;margin-bottom:.35rem;font-size:.7rem;line-height:1.5;cursor:pointer;width:100%;color:#fff;font-family:inherit;text-align:left}
.pr.mine{border-color:#fbbf24;background:rgba(251,191,36,.13)}
.pr .av{width:2.3rem;height:2.3rem;border-radius:50%;background:#fff;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:1.1rem}
.pr em{font-style:normal;font-size:1rem;flex-shrink:0}
.ur-note{font-size:.62rem;opacity:.7;line-height:1.5;margin-top:.5rem}
@media (prefers-reduced-motion:reduce){.ur-box::before,.ur-cta,.ur-title,.mq>div,.ur-guide img,.rs-art,.dt-art,.cp-heart,.orb i,.orb b,.cf i,.rs-card{animation:none!important}.rs-ring .fg{animation:none!important;stroke-dashoffset:calc(283 - 283 * var(--p) / 100)}}
`;
const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
const ov=document.createElement('div'); ov.id='uranaiOv'; document.body.appendChild(ov);
const au=document.createElement('audio'); au.src='BGM_home_cute.ogg'; au.loop=true; au.volume=.35; document.body.appendChild(au);

/* ───────── 部品 ───────── */
const icon=k=>'chara0_'+k+'.png';
function im(k,which){ /* 画像（なければ別の絵→なければ絵文字） */
  const e=BY[k], a=which==='art'?ART[k]+'.png':icon(k), b=which==='art'?icon(k):ART[k]+'.png';
  return `<img src="${a}" data-alt="${b}" data-em="${e.e}" alt="${e.n}" onerror="urImgErr(this)">`;
}
window.urImgErr=function(el){
  if(el.dataset.alt){ const s=el.dataset.alt; el.dataset.alt=''; el.src=s; }
  else { const sp=document.createElement('span'); sp.textContent=el.dataset.em||'🧪'; el.replaceWith(sp); }
};
const av=(k,c)=>`<div class="${c||'av'}">${im(k)}</div>`;
const dom=e=>{ /* いちばん強い軸の色 */ let b=0,k='E'; AK.forEach((a,i)=>{ if(Math.abs(e.c[i])>=Math.abs(e.c[b])){ b=i; k=a; } }); return AX[k][1]; };
const lvl=v=>v<=-1.5?0:v>=1.5?2:1;
const traits=e=>{ /* その元素の特徴ことば（強い軸を上位2つ） */
  return AK.map((a,i)=>({a,i,v:e.c[i]})).sort((p,q)=>Math.abs(q.v)-Math.abs(p.v)).slice(0,2).map(t=>{
    const w=t.v>=0?AX[t.a][4]:AX[t.a][3]; return `<span style="background:${AX[t.a][1]}">${AX[t.a][2]} ${w}</span>`; }).join('');
};
const norm=v=>Math.max(0,Math.min(1,(v+6)/12));
const SE=()=>{ try{ const a=new Audio('itemget.mp3'); try{ a.volume=(window.RE&&RE.audio)?RE.audio.get().se:1; }catch(e){} a.play().catch(()=>{}); }catch(e){} };

/* ───────── 診断のしくみ（①と同じ） ───────── */
function judge(u){
  const r=EL.map(e=>({e,d:Math.sqrt(AK.reduce((s,k,i)=>s+Math.pow(u[k]-e.c[i],2),0))})).sort((a,b)=>a.d-b.d);
  r.forEach((x,i)=>{ x.pct=Math.round(100-5*x.d); });
  r[0].pct=Math.max(70,Math.min(98,r[0].pct));
  r[1].pct=Math.max(55,Math.min(r[0].pct-5,r[1].pct));
  r[2].pct=Math.max(45,Math.min(r[1].pct-5,r[2].pct));
  return r;
}
/* ───────── 相性のしくみ ───────── */
const pen=(A,B)=>0.5*Math.abs(Math.abs(A.c[1]-B.c[1])-2)+1.0*Math.abs(A.c[2]-B.c[2]);
let PMIN=1e9,PMAX=-1e9;
EL.forEach((A,i)=>EL.forEach((B,j)=>{ if(i<j){ const p=pen(A,B); PMIN=Math.min(PMIN,p); PMAX=Math.max(PMAX,p); } }));
const pairIdx=(a,b)=>PAIRS.findIndex(p=>(p.a===a&&p.b===b)||(p.a===b&&p.b===a));
function compat(a,b){
  const A=BY[a], B=BY[b];
  if(a===b) return {score:85,same:true,off:false};
  const i=pairIdx(a,b);
  if(i>=0) return {score:99-Math.round(i*0.4),off:true,rank:i+1,pr:PAIRS[i]};
  return {score:Math.round(88-(pen(A,B)-PMIN)/(PMAX-PMIN)*38),off:false};
}
const tier=s=>s>=93?['💞 運命のペア','#f472b6']:s>=80?['✨ 最高の相性','#fbbf24']:s>=68?['👍 いい相性','#34d399']:s>=55?['🙂 ふつうの相性','#94a3b8']:['⚡ 刺激的な組み合わせ','#fb923c'];
const DESC={E:['静かに力をためるタイプ','場に合わせて動くタイプ','前に出てみんなを引っ張るタイプ'],A:['自分の世界に集中するタイプ','必要なときに気づくタイプ','まわりの変化によく気づくタイプ'],S:['状況に合わせて柔軟なタイプ','ほどよく粘るタイプ','最後までやり抜くタイプ'],C:['直感で動くタイプ','状況で使い分けるタイプ','段取りと根拠を大事にするタイプ']};
function axisLine(a,i,A,B){
  const k=AK[i], da=lvl(A.c[i]), db=lvl(B.c[i]), d=Math.abs(A.c[i]-B.c[i]);
  const head=da===db?`どちらも${DESC[k][da]}。`:`${A.n}は${DESC[k][da]}、${B.n}は${DESC[k][db]}。`;
  const tail=d<=1.5?'同じペースで進めるので安心感があります。':d<=4?'ちがいがほどよく、お互いの刺激になります。':'ちがいが大きいぶん、苦手を補い合えます。';
  return head+tail;
}
function ranking(a){ return EL.filter(e=>e.k!==a).map(e=>({e,c:compat(a,e.k)})).sort((x,y)=>y.c.score-x.c.score||((x.c.rank||99)-(y.c.rank||99))||(x.e.z-y.e.z)); }

/* ───────── 状態 ───────── */
let scr='hub', stk=[], idx=0, ans=[], lock=false, tok=0;
let cur=null, mapMode=2, zsort='no', cmpA=null, hl=null;
function saved(){ try{ if(gameState.uranaiVer===2&&BY[gameState.uranaiResult]) return gameState; }catch(e){} return null; }
const myK=()=>{ const g=saved(); return g?g.uranaiResult:null; };
const myScore=()=>{ const g=saved(); return g&&g.uranaiScore?g.uranaiScore:null; };

/* ───────── 画面の枠 ───────── */
const NAV=[['hub','🏠','トップ'],['zukan','📖','図鑑'],['map','🗺️','相関図'],['compat','💞','相性']];
function frame(title,body,nav){
  const top=(scr==='hub');
  return `<div class="ur-box"><div class="ur-head"><button class="ur-back" onclick="${top?'closeUranai()':'urBack()'}">${top?'← ホームへ戻る':'← もどる'}</button><b>${title}</b></div>
    <div class="ur-body" id="urBody">${body}</div>
    ${nav?`<div class="ur-nav">${NAV.map(n=>`<button class="${nav===n[0]?'on':''}" onclick="urGo('${n[0]}',null,true)"><span>${n[1]}</span>${n[2]}</button>`).join('')}</div>`:''}</div>`;
}
function put(html,keepScroll){
  const old=keepScroll&&ov.querySelector('#urBody'), top=old?old.scrollTop:0;
  ov.innerHTML=html; const b=ov.querySelector('#urBody'); if(b) b.scrollTop=top;
}
window.urGo=function(s,p,reset){
  tok++;
  if(reset) stk=[]; else if(scr!=='loading') stk.push({scr,cur,cmpA,hl});
  scr=s; if(p!==undefined&&p!==null) cur=p; draw();
};
window.urBack=function(){
  tok++;
  if(scr==='quiz'||scr==='loading'){ scr='hub'; stk=[]; draw(); return; }
  const p=stk.pop(); if(!p){ scr='hub'; draw(); return; }
  scr=p.scr; cur=p.cur; cmpA=p.cmpA; hl=p.hl; draw();
};

/* ───────── トップ ───────── */
function marquee(rev){
  const row=EL.map(e=>`<div class="chip-a"><div class="av">${im(e.k)}</div>${e.k}</div>`).join('');
  return `<div class="mq ${rev?'rev':''}"><div>${row}${row}</div></div>`;
}
function hub(){
  const k=myK(), e=k&&BY[k];
  const me=e?`<div class="ur-me">${av(k)}<div style="flex:1"><small>あなたの元素</small><b>${e.e} ${e.n}（${e.k}）</b><small>${e.short}</small></div></div>
    <div class="ur-row"><button class="ur-sub" onclick="urGo('result',null)">結果を見る</button><button class="ur-sub" onclick="urGo('compat',null,true)">💞 相性を見る</button></div>`:'';
  return frame('🔮 レアアース診断',`<div class="ur-hero">
    <h1 class="ur-title">レアアース診断</h1>
    <p class="ur-lead">あなたの中に眠る<b>元素キャラ</b>は、だれ？</p>
    <div class="ur-guide"><img src="chara0_Y.png" alt="イットリウム" onerror="this.style.visibility='hidden'"><div class="ur-say">${GUIDE[Math.floor(Math.random()*GUIDE.length)]}</div></div>
    ${marquee(false)}${marquee(true)}
    <button class="ur-cta" onclick="urStart()">🔮 診断をはじめる<small>全12問・約1分　登録なし・無料</small></button>
    ${me}
    <div class="ur-tiles">
      <button class="ur-tile t1" onclick="urGo('zukan',null,true)"><span>📖</span>全17キャラ図鑑<small>性格・アドバイス</small></button>
      <button class="ur-tile t2" onclick="urGo('map',null,true)"><span>🗺️</span>位置相関図<small>みんなの場所</small></button>
      <button class="ur-tile t3" onclick="urGo('compat',null,true)"><span>💞</span>相性診断<small>だれと合う？</small></button>
    </div></div>`,'hub');
}

/* ───────── 質問 ───────── */
const OC={2:'#34d399',1:'#38bdf8',0:'#94a3b8','-1':'#fbbf24','-2':'#fb7185'};
const DS={2:'1.5rem',1:'1.2rem',0:'.95rem','-1':'1.2rem','-2':'1.5rem'};
function quiz(){
  const q=QS[idx], ax=AX[q[0]];
  const bar=QS.map((x,i)=>`<i class="${i<idx?'d':i===idx?'n':''}" style="--c:${AX[x[0]][1]}"></i>`).join('');
  return frame('🔮 レアアース診断',`<div style="display:flex;justify-content:space-between;font-size:.74rem;font-weight:bold"><span>Q${idx+1} / ${QS.length}</span><span>${Math.round(idx/QS.length*100)}%</span></div>
    <div class="qp">${bar}</div>
    <div class="ur-qcard" id="qcard" key="${idx}"><span class="ur-tag" style="background:${ax[1]}">${ax[2]} ${ax[0]}｜${q[1]}</span><div class="ur-q">${q[2]}</div></div>
    ${OPT.map(o=>`<button class="ur-opt ${ans[idx]===o[0]?'sel':''}" style="--oc:${OC[o[0]]};--ds:${DS[o[0]]}" onclick="urAnswer(${o[0]})"><span class="dot"></span>${o[1]}</button>`).join('')}
    <button class="ur-sub" onclick="urPrev()">← 前の質問</button>
    <div class="ur-cheer"><img src="chara0_Y.png" alt="" onerror="this.style.visibility='hidden'"><span>${CHEER[idx]}</span></div>`,null);
}
window.urStart=function(){ idx=0; ans=[]; lock=false; scr='quiz'; stk=[]; tok++; draw(); };
window.urPrev=function(){ if(idx>0){ idx--; draw(); } else { scr='hub'; draw(); } };
window.urAnswer=function(v){
  if(lock) return; lock=true; ans[idx]=v; draw();
  setTimeout(()=>{ lock=false; if(scr!=='quiz') return; if(idx<QS.length-1){ idx++; draw(); } else finish(); },220);
};

/* ───────── 分析中 → 結果 ───────── */
function finish(){
  const u={}; AK.forEach(k=>{ u[k]=QS.reduce((s,q,i)=>q[0]===k?s+ans[i]:s,0); });
  const r=judge(u), top=r[0].e;
  try{ gameState.uranaiResult=top.k; gameState.uranaiScore=u; gameState.uranaiTop=r.slice(0,3).map(x=>x.e.k); gameState.uranaiPct=r[0].pct; gameState.uranaiVer=2; save(); }catch(e){}
  scr='loading'; const my=++tok; draw();
  const msgs=['回答を読み込み中…','17元素と照合中…','あなたの元素が決まったよ！'];
  msgs.forEach((m,i)=>setTimeout(()=>{ if(tok!==my) return; const t=ov.querySelector('#ldt'); if(t) t.textContent=m; },i*800));
  setTimeout(()=>{ if(tok!==my) return; scr='result'; stk=[]; SE(); draw(); },2500);
}
function loading(){
  return frame('🔮 診断中…',`<div class="ur-load"><div class="orb"><i></i><i></i><i></i><b>🔮</b></div><div class="ur-ldt" id="ldt">回答を読み込み中…</div></div>`,null);
}
function confetti(){
  const cols=['#fbbf24','#f472b6','#60a5fa','#34d399','#a78bfa','#fb923c'];
  return `<div class="cf">${Array.from({length:30},(_,i)=>`<i style="--x:${Math.round(Math.random()*100)}%;--d:${(Math.random()*.8).toFixed(2)}s;--r:${Math.round(Math.random()*720-360)}deg;--c:${cols[i%cols.length]}"></i>`).join('')}</div>`;
}
function bars(u){
  return `<div class="ur-axis">${AK.map(k=>{ const p=Math.max(5,Math.min(100,(u[k]+6)/12*100));
    return `<div class="r"><span class="n">${AX[k][2]} ${AX[k][0]}</span><div class="bar"><i style="width:${p}%;background:${AX[k][1]}"></i></div></div><div class="ends"><span>${AX[k][3]}</span><span>${AX[k][4]}</span></div>`; }).join('')}</div>`;
}
const AREAS={RT:['未来へ引っぱる先導者','right:.5rem;top:1.7rem'],LT:['空気を読む感性派','left:.5rem;top:1.7rem'],LB:['静かに芯を貫く支柱','left:.5rem;bottom:1.7rem'],RB:['突き詰めて形にする職人','right:.5rem;bottom:1.7rem']};
function officialPoint(u){ /* 診断結果に近い元素の位置から、あなたの位置を求める */
  const r=judge(u).slice(0,3); let w=0,x=0,y=0;
  r.forEach(o=>{ const p=MAPPOS[o.e.k]; const q=1/(0.5+o.d); w+=q; x+=p[0]*q; y+=p[1]*q; });
  return [x/w,y/w];
}
function officialMap(hlk,small){
  const u=myScore(); let meHtml='';
  if(u){ const p=officialPoint(u); meHtml=`<div class="mp-me" style="left:${p[0]}%;top:${p[1]}%"><b>⭐</b><span>あなた</span></div>`; }
  const labs=[['感じ取る ▲','left:50%;top:.3rem;margin-left:.4rem'],['▼ 突き詰める','left:50%;bottom:.3rem;margin-left:.4rem'],['◀ じっくり観察','left:.4rem;top:50%;margin-top:.3rem'],['すぐ動く ▶','right:.4rem;top:50%;margin-top:.3rem']];
  return `<div class="mp ${small?'sm':''}">${Object.keys(AREAS).map(q=>`<div class="mp-q" style="${AREAS[q][1]}">${AREAS[q][0]}</div>`).join('')}${labs.map(l=>`<div class="mp-l" style="${l[1]}">${l[0]}</div>`).join('')}
    ${EL.map(e=>{ const p=MAPPOS[e.k]; return `<button class="mp-a ${e.k===hlk?'hl':''}" style="left:${p[0]}%;top:${p[1]}%" onclick="urGo('detail','${e.k}')"><div class="av">${im(e.k)}</div><i>${e.k}</i></button>`; }).join('')}${meHtml}</div>`;
}
function mapBox(mode,hlk,small){
  if(mode===2) return officialMap(hlk,small);
  const xi=mode===0?0:1, yi=mode===0?3:2, lab=mode===0?[['内向き','left:.4rem;top:50%;margin-top:.3rem'],['外向き','right:.4rem;top:50%;margin-top:.3rem'],['計画派','left:50%;top:.3rem;margin-left:.4rem'],['直感派','left:50%;bottom:.3rem;margin-left:.4rem']]:[['マイペース','left:.4rem;top:50%;margin-top:.3rem'],['気づき上手','right:.4rem;top:50%;margin-top:.3rem'],['やり抜く','left:50%;top:.3rem;margin-left:.4rem'],['柔軟','left:50%;bottom:.3rem;margin-left:.4rem']];
  const quad=mode===0?[['外向き×計画派','right:.5rem;top:1.7rem'],['内向き×計画派','left:.5rem;top:1.7rem'],['内向き×直感派','left:.5rem;bottom:1.7rem'],['外向き×直感派','right:.5rem;bottom:1.7rem']]:[['気づき×やり抜く','right:.5rem;top:1.7rem'],['マイペース×やり抜く','left:.5rem;top:1.7rem'],['マイペース×柔軟','left:.5rem;bottom:1.7rem'],['気づき×柔軟','right:.5rem;bottom:1.7rem']];
  const pts=EL.map(e=>({k:e.k,x:6+norm(e.c[xi])*88,y:6+(1-norm(e.c[yi]))*88}));
  const md=small?13:11;
  for(let it=0;it<90;it++){ for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){ const a=pts[i],b=pts[j]; let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01; if(d<md){ const f=(md-d)/2/d; a.x-=dx*f; a.y-=dy*f; b.x+=dx*f; b.y+=dy*f; } }
    pts.forEach(p=>{ p.x=Math.max(7,Math.min(93,p.x)); p.y=Math.max(8,Math.min(90,p.y)); }); }
  const u=myScore(); let meHtml='';
  if(u){ const mx=Math.max(5,Math.min(95,norm(u[AK[xi]])*100)), my=Math.max(6,Math.min(93,(1-norm(u[AK[yi]]))*100));
    meHtml=`<div class="mp-me" style="left:${mx}%;top:${my}%"><b>⭐</b><span>あなた</span></div>`; }
  return `<div class="mp ${small?'sm':''}">${quad.map(q=>`<div class="mp-q" style="${q[1]}">${q[0]}</div>`).join('')}${lab.map(l=>`<div class="mp-l" style="${l[1]}">${l[0]}</div>`).join('')}
    ${pts.map(p=>`<button class="mp-a ${p.k===hlk?'hl':''}" style="left:${p.x}%;top:${p.y}%" onclick="urGo('detail','${p.k}')"><div class="av">${im(p.k)}</div><i>${p.k}</i></button>`).join('')}${meHtml}</div>`;
}
function result(){
  const g=saved(); if(!g){ scr='hub'; return hub(); }
  const u=g.uranaiScore||{E:0,A:0,S:0,C:0}, r=judge(u), e=r[0].e, ac=dom(e);
  const rk=ranking(e.k).slice(0,3);
  const circ=`<div class="rs-ring" style="--p:${r[0].pct};--ac:${ac}"><svg viewBox="0 0 100 100" width="100%" height="100%"><circle class="bg" cx="50" cy="50" r="45"/><circle class="fg" cx="50" cy="50" r="45"/></svg><div><small>適合度</small><b>${r[0].pct}%</b></div></div>`;
  return frame('🎉 診断結果',`${confetti()}
    <div class="rs-card" style="--ac:${ac};--acg:${ac}66">
      <div class="rs-tile"><small>${e.z}</small><b>${e.k}</b></div>
      <span class="rs-lbl">あなたに最も近いレアアース</span>
      <h2>${e.e} ${e.n}</h2>
      <div class="rs-art">${im(e.k,'art')}</div>
      <div class="rs-catch">「${e.catch}」</div>
      <div class="rs-short">${e.short}</div>
      <div class="chips">${traits(e)}</div>${circ}
    </div>
    <div class="sec"><h4>📝 あなたの性格</h4><div class="pnl light">${e.long.replace(/\n/g,'<br>')}</div></div>
    <div class="sec"><h4>📊 あなたのタイプ</h4><div class="pnl">${bars(u)}</div></div>
    <div class="sec"><h4>🗺️ 17元素の中のあなたの位置</h4>${mapBox(2,e.k,true)}
      <button class="ur-sub" onclick="urGo('map',null,true)">相関図を大きく見る</button></div>
    <div class="sec"><h4>🤝 次に近い元素</h4><div class="nearr">${r.slice(1,3).map(x=>`<button onclick="urGo('detail','${x.e.k}')">${av(x.e.k)}${x.e.n}<small>近さ ${x.pct}%</small></button>`).join('')}</div></div>
    <div class="sec"><h4>💞 あなたと相性がいい元素</h4>${rk.map((x,i)=>rankRow(x,i,e.k)).join('')}
      <button class="ur-main" onclick="urGo('compat',null,true)">💞 相性診断へ</button></div>
    <div class="ur-row" style="margin-top:.8rem"><button class="ur-sub" onclick="urShare()">📋 結果をコピー</button><button class="ur-sub" onclick="urShareX()">𝕏 でシェア</button></div>
    <button class="ur-sub" onclick="urStart()">🔄 もう一度診断する</button>
    <button class="ur-sub" onclick="closeUranai()">🏠 ホームに戻る</button>`,'hub');
}
function shareText(){ const e=BY[myK()]; return `私の元素は【${e.n}】でした！「${e.catch}」\n#レアアースクラフト #レアアース性格診断\n${URL_SHARE}`; }
window.urShare=function(){
  const t=shareText();
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(()=>{ try{ toast('📋 結果をコピーしました！'); }catch(e){} }).catch(()=>{ prompt('コピーして使ってね',t); });
  else prompt('コピーして使ってね',t);
};
window.urShareX=function(){ window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(shareText()),'_blank','noopener'); };

/* ───────── 図鑑・詳細 ───────── */
function zukan(){
  const k=myK(); let list=EL.slice().sort((a,b)=>a.z-b.z);
  if(zsort==='compat'&&k){ const m={}; ranking(k).forEach((x,i)=>m[x.e.k]=i); list.sort((a,b)=>(a.k===k?-1:b.k===k?1:m[a.k]-m[b.k])); }
  return frame('📖 全17キャラ図鑑',`<div class="ur-lead" style="text-align:center">タップすると、性格やアドバイス、相性が見られるよ！</div>
    <div class="seg"><button class="${zsort==='no'?'on':''}" onclick="urZ('no')">原子番号順</button><button class="${zsort==='compat'?'on':''}" onclick="urZ('compat')">${k?'相性がいい順':'相性順（診断すると使えるよ）'}</button></div>
    <div class="zk">${list.map(e=>{ const c=k&&e.k!==k?compat(k,e.k):null; return `<button class="${e.k===k?'me':''}" onclick="urGo('detail','${e.k}')"><span class="no">${e.z}</span>${e.k===k?'<span class="bd">⭐</span>':c&&c.off?'<span class="bd">💞</span>':''}<div class="av">${im(e.k)}</div><b>${e.n}</b><small>${c&&zsort==='compat'?'相性 '+c.score+'%':e.k}</small></button>`; }).join('')}</div>
    <div class="ur-note">⭐＝あなたの元素　💞＝公式ランキングの組み合わせ（あなたとの相性）</div>`,'zukan');
}
window.urZ=function(m){ if(m==='compat'&&!myK()){ try{ toast('🔮 診断すると使えるよ'); }catch(e){} return; } zsort=m; draw(true); };
function detail(k){
  const e=BY[k], me=myK(), bx=ranking(k)[0], p=bx.e, bpr=bx.c.pr?bx.c.pr.r:'タイプの組み合わせから見て、いちばん相性がよさそうなパートナーです。';
  const bars4=`<div class="ur-axis">${AK.map((a,i)=>{ const pc=Math.max(5,Math.min(100,(e.c[i]+6)/12*100)); return `<div class="r"><span class="n">${AX[a][2]} ${AX[a][0]}</span><div class="bar"><i style="width:${pc}%;background:${AX[a][1]}"></i></div></div><div class="ends"><span>${AX[a][3]}</span><span>${AX[a][4]}</span></div>`; }).join('')}</div>`;
  return frame(`${e.e} ${e.n}`,`<div class="dt-hero"><div class="dt-art">${im(k,'art')}</div>
    <div class="dt-name">${e.n}（${e.k}）</div><span class="dt-z">原子番号 ${e.z}</span>
    <div class="dt-catch">「${e.catch}」</div><div style="font-weight:bold">${e.short}</div>
    <div class="chips" style="margin-top:.4rem">${traits(e)}</div></div>
    <div class="sec"><h4>📝 性格とアドバイス</h4><div class="pnl light dt-long">${e.long.replace(/\n/g,'<br>')}</div></div>
    <div class="sec"><h4>📊 この元素のタイプ</h4><div class="pnl">${bars4}</div></div>
    <div class="sec"><h4>💞 いちばん相性のいいパートナー</h4><div class="pnl"><div class="pt" onclick="urGo('detail','${p.k}')">${av(p.k)}<div><b>${p.e} ${p.n}</b><p>${bpr}</p></div></div></div></div>
    <div class="sec">${me&&me!==k?`<button class="ur-main" onclick="urCmp('${me}','${k}')">💞 あなた（${BY[me].n}）との相性を見る</button>`:me===k?`<div class="pnl" style="text-align:center">⭐ これがあなたの元素です！</div>`:`<button class="ur-main" onclick="urStart()">🔮 診断して、${e.n}との相性を見る</button>`}
      <button class="ur-sub" onclick="urCmpPick('${k}')">💞 ほかの元素との相性を見る</button>
      <button class="ur-sub" onclick="urMapFocus('${k}')">🗺️ 相関図でこの元素の場所を見る</button></div>`,'zukan');
}
window.urMapFocus=function(k){ hl=k; urGo('map',null,true); };

/* ───────── 相関図 ───────── */
function mapScreen(){
  const k=hl||myK();
  return frame('🗺️ 17元素 位置相関図',`<div class="seg"><button class="${mapMode===2?'on':''}" onclick="urMapMode(2)">🗺️ 公式</button><button class="${mapMode===0?'on':''}" onclick="urMapMode(0)">⚡行動×🧭計画</button><button class="${mapMode===1?'on':''}" onclick="urMapMode(1)">👀気づき×🔥粘り</button></div>
    ${mapBox(mapMode,k,false)}
    <div class="ur-note">キャラをタップすると詳しく見られるよ。${myScore()?'⭐があなたの位置です。':'診断すると、⭐であなたの位置も表示されるよ！'}<br>※「公式」は公式サイトの17 ELEMENTS MAPと同じ配置です。ほかの2つは、診断の4つの軸で並べた地図です。</div>
    ${myK()?'':`<button class="ur-main" onclick="urStart()">🔮 診断して、自分の位置を知る</button>`}`,'map');
}
window.urMapMode=function(m){ mapMode=m; draw(true); };

/* ───────── 相性診断 ───────── */
function rankRow(x,i,a){
  const t=tier(x.c.score);
  return `<button class="rk" onclick="urCmp('${a}','${x.e.k}')"><span class="no">${i<3?['🥇','🥈','🥉'][i]:i+1}</span>${av(x.e.k)}<div class="nm">${x.e.n}<small>${x.c.off&&x.c.score<93?'💞 公式ペア　':''}${t[0]}${x.c.rank?'（公式'+x.c.rank+'位）':''}</small><div class="sb"><i style="width:${x.c.score}%"></i></div></div><span class="sc">${x.c.score}</span></button>`;
}
function pickGrid(fn,sel,cols4){
  return `<div class="zk ${cols4?'g4':''}">${EL.slice().sort((a,b)=>a.z-b.z).map(e=>`<button class="${e.k===sel?'sel':''}" onclick="${fn}('${e.k}')"><div class="av">${im(e.k)}</div><b>${e.n}</b></button>`).join('')}</div>`;
}
function compatHub(){
  const a=cmpA||myK(), A=a&&BY[a];
  const pairs=PAIRS.map((p,i)=>{ const x=BY[p.a],y=BY[p.b],mine=(a&&(p.a===a||p.b===a)); return `<button class="pr ${mine?'mine':''}" onclick="urCmp('${p.a}','${p.b}')"><b style="width:1.6rem;text-align:center;flex-shrink:0">${i+1}</b><div class="av">${im(p.a)}</div><em>×</em><div class="av">${im(p.b)}</div><div style="flex:1"><b>${x.n} × ${y.n}</b><br>${p.r}</div></button>`; }).join('');
  return frame('💞 相性診断',`
    ${A?`<div class="ur-me">${av(a)}<div style="flex:1"><small>あなたの元素${a===myK()?'':'（おためし中）'}</small><b>${A.e} ${A.n}（${A.k}）</b></div><button class="ur-back" onclick="urCmpMe()">変える</button></div>
    <div class="sec"><h4>① 相手をえらぶと、相性がわかるよ</h4>${pickGrid('urCmpTo',null,true)}</div>
    <div class="sec"><h4>② ${A.n}と相性がいい元素ベスト3</h4>${ranking(a).slice(0,3).map((x,i)=>rankRow(x,i,a)).join('')}
      <button class="ur-main" onclick="urGo('rank',null)">📊 全16元素の相性ランキングを見る</button></div>`
    :`<div class="ur-guide"><img src="chara0_Y.png" alt="" onerror="this.style.visibility='hidden'"><div class="ur-say">「あなたの元素をえらんでね！診断をしていなくても、好きな元素でためせるよ」</div></div>
    ${pickGrid('urCmpSetMe',null,true)}<button class="ur-main" onclick="urStart()">🔮 まず診断して、自分の元素を知る</button>`}
    <div class="sec"><h4>🌟 公式 相性ランキング${PAIRS.length}組</h4>${pairs}<div class="ur-note">${A?'黄色のわくは、あなたの元素が入っている組み合わせです。':''}</div></div>
    <div class="ur-note">※「公式ランキング」の組み合わせは、公式サイトで選ばれた特別なペアです。それ以外の相性は、17元素のタイプから計算した目安で、楽しむための占いです。</div>`,'compat');
}
window.urCmpMe=function(){ cmpA=null; scr='compatPick'; draw(); };
window.urCmpSetMe=function(k){ cmpA=k; scr='compat'; draw(); };
function compatPickMe(){
  return frame('💞 あなたの元素をえらぶ',`<div class="ur-lead" style="text-align:center">あなたの元素（または、ためしたい元素）をえらんでね</div>${pickGrid('urCmpSetMe',cmpA||myK(),true)}`,'compat');
}
window.urCmpTo=function(k){ const a=cmpA||myK(); if(a) urCmp(a,k); };
window.urCmpPick=function(a){ cmpA=a; urGo('compat',null,true); };
window.urCmp=function(a,b){ cmpA=a; urGo('cmp',{a,b}); };
function cmpScreen(){
  const {a,b}=cur, A=BY[a], B=BY[b], c=compat(a,b), t=c.same?['🪞 同じ元素どうし','#a5b4fc']:tier(c.score);
  const offs=[];
  if(c.pr) offs.push(`<div class="cp-off"><b>🌟 公式 相性ランキング ${PAIRS.length}組中 第${c.rank}位</b>${c.pr.r}</div>`);
  const comment=c.same?`同じ元素どうし。考え方や感じ方がそっくりで、言わなくても通じ合える仲間です。ただ、似ているからこそ、同じところでつまずくことも。`:
    c.score>=93?'お互いの足りないところを自然に補い合える、特別な組み合わせ！いっしょにいるだけで力が出ます。':
    c.score>=80?'ペースや考え方がうまくかみ合う、とても相性のいいふたりです。':
    c.score>=68?'ちがいを楽しめば、どんどん仲良くなれる組み合わせです。':
    c.score>=55?'ふつうの相性。おたがいの得意・不得意を知ると、ぐっと近づきます。':
    '考え方のちがいが大きい、刺激的なふたり。ぶつかることもあるけれど、新しい発見がたくさんあります。';
  return frame('💞 相性診断の結果',`${confetti()}
    <div class="cp-top"><div class="who"><div class="av">${im(a)}</div>${A.n}</div><div class="cp-heart">💗</div><div class="who"><div class="av">${im(b)}</div>${B.n}</div></div>
    <div class="rs-card" style="--ac:${t[1]};--acg:${t[1]}66"><div class="cp-tier" style="color:${t[1]}">${t[0]}</div>
      <div class="rs-ring" style="--p:${c.score};--ac:${t[1]}"><svg viewBox="0 0 100 100" width="100%" height="100%"><circle class="bg" cx="50" cy="50" r="45"/><circle class="fg" cx="50" cy="50" r="45"/></svg><div><small>相性</small><b>${c.score}%</b></div></div>
      <div style="font-size:.8rem;line-height:1.6">${comment}</div></div>
    <div class="sec">${offs.join('')}</div>
    <div class="sec"><h4>🔍 タイプ別の相性ポイント</h4><div class="pnl">${AK.map((k,i)=>`<div class="cp-axis"><b>${AX[k][2]} ${AX[k][0]}</b><span>${axisLine(a,i,A,B)}</span></div>`).join('')}</div></div>
    <div class="ur-row" style="margin-top:.8rem"><button class="ur-sub" onclick="urGo('detail','${b}')">${B.n}を見る</button><button class="ur-sub" onclick="urGo('detail','${a}')">${A.n}を見る</button></div>
    <button class="ur-main" onclick="urGo('compat',null,true)">💞 ほかの相手をえらぶ</button>
    <button class="ur-sub" onclick="urGo('rank',null)">📊 ${A.n}の相性ランキング</button>`,'compat');
}
function rankScreen(){
  const a=cmpA||myK(), A=BY[a], rk=ranking(a);
  return frame(`📊 ${A.n}の相性ランキング`,`<div class="ur-lead" style="text-align:center">${A.e} ${A.n}と相性がいい順です。タップで詳しく！</div>${rk.map((x,i)=>rankRow(x,i,a)).join('')}
    <div class="ur-note">💞＝公式ランキングの組み合わせ。それ以外は、タイプから計算した目安です。</div>`,'compat');
}

/* ───────── 描画の切り替え ───────── */
function draw(keep){
  let h;
  if(scr==='quiz') h=quiz();
  else if(scr==='loading') h=loading();
  else if(scr==='result') h=result();
  else if(scr==='zukan') h=zukan();
  else if(scr==='detail') h=detail(cur);
  else if(scr==='map') h=mapScreen();
  else if(scr==='compat') h=compatHub();
  else if(scr==='compatPick') h=compatPickMe();
  else if(scr==='cmp') h=cmpScreen();
  else if(scr==='rank') h=rankScreen();
  else { scr='hub'; h=hub(); }
  put(h,keep===true);
}

window.openGameUranai=function(){
  try{ closeModal(); }catch(e){}
  scr='hub'; stk=[]; idx=0; ans=[]; lock=false; cur=null; cmpA=null; hl=null; tok++;
  draw(); ov.style.display='flex';
  try{ if(bgm) bgm.pause(); }catch(e){}
  try{ if(!isMuted) au.play().catch(()=>{}); }catch(e){}
};
window.closeUranai=function(){
  tok++; ov.style.display='none'; au.pause(); au.currentTime=0;
  try{ if(!isMuted && bgm) bgm.play().catch(()=>{}); }catch(e){}
};
window.calcGameUranai=function(){ if(ans.length===QS.length) finish(); }; // 旧関数名の互換
})();
