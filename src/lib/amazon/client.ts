import { AmazonApiError, type AmazonProduct } from "./types";
import { AMAZON_TAG } from "../commerce/amazonLink";

// Amazon Creators API(日本)のサーバー側クライアント。
// 認証: OAuth2 client_credentials(Credential ID/Secret)→ Bearerトークン(有効3600秒、メモリ内のみキャッシュ)。
// 商品データ(価格等)はキャッシュを永続化しない。認証情報はログ・エラーメッセージに出さない。
// 呼び出し上限: 初期値1秒1回・1日8,640回(concepts/api-rates、2026-12-18確認)。
// 仕様根拠: https://affiliate.amazon.co.jp/creatorsapi/docs/en-us/get-started/using-curl
// 未確認: searchItemsのパス(/catalog/v1/searchItems は推測)、getItems応答のキー名(itemResults / itemsResult 両表記あり)。

export const TOKEN_ENDPOINT = "https://api.amazon.co.jp/auth/o2/token";
export const API_BASE = "https://creatorsapi.amazon";
export const MARKETPLACE = "www.amazon.co.jp";
const TIMEOUT_MS = 8000;
const MAX_RETRIES = 2;
const MIN_INTERVAL_MS = 1100; // 初期上限の1秒1回を超えない間隔

export interface AmazonEnv {
  AMAZON_CREATORS_CREDENTIAL_ID?: string;
  AMAZON_CREATORS_CREDENTIAL_SECRET?: string;
}

export interface AmazonClientOptions {
  fetchImpl?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
  now?: () => number;
}

const RESOURCES = [
  "itemInfo.title",
  "itemInfo.byLineInfo",
  "itemInfo.features",
  "itemInfo.productInfo",
  "images.primary.large",
  "offersV2.listings.price",
  "offersV2.listings.availability",
  "offersV2.listings.loyaltyPoints",
  "offersV2.listings.merchantInfo",
];

const defaultSleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const str = (v: unknown): string | null => (typeof v === "string" && v.trim() !== "" ? v : null);
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

interface RawItem {
  asin?: string;
  detailPageURL?: string;
  images?: { primary?: { large?: { url?: string }; medium?: { url?: string } } };
  itemInfo?: {
    title?: { displayValue?: string };
    byLineInfo?: { brand?: { displayValue?: string }; manufacturer?: { displayValue?: string } };
    features?: { displayValues?: string[] };
    productInfo?: { color?: { displayValue?: string } };
  };
  offersV2?: {
    listings?: {
      price?: { money?: { amount?: number; displayAmount?: string } };
      availability?: { type?: string; message?: string };
      loyaltyPoints?: { points?: number };
      merchantInfo?: { name?: string };
    }[];
  };
}

export function normalizeItem(raw: RawItem): AmazonProduct | null {
  const asin = str(raw.asin);
  const name = str(raw.itemInfo?.title?.displayValue);
  if (!asin || !name) return null;
  const listing = raw.offersV2?.listings?.[0];
  const money = listing?.price?.money;
  const points = num(listing?.loyaltyPoints?.points);
  const by = raw.itemInfo?.byLineInfo;
  return {
    source: "amazon",
    asin,
    name,
    detailPageUrl: isTrustedAmazonUrl(str(raw.detailPageURL)) ? str(raw.detailPageURL) : null,
    imageUrl: str(raw.images?.primary?.large?.url) ?? str(raw.images?.primary?.medium?.url),
    price: num(money?.amount),
    priceDisplay: str(money?.displayAmount),
    brand: str(by?.brand?.displayValue) ?? str(by?.manufacturer?.displayValue),
    stockType: str(listing?.availability?.type),
    stockMessage: str(listing?.availability?.message),
    points: points !== null && points > 0 ? points : null,
    seller: str(listing?.merchantInfo?.name),
    features: (raw.itemInfo?.features?.displayValues ?? []).filter((f): f is string => typeof f === "string" && f.trim() !== "").slice(0, 6),
    color: str(raw.itemInfo?.productInfo?.color?.displayValue),
  };
}

export function isTrustedAmazonUrl(url: string | null): boolean {
  if (!url) return false;
  try {
    const u = new URL(url);
    return u.protocol === "https:" && (u.hostname === "www.amazon.co.jp" || u.hostname === "amazon.co.jp");
  } catch {
    return false;
  }
}

let token: { value: string; expiresAt: number } | null = null;
let lastCallAt = 0;
/** テスト用 */
export function resetAmazonClientState() {
  token = null;
  lastCallAt = 0;
}

async function getToken(env: AmazonEnv, doFetch: typeof fetch, now: () => number): Promise<string> {
  if (token && token.expiresAt > now() + 60_000) return token.value;
  const id = env.AMAZON_CREATORS_CREDENTIAL_ID;
  const secret = env.AMAZON_CREATORS_CREDENTIAL_SECRET;
  if (!id || !secret) throw new AmazonApiError("no_credentials", "AMAZON_CREATORS_CREDENTIAL_ID / _SECRET が未設定");
  let res: Response;
  try {
    res = await doFetch(TOKEN_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grant_type: "client_credentials", client_id: id, client_secret: secret, scope: "creatorsapi::default" }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new AmazonApiError("network", "Amazon認証サーバーへ接続できない");
  }
  if (!res.ok) throw new AmazonApiError("auth", `Amazon認証エラー(HTTP ${res.status})`, res.status);
  const body = (await res.json().catch(() => null)) as { access_token?: string; expires_in?: number } | null;
  if (!body?.access_token) throw new AmazonApiError("parse", "Amazon認証の応答を解析できない");
  token = { value: body.access_token, expiresAt: now() + (num(body.expires_in) ?? 3600) * 1000 };
  return token.value;
}

async function call(env: AmazonEnv, path: string, payload: Record<string, unknown>, opts: AmazonClientOptions): Promise<any> {
  const doFetch = opts.fetchImpl ?? fetch;
  const sleep = opts.sleep ?? defaultSleep;
  const now = opts.now ?? Date.now;
  const body = JSON.stringify({ ...payload, partnerTag: AMAZON_TAG, marketplace: MARKETPLACE, resources: RESOURCES });

  for (let attempt = 0; ; attempt++) {
    const bearer = await getToken(env, doFetch, now);
    const slot = Math.max(now(), lastCallAt + MIN_INTERVAL_MS);
    lastCallAt = slot;
    if (slot > now()) await sleep(slot - now());

    let res: Response;
    try {
      res = await doFetch(API_BASE + path, {
        method: "POST",
        headers: { Authorization: `Bearer ${bearer}`, "Content-Type": "application/json", "x-marketplace": MARKETPLACE },
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (e) {
      const timeout = e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError");
      if (attempt < MAX_RETRIES) {
        await sleep(500 * 2 ** attempt);
        continue;
      }
      throw new AmazonApiError(timeout ? "timeout" : "network", timeout ? "Amazon APIがタイムアウト" : "Amazon APIへ接続できない");
    }
    if (res.ok) {
      try {
        return await res.json();
      } catch {
        throw new AmazonApiError("parse", "Amazon APIの応答を解析できない", res.status);
      }
    }
    if (res.status === 401 && attempt < MAX_RETRIES) {
      token = null; // 失効トークンを捨てて再取得
      continue;
    }
    if ((res.status === 429 || res.status >= 500) && attempt < MAX_RETRIES) {
      const ra = Number(res.headers.get("retry-after"));
      await sleep(Number.isFinite(ra) && ra > 0 ? Math.min(ra * 1000, 10000) : 1000 * 2 ** attempt);
      continue;
    }
    const kind = res.status === 429 ? "rate_limited" : res.status === 400 ? "wrong_parameter" : res.status === 401 || res.status === 403 ? "forbidden" : "server";
    throw new AmazonApiError(kind, `Amazon APIエラー(HTTP ${res.status})`, res.status);
  }
}

const toProducts = (items: RawItem[] | undefined): AmazonProduct[] =>
  (items ?? []).map(normalizeItem).filter((p): p is AmazonProduct => p !== null);

/** キーワード検索(最大10件) */
export async function searchAmazon(env: AmazonEnv, keywords: string, opts: AmazonClientOptions = {}, itemCount = 10): Promise<AmazonProduct[]> {
  if (!keywords.trim()) throw new AmazonApiError("wrong_parameter", "keywords が必要");
  const json = await call(env, "/catalog/v1/searchItems", { keywords, itemCount: Math.min(10, Math.max(1, itemCount)), condition: "New" }, opts);
  return toProducts(json?.searchResult?.items ?? json?.searchResults?.items);
}

/** ASIN指定(最大10件)。順序は保証されないためasinで突き合わせる */
export async function getAmazonItems(env: AmazonEnv, asins: string[], opts: AmazonClientOptions = {}): Promise<AmazonProduct[]> {
  const ids = [...new Set(asins.filter((a) => /^[A-Z0-9]{10}$/.test(a)))].slice(0, 10);
  if (ids.length === 0) throw new AmazonApiError("wrong_parameter", "有効なASINが必要");
  const json = await call(env, "/catalog/v1/getItems", { itemIds: ids, itemIdType: "ASIN" }, opts);
  return toProducts(json?.itemsResult?.items ?? json?.itemResults?.items);
}
