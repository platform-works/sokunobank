// Creators API検索で使う許可リスト(項目ID→検索語)。公開プロキシ化を避けるため、ここにある項目だけ検索できる。
// ページ側の「Amazonでも探す」枠の項目IDと一致させる。展開はユーザーの指示があったカテゴリーのみ(現状: 発電機)。
import { BRAND_ITEMS } from "./brands";
import { BIZ_SEARCH_ITEMS } from "./bizKeywords";

export const AMAZON_SEARCH_ITEMS: Record<string, string> = {
  ...BRAND_ITEMS,
  ...BIZ_SEARCH_ITEMS,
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
  "mobile-projector": "モバイルプロジェクター 小型 バッテリー内蔵",
  "projector-screen": "プロジェクタースクリーン",
  "hdmi-cable": "HDMIケーブル",
  // オフィスチェアページ(2026-12-18、ユーザー指示でAmazon主体に)
  "office-chair": "オフィスチェア",
  "ergonomic-chair": "エルゴノミクスチェア",
  "chair-mat": "チェアマット",
  footrest: "フットレスト デスク下",
  // プリンター・複合機ページ(2026-12-18、ユーザー指示でAmazon主体に)
  "printer": "プリンター 複合機",
  "laser-printer": "レーザープリンター",
  "copy-paper": "コピー用紙 A4",
  "printer-cable": "USBプリンターケーブル",
  // シュレッダーページ(2026-12-18、ユーザー指示でAmazon主体に)
  "shredder": "シュレッダー",
  "office-shredder": "業務用シュレッダー",
  "shredder-care": "シュレッダー メンテナンスシート",
  "shredder-bag": "シュレッダー用ゴミ袋",
  // ホワイトボードページ(2026-12-18、ユーザー指示でAmazon主体に)
  "whiteboard": "ホワイトボード 脚付き",
  "wall-whiteboard": "ホワイトボード 壁掛け",
  "marker": "ホワイトボードマーカー",
  "eraser": "ホワイトボード イレーザー",
  // オフィスデスク・書庫ページ(2026-12-18、ユーザー指示でAmazon主体に)
  "office-desk": "オフィスデスク",
  "cabinet": "書庫 キャビネット",
  "cable-tray": "ケーブルトレー デスク下",
  "desk-mat": "デスクマット",
  // 胡蝶蘭ページ(2026-12-18、ユーザー指示でAmazon主体に)
  "orchid": "胡蝶蘭 3本立ち",
  "midi-orchid": "ミディ胡蝶蘭",
  "foliage": "観葉植物 開店祝い",
  "preserved": "プリザーブドフラワー 開店祝い",
  // 炊飯器ページ(2026-12-18、ユーザー指示でAmazon主体に)
  "rice-cooker": "炊飯器",
  "pressure-ih": "圧力IH炊飯器",
  "rice-bin": "米びつ",
  "kitchen-rack": "炊飯器ラック スライド棚",
  // テレビページ(2026-12-18、ユーザー指示でAmazon主体に)
  "tv": "4Kテレビ",
  "small-tv": "テレビ 32型",
  "tv-stand": "テレビスタンド",
};
