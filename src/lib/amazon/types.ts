// Amazon Creators API(日本)の正規化済み商品。取得できない項目は null(値を捏造しない)。
// Yahoo!/楽天のデータとは型・出典を分離して持つ。

export interface AmazonProduct {
  source: "amazon";
  asin: string;
  name: string;
  /** アソシエイトタグ付きの商品ページURL(APIが返すdetailPageURL) */
  detailPageUrl: string | null;
  /** 画像はCreators APIの公式取得分のみ。自社ホスティング禁止(大: 500px程度) */
  imageUrl: string | null;
  brand: string | null;
  /** 在庫の区分(IN_STOCK等)と表示文言(例: 在庫あり。) */
  stockType: string | null;
  stockMessage: string | null;
  /** 付与ポイント(Amazonポイント) */
  points: number | null;
  /** 販売元(例: Amazon.co.jp) */
  seller: string | null;
  /** Amazonが提供する商品の特徴(箇条書き)。そのまま表示し、加工・要約しない */
  features: string[];
  /** 色(取得できた場合) */
  color: string | null;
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
