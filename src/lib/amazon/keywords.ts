// Creators API検索で使う許可リスト(項目ID→検索語)。公開プロキシ化を避けるため、ここにある項目だけ検索できる。
// ページ側の「Amazonでも探す」枠の項目IDと一致させる。展開はユーザーの指示があったカテゴリーのみ(現状: 発電機)。
export const AMAZON_SEARCH_ITEMS: Record<string, string> = {
  generator: "インバーター発電機",
  "power-station": "ポータブル電源",
};
