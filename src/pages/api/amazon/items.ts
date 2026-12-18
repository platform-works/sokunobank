import type { APIRoute } from "astro";
import { AmazonApiError } from "../../../lib/amazon/types";
import { getAmazonItems, type AmazonEnv } from "../../../lib/amazon/client";

// Amazon Creators APIのASIN指定取得(動的ルート。認証情報はサーバー側のみ)。
// 公開プロキシ化を避けるため、ASIN指定のみ(キーワード検索は公開しない)・同一オリジンのみ許可。
// 商品データはキャッシュしない(Cache-Control: no-store)。
export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

export const GET: APIRoute = async (context) => {
  const origin = context.request.headers.get("origin");
  const site = new URL(context.request.url).origin;
  if (origin && origin !== site) return json({ products: [], error: "forbidden" }, 403);

  const asins = (context.url.searchParams.get("asins") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (asins.length === 0 || asins.length > 10) return json({ products: [], error: "asins は1〜10件で指定" }, 400);

  const env = ((context.locals as { runtime?: { env?: AmazonEnv } }).runtime?.env ?? {}) as AmazonEnv;
  try {
    return json({ products: await getAmazonItems(env, asins) });
  } catch (e) {
    // 失敗時は画面側が検索リンクにフォールバックする。詳細はクライアントに返さない
    const kind = e instanceof AmazonApiError ? e.kind : "server";
    return json({ products: [], error: kind }, kind === "wrong_parameter" ? 400 : 502);
  }
};
