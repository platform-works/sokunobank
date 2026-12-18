// Creators API検索で使う許可リスト(項目ID→検索語)。公開プロキシ化を避けるため、ここにある項目だけ検索できる。
// ページ側の「Amazonでも探す」枠の項目IDと一致させる。展開はユーザーの指示があったカテゴリーのみ(現状: 発電機)。
export const AMAZON_SEARCH_ITEMS: Record<string, string> = {
  generator: "インバーター発電機",
  "power-station": "ポータブル電源",
  // 「Amazonでも探す」枠のイメージ画像用(検索リンクとは別に、商品そのものが先頭に出る語を使う)
  "extension-cord": "延長コード 屋外 20m",
  "fuel-can": "ガソリン携行缶",
  // PCモニターページ(2026-12-18、ユーザー指示でAmazon主体に)
  monitor: "PCモニター",
  "mobile-monitor": "モバイルモニター",
  "monitor-arm": "モニターアーム",
  "video-cable": "DisplayPort ケーブル",
  // 会議用プロジェクターページ(2026-12-18、ユーザー指示でAmazon主体に)
  projector: "ビジネスプロジェクター",
  "mobile-projector": "モバイルプロジェクター",
  "projector-screen": "プロジェクタースクリーン",
  "hdmi-cable": "HDMIケーブル",
  // オフィスチェアページ(2026-12-18、ユーザー指示でAmazon主体に)
  "office-chair": "オフィスチェア",
  "ergonomic-chair": "エルゴノミクスチェア",
  "chair-mat": "チェアマット",
  footrest: "フットレスト デスク下",
};
