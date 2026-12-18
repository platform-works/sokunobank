import type { APIRoute } from "astro";
import { AmazonApiError } from "../../../lib/amazon/types";
import { searchAmazon, type AmazonEnv } from "../../../lib/amazon/client";
import { cachedAmazonSearch } from "../../../lib/amazon/cache";
import { AMAZON_SEARCH_ITEMS } from "../../../lib/amazon/keywords";

// 許可リスト(keywords.ts)の項目だけ検索できる動的ルート。商品データはキャッシュしない
// (運営規約A6: クライアント側のキャッシュ禁止・サーバー側も24時間以内)。fetchedAtは価格の時刻表示に使う。
export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

export const GET: APIRoute = async (context) => {
  const origin = context.request.headers.get("origin");
  if (origin && origin !== new URL(context.request.url).origin) return json({ products: [], error: "forbidden" }, 403);

  const item = context.url.searchParams.get("item") ?? "";
  const keyword = Object.hasOwn(AMAZON_SEARCH_ITEMS, item) ? AMAZON_SEARCH_ITEMS[item] : null;
  if (!keyword) return json({ products: [], error: "unknown_item" }, 400);

  const env = ((context.locals as { runtime?: { env?: AmazonEnv } }).runtime?.env ?? {}) as AmazonEnv;
  try {
    // count: 件数(1〜6、既定6)。イメージ画像用に1件だけ取る場合などに指定
    const count = Math.min(6, Math.max(1, Number(context.url.searchParams.get("count")) || 6));
    // 件数に関係なく10件で取得して共有する(呼び出し上限の節約。画像用の1件と商品一覧が同じ結果を使う)
    const result = await cachedAmazonSearch(keyword, () => searchAmazon(env, keyword, {}, 10));
    const products = result.products.slice(0, count);
    return json({ products, fetchedAt: result.fetchedAt });
  } catch (e) {
    const kind = e instanceof AmazonApiError ? e.kind : "server";
    // Workersのログで呼び出し上限(rate_limited)などを確認できるようにする。認証情報は含めない
    console.warn(`[amazon-api] ${kind}`);
    return json({ products: [], error: kind }, 502);
  }
};
