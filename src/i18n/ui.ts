// 画面の共通表示文言（ヘッダー・フッター・実績ブロック など）
export type Lang = 'ja' | 'en';

export const ui = {
  ja: {
    companyName: 'Agora株式会社',
    logoAlt: 'Agora株式会社',
    nav: {
      services: '事業内容',
      achievements: '実績',
      about: '会社概要',
      news: 'ニュース',
      blog: 'ブログ',
      contact: 'お問い合わせ',
    },
    navLabel: 'メインナビゲーション',
    footer: {
      address: '〒150-0012 東京都渋谷区広尾1丁目2番地1号 ヒカリビル4階',
      privacy: 'プライバシーポリシー',
      copyright: '© Agora Inc. All rights reserved.',
    },
    marquee: {
      eyebrow: 'ACHIEVEMENTS',
      title: '実績',
      industry: '業界：',
      result: '成果',
      viewDetails: '詳細を見る →',
      more: '実績の詳細 →',
    },
    lang: { jp: 'JP', en: 'EN' },
  },
  en: {
    companyName: 'Agora Inc.',
    logoAlt: 'Agora Inc.',
    nav: {
      services: 'Services',
      achievements: 'Track Record',
      about: 'About',
      news: 'News',
      blog: 'Blog',
      contact: 'Contact',
    },
    navLabel: 'Main navigation',
    footer: {
      address: 'Hikari Bldg. 4F, 1-2-1 Hiroo, Shibuya-ku, Tokyo 150-0012, Japan',
      privacy: 'Privacy Policy',
      copyright: '© Agora Inc. All rights reserved.',
    },
    marquee: {
      eyebrow: 'ACHIEVEMENTS',
      title: 'Track Record',
      industry: 'Industry: ',
      result: 'Result',
      viewDetails: 'View details →',
      more: 'View all track record →',
    },
    lang: { jp: 'JP', en: 'EN' },
  },
} as const;
