// Amazon Creators API(日本)の正規化済み商品。取得できない項目は null(値を捏造しない)。
// Yahoo!/楽天のデータとは型・出典を分離して持つ。

export interface AmazonProduct {
  source: "amazon";
  asin: string;
  name: string;
  /** アソシエイトタグ付きの商品ページURL(APIが返すdetailPageURL) */
  detailPageUrl: string | null;
  /** 画像はCreators APIの公式取得分のみ。自社ホスティング禁止 */
  imageUrl: string | null;
  /** 円。取得できなければ null */
  price: number | null;
  /** 取得時点の表示用価格文字列(例: ¥12,800) */
  priceDisplay: string | null;
}

export type AmazonErrorKind = "no_credentials" | "auth" | "wrong_parameter" | "forbidden" | "rate_limited" | "timeout" | "network" | "parse" | "server";

export class AmazonApiError extends Error {
  constructor(public kind: AmazonErrorKind, message: string, public status?: number) {
    super(message);
    this.name = "AmazonApiError";
  }
}
