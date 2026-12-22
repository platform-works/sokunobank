// Amazon主体のページの表示設定。検索語は keywords.ts の許可リストと共通。
import { AMAZON_TAG } from "../commerce/amazonLink";
import { AMAZON_SEARCH_ITEMS } from "./keywords";

export const amazonSearchPageUrl = (itemId: string) =>
  `https://www.amazon.co.jp/s?k=${encodeURIComponent(AMAZON_SEARCH_ITEMS[itemId])}&tag=${AMAZON_TAG}`;

export const AMAZON_PAGES = {
  "biz-laptop": {
    name: "法人向けノートPC",
    groups: [
      { id: "biz-laptop", title: "ノートパソコン(Windows 11 Pro)" },
      { id: "biz-laptop-office", title: "Office付きノートパソコン" },
    ],
  },
  "biz-emergency-food": {
    name: "保存水・非常食",
    groups: [
      { id: "biz-food", title: "非常食セット" },
      { id: "biz-water", title: "長期保存水" },
    ],
  },
  "biz-event-tent": {
    name: "イベントテント",
    groups: [
      { id: "biz-tent", title: "テント" },
      { id: "biz-tent-weight", title: "テント用の重り" },
    ],
  },
  "biz-intercom": {
    name: "業務用インカム",
    groups: [
      { id: "biz-intercom", title: "トランシーバー" },
      { id: "biz-earphone", title: "イヤホンマイク" },
    ],
  },
  "biz-folding-table": {
    name: "折りたたみ会議テーブル",
    groups: [
      { id: "biz-table", title: "折りたたみテーブル" },
      { id: "biz-table-stack", title: "平行スタックテーブル" },
    ],
  },
  "biz-work-platform": {
    name: "作業台・足場台",
    groups: [
      { id: "biz-scaffold", title: "可搬式作業台" },
      { id: "biz-ladder", title: "足場台" },
    ],
  },
  "biz-industrial-heater": {
    name: "業務用ヒーター",
    groups: [
      { id: "biz-jet-heater", title: "ジェットヒーター・業務用ヒーター" },
      { id: "biz-stove", title: "石油ストーブ" },
      { id: "biz-electric-heater", title: "電気ヒーター" },
    ],
  },
  "biz-cooling-wear": {
    name: "空調服(まとめ買い)",
    groups: [
      { id: "biz-cooling-set", title: "空調服(セット)" },
      { id: "biz-cooling-battery", title: "ファン・バッテリー" },
    ],
  },
  "biz-commercial-microwave": {
    name: "業務用電子レンジ",
    groups: [
      { id: "biz-microwave", title: "業務用電子レンジ" },
      { id: "biz-microwave-200", title: "単相200Vの機種" },
    ],
  },
  "biz-folding-chair": {
    name: "パイプ椅子(まとめ買い)",
    groups: [
      { id: "biz-folding-chair", title: "パイプ椅子" },
      { id: "biz-chair-cart", title: "椅子用の台車" },
    ],
  },
  "biz-pressure-washer": {
    name: "業務用高圧洗浄機",
    groups: [
      { id: "biz-washer", title: "電動式の高圧洗浄機" },
      { id: "biz-washer-engine", title: "エンジン式の高圧洗浄機" },
    ],
  },
  "biz-industrial-fan": {
    name: "業務用扇風機・工場扇",
    groups: [
      { id: "biz-fan", title: "工場扇" },
      { id: "biz-fan-large", title: "壁掛けの工場扇" },
    ],
  },
  "biz-electric-carrier": {
    name: "電動運搬車",
    groups: [
      { id: "biz-carrier", title: "電動運搬車" },
      { id: "biz-carrier-cart", title: "手押し台車" },
    ],
  },
  "biz-floor-polisher": {
    name: "床洗浄機・ポリッシャー",
    groups: [
      { id: "biz-polisher", title: "ポリッシャー" },
      { id: "biz-scrubber", title: "床洗浄機" },
    ],
  },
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
