// Creators APIの呼び出し上限(初期値は1秒1回・1日8,640回。超過はHTTP 429)に備えた、サーバー側の短時間キャッシュ。
// 出典: https://affiliate.amazon.co.jp/creatorsapi/docs/en-us/concepts/api-rates (2026-12-18確認)
// 運営規約A6は画像以外の商品情報と画像URLの保持を24時間以内まで認めている。ここでは通常30分(Amazon主体のページが11になったため、2026-12-18に10分から延長)、
// APIが失敗したときだけ最大1時間まで古い結果を使う(画面には取得時刻を表示する)。ブラウザ側ではキャッシュしない。
import type { AmazonProduct } from "./types";

export interface AmazonResult {
  products: AmazonProduct[];
  fetchedAt: string;
}

const FRESH_MS = 30 * 60 * 1000;
const STALE_MS = 60 * 60 * 1000;

const memory = new Map<string, AmazonResult>();
const inflight = new Map<string, Promise<AmazonResult>>();

/** テスト用 */
export function resetAmazonCache() {
  memory.clear();
  inflight.clear();
}

// Cloudflareのエッジキャッシュ(無い環境ではメモリのみ)
const edge = (): Cache | undefined => (globalThis as { caches?: { default?: Cache } }).caches?.default;
const edgeKey = (key: string) => new Request(`https://amazon-cache.sokunobank.internal/${encodeURIComponent(key)}`);

async function read(key: string): Promise<AmazonResult | undefined> {
  const m = memory.get(key);
  if (m) return m;
  const hit = await edge()?.match(edgeKey(key)).catch(() => undefined);
  if (!hit) return undefined;
  const value = (await hit.json().catch(() => undefined)) as AmazonResult | undefined;
  if (value) memory.set(key, value);
  return value;
}

async function write(key: string, value: AmazonResult) {
  memory.set(key, value);
  const res = new Response(JSON.stringify(value), {
    headers: { "Content-Type": "application/json", "Cache-Control": `max-age=${STALE_MS / 1000}` },
  });
  await edge()?.put(edgeKey(key), res).catch(() => undefined);
}

export async function cachedAmazonSearch(
  key: string,
  load: () => Promise<AmazonProduct[]>,
  now: () => number = Date.now
): Promise<AmazonResult> {
  const age = (r: AmazonResult) => now() - Date.parse(r.fetchedAt);
  const cached = await read(key);
  if (cached && age(cached) < FRESH_MS) return cached;

  let pending = inflight.get(key);
  if (!pending) {
    pending = (async () => {
      const value = { products: await load(), fetchedAt: new Date(now()).toISOString() };
      await write(key, value);
      return value;
    })().finally(() => inflight.delete(key));
    inflight.set(key, pending);
  }
  try {
    return await pending;
  } catch (e) {
    if (cached && age(cached) < STALE_MS) return cached;
    throw e;
  }
}
