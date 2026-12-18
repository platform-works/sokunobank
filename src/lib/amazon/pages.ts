// Amazon主体のページの表示設定。検索語は keywords.ts の許可リストと共通。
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
  "printer": {
    name: "プリンター・複合機",
    groups: [
      { id: "printer", title: "プリンター・複合機" },
      { id: "laser-printer", title: "レーザープリンター" },
    ],
  },
  "shredder": {
    name: "シュレッダー",
    groups: [
      { id: "shredder", title: "シュレッダー" },
      { id: "office-shredder", title: "業務用シュレッダー" },
    ],
  },
  "whiteboard": {
    name: "ホワイトボード",
    groups: [
      { id: "whiteboard", title: "脚付きホワイトボード" },
      { id: "wall-whiteboard", title: "壁掛けホワイトボード" },
    ],
  },
  "office-desk": {
    name: "オフィスデスク・書庫",
    groups: [
      { id: "office-desk", title: "オフィスデスク" },
      { id: "cabinet", title: "書庫・キャビネット" },
    ],
  },
  "orchid": {
    name: "胡蝶蘭",
    groups: [
      { id: "orchid", title: "胡蝶蘭(3本立ち)" },
      { id: "midi-orchid", title: "ミディ胡蝶蘭" },
    ],
  },
  "rice-cooker": {
    name: "炊飯器",
    groups: [
      { id: "rice-cooker", title: "炊飯器" },
      { id: "pressure-ih", title: "圧力IH炊飯器" },
    ],
  },
  "tv": {
    name: "テレビ",
    groups: [
      { id: "tv", title: "4Kテレビ" },
      { id: "small-tv", title: "32型テレビ" },
    ],
  },
} as const;

export type AmazonPageSlug = keyof typeof AMAZON_PAGES;
