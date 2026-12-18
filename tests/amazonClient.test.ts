import { beforeEach, describe, expect, it, vi } from "vitest";
import { AmazonApiError } from "../src/lib/amazon/types";
import { getAmazonItems, normalizeItem, resetAmazonClientState, searchAmazon } from "../src/lib/amazon/client";

const env = { AMAZON_CREATORS_CREDENTIAL_ID: "id", AMAZON_CREATORS_CREDENTIAL_SECRET: "secret" };
const sleep = async () => {};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status });
const item = { asin: "B000000001", detailPageURL: "https://www.amazon.co.jp/dp/B000000001?tag=sokunobank-22", itemInfo: { title: { displayValue: "テスト商品" } }, images: { primary: { large: { url: "https://m.media-amazon.com/x.jpg" } } }, offersV2: { listings: [{ price: { money: { amount: 1200, displayAmount: "¥1,200" } }, availability: { type: "IN_STOCK", message: "在庫あり。" }, loyaltyPoints: { points: 12 }, merchantInfo: { name: "Amazon.co.jp" } }] } };

beforeEach(() => resetAmazonClientState());

describe("amazon client", () => {
  it("認証情報なしは no_credentials", async () => {
    await expect(searchAmazon({}, "a", { fetchImpl: vi.fn(), sleep })).rejects.toMatchObject({ kind: "no_credentials" });
  });
  it("トークンを取得して検索し、正規化する(トークンは再利用)", async () => {
    const f = vi.fn(async (url: string) => (String(url).includes("/auth/") ? json({ access_token: "t", expires_in: 3600 }) : json({ searchResult: { items: [item, { asin: "X" }] } })));
    const r = await searchAmazon(env, "発電機", { fetchImpl: f as any, sleep });
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ asin: "B000000001", price: 1200, priceDisplay: "¥1,200" });
    await searchAmazon(env, "発電機", { fetchImpl: f as any, sleep });
    expect(f.mock.calls.filter((c) => String(c[0]).includes("/auth/"))).toHaveLength(1);
  });
  it("getItemsは不正ASINを除外し、両方の応答キーに対応", async () => {
    const f = vi.fn(async (url: string) => (String(url).includes("/auth/") ? json({ access_token: "t" }) : json({ itemResults: { items: [item] } })));
    expect(await getAmazonItems(env, ["B000000001", "bad"], { fetchImpl: f as any, sleep })).toHaveLength(1);
    await expect(getAmazonItems(env, ["bad"], { fetchImpl: f as any, sleep })).rejects.toBeInstanceOf(AmazonApiError);
  });
  it("429は再試行、403は forbidden", async () => {
    let n = 0;
    const f = vi.fn(async (url: string) => (String(url).includes("/auth/") ? json({ access_token: "t" }) : ++n === 1 ? json({}, 429) : json({ searchResult: { items: [item] } })));
    expect(await searchAmazon(env, "a", { fetchImpl: f as any, sleep })).toHaveLength(1);
    resetAmazonClientState();
    const g = vi.fn(async (url: string) => (String(url).includes("/auth/") ? json({ access_token: "t" }) : json({}, 403)));
    await expect(searchAmazon(env, "a", { fetchImpl: g as any, sleep })).rejects.toMatchObject({ kind: "forbidden" });
  });
  it("ブランド・在庫・ポイント・特徴を正規化する", () => {
    const p = normalizeItem({ ...item, itemInfo: { title: { displayValue: "t" }, byLineInfo: { brand: { displayValue: "工進" } }, features: { displayValues: ["a", " ", "b"] }, productInfo: { color: { displayValue: "黒" } } } })!;
    expect(p).toMatchObject({ brand: "工進", stockType: "IN_STOCK", stockMessage: "在庫あり。", points: 12, seller: "Amazon.co.jp", features: ["a", "b"], color: "黒", imageUrl: "https://m.media-amazon.com/x.jpg" });
    expect(normalizeItem({ ...item, offersV2: { listings: [{ loyaltyPoints: { points: 0 } }] } })!.points).toBeNull();
  });
  it("外部ドメインのURLは採用しない", () => {
    expect(normalizeItem({ ...item, detailPageURL: "https://evil.example/x" })!.detailPageUrl).toBeNull();
  });
});

import { cachedAmazonSearch, resetAmazonCache } from "../src/lib/amazon/cache";

describe("呼び出し上限対策のキャッシュ", () => {
  it("10分以内は再取得せず、同時呼び出しは1回にまとめ、失敗時は1時間以内の結果を使う", async () => {
    resetAmazonCache();
    let t = Date.parse("2026-12-18T00:00:00Z");
    const load = vi.fn(async () => []);
    await Promise.all([cachedAmazonSearch("k", load, () => t), cachedAmazonSearch("k", load, () => t)]);
    t += 5 * 60_000;
    await cachedAmazonSearch("k", load, () => t);
    expect(load).toHaveBeenCalledTimes(1);
    const fail = async () => { throw new Error("429"); };
    t += 20 * 60_000;
    await expect(cachedAmazonSearch("k", fail, () => t)).resolves.toMatchObject({ fetchedAt: "2026-12-18T00:00:00.000Z" });
    t += 60 * 60_000;
    await expect(cachedAmazonSearch("k", fail, () => t)).rejects.toThrow("429");
  });
});
