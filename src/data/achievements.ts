// 実績データ（トップページと実績ページで共通に使用）
// 企業名・クライアント名は掲載しません
export interface Achievement {
  industry: string;
  title: string;
  system: string;
  result: string;
  communication: string;
}

export const achievements: Achievement[] = [
  {
    industry: 'SaaS（経理・経費精算）',
    title: '経理DX SaaSの導入支援',
    system: '経費精算・請求書SaaS。会計ソフトとのデータ連携フォーマットの要件定義、複雑な承認フローの構築',
    result: '導入企業から最高評価（評点6）を多数獲得',
    communication: '日本語',
  },
  {
    industry: '大手企業（基幹システム）',
    title: '購買システムの大規模改修',
    system: '購買システム（Basware）。SAP S/4HANAなど関連システムとの連携を含む改修（UATリード）',
    result: '6ヶ月で300件超の改修を完遂。本番リリース後の重大障害ゼロ',
    communication: '英語、日本語',
  },
  {
    industry: '教育',
    title: 'CBT（コンピュータ試験）システムの新規開発',
    system: '受験画面、自動採点、テスト結果分析、問題登録・管理機能（PMとして開発全体を統括）',
    result: '5ヶ月で展示会向けデモ製品（全機能の約40%）を開発',
    communication: '日本語',
  },
  {
    industry: '製造業',
    title: '機械部品調達SaaSの開発・海外展開',
    system: '3DCAD連携による見積・調達システム。北米・韓国市場向けの機能追加（PdM）',
    result: '見積から調達までのリードタイムを大幅短縮（最大4週間→3日の事例）',
    communication: '英語、日本語',
  },
  {
    industry: '通信',
    title: '携帯電話のWeb申し込みシステム',
    system: '端末購入と回線契約を伴うオンライン申し込みフロー。eKYC連携などの新機能（UI/UXディレクター）',
    result: '1年間で400万回線の申し込みを達成',
    communication: '英語、日本語',
  },
];
