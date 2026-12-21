// 法人の緊急調達ページ(/lp/biz/<slug>/)の内容(2026-12-19、ユーザー指示。市場調査の上位10市場のうち、ページが無かった7市場)。
// 広告の着地用で、noindex・sitemap対象外。公的な数値・制度は、本文を読んで確認できたもの(sources)だけを書く。

export interface BizCalcField { id: string; label: string; value: string; type?: "number" | "date" }
export interface BizPage {
  slug: string;
  name: string;
  h1: string;
  title: string;
  lead: string;
  checkHeading: string;
  checks: { item: string; detail: string }[];
  calc?: { kind: "budget" | "stock" | "perUnit" | "spare" | "deadline"; heading: string; note: string; fields: BizCalcField[] };
  /** 直行ボタンの下に出す、種類別のAmazon検索リンク */
  quickLinks?: { label: string; keyword: string }[];
  links: { label: string; keyword: string }[];
  faq: { question: string; answer: string }[];
  sources?: { label: string; url: string }[];
  related: { label: string; href: string }[];
}

export const BIZ_PAGES: BizPage[] = [
  {
    slug: "laptop",
    name: "法人向けノートPC",
    h1: "法人向けノートPCを台数と予算から選ぶ",
    title: "法人向けノートPCのまとめ買い｜発注前の確認点",
    lead: "急な増員や故障の買い替えで、ノートPCを数台そろえたい担当者向けです。発注前に確認する点を整理し、Amazonの商品を表示しています。",
    checkHeading: "発注前に確認すること",
    checks: [
      { item: "OSのエディション", detail: "社内の管理機能を使う場合は、Windows 11 Proかどうかを商品ページで確認します。" },
      { item: "メモリと保存容量", detail: "使う業務ソフトの必要条件を先に確認し、後から増やせるかも見ます。" },
      { item: "Officeの有無", detail: "付属する版と、法人で使える利用条件を確認します。" },
      { item: "保証と修理", detail: "保証の期間、修理の受付方法、代替機の有無をメーカーの案内で確認します。" },
      { item: "領収書・請求書", detail: "経理で必要な書類が発行できるかを、購入前に確認します。" },
      { item: "接続端子", detail: "今のモニター・有線LAN・周辺機器がそのまま使えるかを確認します。" },
    ],
    calc: { kind: "budget", heading: "台数と予算の早見", note: "入力した金額を掛け合わせた目安です。商品の価格ではありません。", fields: [{ id: "a", label: "台数", value: "3" }, { id: "b", label: "1台の予算(円)", value: "150000" }] },
    links: [{ label: "ノートパソコン(法人向け)", keyword: "ノートパソコン 法人向け" }, { label: "ノートPC用のマウス・周辺機器", keyword: "ワイヤレスマウス まとめ買い" }, { label: "USB-Cドッキングステーション", keyword: "ドッキングステーション USB-C" }],
    faq: [
      { question: "数台まとめて急ぎで購入したい場合、何を先に決めますか?", answer: "台数、必要なOSとOffice、使い始めたい日の順に決めると候補を絞れます。届く日は商品ごとに違うため、各商品ページで確認してください。" },
      { question: "法人の経費として購入できますか?", answer: "経理上の扱いと必要書類は会社ごとに異なります。社内の担当者や税理士に確認してください。" },
    ],
    related: [{ label: "PCモニターを比較する", href: "/categories/monitor/" }, { label: "プリンター・複合機を比較する", href: "/categories/printer/" }],
  },
  {
    slug: "emergency-food",
    name: "法人向け保存水・非常食",
    h1: "会社の備蓄を人数と日数から計算する(保存水・非常食)",
    title: "法人向け保存水・非常食｜備蓄量の計算",
    lead: "総務の担当者が、従業員分の保存水と非常食をそろえるためのページです。必要量を計算してから、Amazonの商品を確認できます。",
    checkHeading: "手配する前に確認すること",
    checks: [
      { item: "必要量の目安", detail: "勤務地の自治体が出している事業所向けの最新資料で、日数と1人あたりの量を確認します。" },
      { item: "賞味期限", detail: "期限の年数と、入れ替えの担当者・時期を決めておきます。" },
      { item: "保管場所", detail: "箱の寸法と重さを確認し、置ける場所と床の耐荷重を確かめます。" },
      { item: "調理の要否", detail: "水や熱源がなくても食べられるか、食器が必要かを確認します。" },
      { item: "アレルギー表示", detail: "原材料とアレルギー表示を商品ページで確認します。" },
    ],
    calc: { kind: "stock", heading: "必要量の計算", note: "初期値は仮の値です。自治体や社内の方針に合わせて書き換えてください。", fields: [{ id: "a", label: "人数", value: "20" }, { id: "b", label: "日数", value: "3" }, { id: "c", label: "水(L/人・日)", value: "3" }, { id: "d", label: "食事(食/人・日)", value: "3" }] },
    links: [{ label: "非常食セット(法人向け)", keyword: "非常食 法人向け" }, { label: "携帯トイレ・簡易トイレ", keyword: "簡易トイレ 大容量 備蓄" }, { label: "アルミブランケット", keyword: "アルミブランケット 防災 まとめ買い" }],
    faq: [
      { question: "従業員の備蓄は何日分が必要ですか?", answer: "勤務地の自治体の条例や指針で確認してください。東京都は事業者向けの帰宅困難者対策の案内を公開しています。" },
      { question: "食品はまとめて買うと何を確認すればよいですか?", answer: "賞味期限の残り、内容量、アレルギー表示、返品条件を商品ページで確認してください。" },
    ],
    sources: [{ label: "東京都防災ホームページ「帰宅困難者対策(事業者向け)」", url: "https://www.bousai.metro.tokyo.lg.jp/kitaku_portal/1000048/index.html" }],
    related: [{ label: "発電機・ポータブル電源を比較する", href: "/categories/generator/" }],
  },
  {
    slug: "event-tent",
    name: "イベントテント",
    h1: "イベントテントを開催日から逆算して選ぶ",
    title: "イベントテントの選び方｜サイズと固定の確認",
    lead: "出店や行事の開催日が決まっていて、テントを用意したい担当者向けです。サイズと固定方法を確認してから、Amazonの商品を確認できます。",
    checkHeading: "選ぶ前に確認すること",
    checks: [
      { item: "区画の寸法", detail: "主催者の区画の幅と奥行きに、脚の広がりを含めて収まるかを確認します。" },
      { item: "固定方法", detail: "会場でペグが打てるかを確認し、打てない場合は重りを用意します。" },
      { item: "横幕", detail: "日よけや雨よけに必要か、付属するか別売りかを確認します。" },
      { item: "重さと人数", detail: "収納時の寸法と重さ、設営に必要な人数を確認します。" },
      { item: "中止の基準", detail: "風が強い日は設営しない基準を、事前に決めておきます。取扱説明書の使用条件に従ってください。" },
    ],
    calc: { kind: "deadline", heading: "到着しておきたい日の目安", note: "試し組み立てや不足品の手配の日数を引いた日付です。配送日は各商品ページで確認してください。", fields: [{ id: "a", label: "開催日", value: "", type: "date" }, { id: "b", label: "余裕を持つ日数", value: "3" }] },
    links: [{ label: "テントの横幕", keyword: "タープテント 横幕" }, { label: "折りたたみテーブル", keyword: "折りたたみテーブル イベント" }, { label: "屋外用の電源", keyword: "ポータブル電源 屋外 イベント" }],
    faq: [
      { question: "テントは重りなしで使えますか?", answer: "風で飛ばされるおそれがあります。東京消防庁は、強風時にはテントなどの確実な固定措置を呼びかけています。ペグや重りで固定し、風が強い日は使用を控えてください。" },
      { question: "開催日に間に合うか確認するには?", answer: "商品ページのお届け予定日を、お届け先を指定した状態で確認してください。" },
    ],
    sources: [{ label: "東京消防庁「強風・暴風にご注意ください」", url: "https://www.tfd.metro.tokyo.lg.jp/lfe/bou_topic/kaze.html" }],
    related: [{ label: "発電機・ポータブル電源を比較する", href: "/categories/generator/" }],
  },
  {
    slug: "intercom",
    name: "業務用インカム",
    h1: "業務用インカムを人数と現場の広さから選ぶ",
    title: "業務用インカムの選び方｜台数と確認点",
    lead: "飲食店・ホテル・倉庫・イベントで、複数台のインカムを急ぎで用意したい担当者向けです。確認点を整理し、Amazonの商品を表示しています。",
    checkHeading: "選ぶ前に確認すること",
    checks: [
      { item: "免許・登録の要否", detail: "無線の方式で異なります。製品の表示と総務省の案内を確認してください。" },
      { item: "技適マーク", detail: "国内で使える製品かどうか、技適マークの表示を確認します。" },
      { item: "通信できる範囲", detail: "壁や階の多い現場では届く範囲が短くなります。現場で試せる返品条件も確認します。" },
      { item: "既存機との互換", detail: "今ある機種と一緒に使う場合は、チャンネルや方式が合うかをメーカーに確認します。" },
      { item: "イヤホンの端子", detail: "本体の端子形状に合うイヤホンマイクを選びます。" },
      { item: "電池と充電", detail: "勤務時間中もつか、充電器が何台分必要かを確認します。" },
    ],
    calc: { kind: "spare", heading: "必要な台数の目安", note: "同時に働く人数に予備を足した台数です。", fields: [{ id: "a", label: "同時に使う人数", value: "8" }, { id: "b", label: "予備の台数", value: "1" }] },
    links: [{ label: "特定小電力トランシーバー", keyword: "特定小電力トランシーバー 複数台" }, { label: "充電器・予備バッテリー", keyword: "トランシーバー 充電器 連結" }],
    faq: [
      { question: "届いてすぐ使えますか?", answer: "充電とチャンネル合わせが必要です。開店やイベントの前日までに届くように手配し、現場で通話を確認してください。" },
      { question: "異なるメーカー同士で通話できますか?", answer: "方式や設定によって異なります。購入前にメーカーの仕様を確認してください。" },
    ],
    related: [{ label: "ホワイトボードを比較する", href: "/categories/whiteboard/" }],
  },
  {
    slug: "folding-table",
    name: "折りたたみ会議テーブル",
    h1: "折りたたみ会議テーブルを人数と部屋の広さから選ぶ",
    title: "折りたたみ会議テーブル｜台数とサイズの確認",
    lead: "増員やレイアウト変更、行事で、テーブルを急ぎで増やしたい担当者向けです。台数とサイズを確認してから、Amazonの商品を確認できます。",
    checkHeading: "選ぶ前に確認すること",
    checks: [
      { item: "天板の寸法", detail: "1台に座る人数と、置く部屋の通路の幅を考えて決めます。" },
      { item: "搬入経路", detail: "梱包の寸法が、入口・廊下・エレベーターを通るかを確認します。" },
      { item: "組み立て", detail: "完成品か、組み立てが必要かを確認します。" },
      { item: "収納方法", detail: "使わないときに重ねて置けるか(平行スタック)を確認します。" },
      { item: "配送先の条件", detail: "法人宛て限定の商品があります。商品名と商品ページの条件を確認してください。" },
    ],
    calc: { kind: "perUnit", heading: "必要な台数の目安", note: "人数を1台あたりの人数で割り、切り上げた台数です。", fields: [{ id: "a", label: "使う人数", value: "12" }, { id: "b", label: "1台に座る人数", value: "3" }] },
    links: [{ label: "パイプ椅子", keyword: "パイプ椅子 まとめ買い" }, { label: "テーブル用の台車", keyword: "会議テーブル 台車" }],
    faq: [
      { question: "急ぎの場合に確認することは?", answer: "在庫とお届け予定日、組み立ての有無、法人宛て限定かどうかを商品ページで確認してください。" },
      { question: "オフィスデスクとの違いは?", answer: "折りたたみ会議テーブルは、移動や収納を前提にした作りです。固定の執務席にはオフィスデスクも比較してください。" },
    ],
    related: [{ label: "オフィスデスク・書庫を比較する", href: "/categories/office-desk/" }, { label: "オフィスチェアを比較する", href: "/categories/office-chair/" }],
  },
  {
    slug: "work-platform",
    name: "可搬式作業台(足場台)",
    h1: "可搬式作業台・足場台を作業の高さから選ぶ",
    title: "可搬式作業台・足場台の選び方｜発注前の確認点",
    lead: "現場や設備の作業で、作業台が急に必要になった担当者向けです。高さや認定の表示などを確認してから、Amazonの商品を確認できます。",
    checkHeading: "選ぶ前に確認すること",
    checks: [
      { item: "天板の高さ", detail: "作業する位置に無理なく手が届く高さを選びます。調節の幅も確認します。" },
      { item: "最大使用質量", detail: "作業者と持ち物の重さを合わせて、商品の表示を超えないかを確認します。" },
      { item: "認定・表示", detail: "仮設工業会の認定など、現場で求められる表示があるかを確認します。" },
      { item: "手がかり・手すり", detail: "現場のルールで必要な部品が付属するか、別売りかを確認します。" },
      { item: "設置場所", detail: "水平で足元の安定した場所で使えるかを確認し、取扱説明書の使用条件に従います。" },
      { item: "使用前の点検", detail: "ゆるみ・変形・部品の欠けがないかを、使う前に確認します。" },
    ],
    links: [{ label: "手すり付き脚立", keyword: "手すり付き 脚立" }, { label: "作業台の手がかり棒", keyword: "可搬式作業台 手がかり棒" }],
    faq: [
      { question: "足場台と脚立は何が違いますか?", answer: "足場台(可搬式作業台)は、天板の上で作業する前提の作りです。用途と使える範囲は、製品の表示と取扱説明書で確認してください。" },
      { question: "大型の商品はすぐ届きますか?", answer: "大型品は配送の条件が通常と異なる場合があります。商品ページでお届け予定日と受け取り方法を確認してください。" },
    ],
    related: [{ label: "発電機・ポータブル電源を比較する", href: "/categories/generator/" }],
  },
  {
    slug: "industrial-heater",
    name: "業務用ヒーター",
    h1: "業務用ヒーターを使う場所と換気から選ぶ",
    title: "業務用ヒーターの選び方｜換気と電源の確認",
    lead: "工場・倉庫・作業場で、暖房の故障や寒波への対応が必要な担当者向けです。換気と電源を確認してから、Amazonの商品を確認できます。",
    checkHeading: "選ぶ前に確認すること",
    checks: [
      { item: "換気できるか", detail: "燃焼式の暖房は換気が必要です。換気できない場所では使わないでください。" },
      { item: "屋内で使える機種か", detail: "使用できる場所と条件を、取扱説明書と商品ページで確認します。" },
      { item: "暖房の対象面積", detail: "商品に表示された適用面積を、使う場所の広さと比べます。" },
      { item: "電源と燃料", detail: "必要な電圧、燃料の種類、タンク容量と燃焼時間を確認します。" },
      { item: "周囲の可燃物", detail: "必要な離隔を確保できるかを確認します。" },
    ],
    quickLinks: [
      { label: "灯油のジェットヒーター", keyword: "ジェットヒーター 灯油" },
      { label: "対流型の石油ストーブ", keyword: "対流型 石油ストーブ 大型" },
      { label: "燃焼しない電気ヒーター", keyword: "遠赤外線 電気ヒーター 業務用" },
    ],
    links: [{ label: "一酸化炭素警報器", keyword: "一酸化炭素警報器 業務用" }, { label: "灯油缶", keyword: "灯油缶 ポリタンク" }],
    faq: [
      { question: "燃焼式のヒーターを使うときの注意は?", answer: "換気が不足すると一酸化炭素中毒の事故につながります。東京消防庁は十分な換気を呼びかけています。取扱説明書の使用条件を守ってください。" },
      { question: "停電中も使えますか?", answer: "送風や点火に電源が必要な機種があります。必要な電源を商品ページで確認してください。" },
    ],
    sources: [{ label: "東京消防庁「住宅で起きる一酸化炭素中毒事故に注意!」", url: "https://www.tfd.metro.tokyo.lg.jp/lfe/nichijo/co.html" }],
    related: [{ label: "発電機・ポータブル電源を比較する", href: "/categories/generator/" }],
  },
];
