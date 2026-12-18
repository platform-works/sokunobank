// Amazon主体のページ(発電機・PCモニター・オフィスチェア)の表示設定。検索語は keywords.ts の許可リストと共通。
import { AMAZON_TAG } from "../commerce/amazonLink";
import { AMAZON_SEARCH_ITEMS } from "./keywords";

export const amazonSearchPageUrl = (itemId: string) =>
  `https://www.amazon.co.jp/s?k=${encodeURIComponent(AMAZON_SEARCH_ITEMS[itemId])}&tag=${AMAZON_TAG}`;

export const AMAZON_PAGES = {
  generator: {
    name: "発電機・ポータブル電源",
    groups: [
      { id: "generator", title: "発電機" },
      { id: "power-station", title: "ポータブル電源" },
    ],
  },
  monitor: {
    name: "PCモニター・モバイルモニター",
    groups: [
      { id: "monitor", title: "PCモニター" },
      { id: "mobile-monitor", title: "モバイルモニター" },
    ],
  },
  "office-chair": {
    name: "オフィスチェア",
    groups: [
      { id: "office-chair", title: "オフィスチェア" },
      { id: "ergonomic-chair", title: "エルゴノミクスチェア" },
    ],
  },
  projector: {
    name: "会議用プロジェクター",
    groups: [
      { id: "projector", title: "ビジネスプロジェクター" },
      { id: "mobile-projector", title: "モバイルプロジェクター" },
    ],
  },
} as const;

export type AmazonPageSlug = keyof typeof AMAZON_PAGES;
