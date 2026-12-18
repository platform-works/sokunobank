// 「即納人気ブランドから探す」の各カードのAmazon検索語(2026-12-18、ユーザー指示でAmazonリンクに変更)。
export const BRAND_SEARCH: Record<string, Record<string, string>> = {
  "generator": {
    "BLUETTI": "ポータブル電源 BLUETTI",
    "Jackery": "ポータブル電源 Jackery",
    "EENOUR": "発電機 EENOUR",
    "EcoFlow": "ポータブル電源 EcoFlow",
    "Anker Solix": "ポータブル電源 Anker Solix",
    "Honda": "発電機 Honda"
  },
  "monitor": {
    "DELL": "PCモニター DELL",
    "I-O DATA": "PCモニター I-O DATA",
    "LG": "PCモニター LG",
    "JAPANNEXT": "PCモニター JAPANNEXT",
    "SANWA SUPPLY": "PCモニター サンワサプライ",
    "Philips": "PCモニター Philips"
  },
  "office-chair": {
    "Ergohuman": "オフィスチェア エルゴヒューマン",
    "FlexiSpot": "オフィスチェア FlexiSpot",
    "SANWA SUPPLY": "オフィスチェア サンワサプライ"
  },
  "printer": {
    "ブラザー": "複合機 ブラザー",
    "キヤノン": "複合機 キヤノン",
    "エプソン": "複合機 エプソン"
  },
  "projector": {
    "Anker": "プロジェクター Anker",
    "Epson": "プロジェクター エプソン",
    "AladdinX": "プロジェクター Aladdin X"
  },
  "shredder": {
    "IRIS OHYAMA": "シュレッダー アイリスオーヤマ",
    "SANWA SUPPLY": "シュレッダー サンワサプライ",
    "明光商会": "シュレッダー 明光商会",
    "ナカバヤシ": "シュレッダー ナカバヤシ"
  }
};

/** API許可リスト上の項目ID */
export const brandItemId = (slug: string, brand: string) => `brand-${slug}-${brand.toLowerCase().replace(/\s+/g, "-")}`;

export const BRAND_ITEMS: Record<string, string> = Object.fromEntries(
  Object.entries(BRAND_SEARCH).flatMap(([slug, m]) => Object.entries(m).map(([brand, keyword]) => [brandItemId(slug, brand), keyword]))
);

/** 画像を出さないカード。検索結果にそのカテゴリーの本体が出ず、別の種類の商品の画像になるもの(2026-12-18に確認) */
export const BRAND_NO_IMAGE = new Set([brandItemId("monitor", "SANWA SUPPLY")]);
