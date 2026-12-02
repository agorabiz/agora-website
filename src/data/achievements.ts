// 実績データ（トップページ・実績一覧・各詳細ページで共通に使用）
// 企業名・クライアント名は掲載しません
export interface AchievementDetail {
  purpose: string;
  challenges: string[];
  roles: string[];
  results: string[];
}

export interface AchievementText {
  industry: string;
  title: string;
  system: string;
  result: string;
  communication: string;
  detail: AchievementDetail;
}

export interface Achievement extends AchievementText {
  slug: string;
  en: AchievementText;
}

export const achievements: Achievement[] = [
  {
    slug: 'expense-saas',
    industry: 'SaaS（経理・経費精算）',
    title: '経理DX SaaSの導入支援',
    system: '経費精算・請求書SaaS。会計ソフトとのデータ連携フォーマットの要件定義、複雑な承認フローの構築',
    result: '導入企業から最高評価（評点6）を多数獲得',
    communication: '日本語',
    detail: {
      purpose:
        '企業の経理業務をデジタル化・効率化するクラウドサービスの導入を支援し、各社の業務フローに合った、実運用に耐える環境を整えること。',
      challenges: [
        '導入企業ごとに業務フローや組織構成が異なり、マスター情報や承認フローを個別に設計する必要があった。',
        '企業ごとに使用する会計ソフトの仕様が異なるため、会計データの連携フォーマットを個別に定義する必要があった。',
        '数百名〜数千名規模の組織では、組織変更に伴う設定変更を迅速かつ正確に行う必要があった。',
      ],
      roles: [
        '従業員・部署・勘定科目・税区分などのマスター情報から、複雑な承認フローまでを一貫して設定（導入・更新）。',
        '会計ソフトの仕様書やサンプルデータを精査し、会計データ連携用の出力フォーマットを要件定義。',
        '各社の運用実態に照らしてカスタマイズ設定を行い、仕様上の不整合を事前に防止。',
        '「対応スピード」「説明のわかりやすさ」を重視し、導入時の不安を解消するコミュニケーションを徹底。',
      ],
      results: [
        '顧客満足度で最高評価（評点6）を多数獲得。',
        '仕様の不整合を未然に防ぎ、実運用に耐える環境を納品。',
        '既存顧客の組織改編にも迅速に対応し、運用の継続性を確保。',
      ],
    },
    en: {
      industry: 'SaaS (Accounting & Expense Management)',
      title: 'Implementation Support for an Accounting DX SaaS',
      system:
        'Expense and invoice management SaaS. Requirements definition for data integration formats with accounting software; design of complex approval workflows.',
      result: 'Earned top ratings (score of 6) from many client companies',
      communication: 'Japanese',
      detail: {
        purpose:
          'Support the adoption of a cloud service that digitizes and streamlines corporate accounting operations, and establish an environment that fits each company’s workflows and can run reliably in production.',
        challenges: [
          'Each client company has different workflows and organizational structures, so master data and approval workflows had to be designed individually.',
          'Each company uses different accounting software with different specifications, so data integration formats had to be defined individually.',
          'In organizations with hundreds to thousands of employees, configuration changes due to reorganizations had to be made quickly and accurately.',
        ],
        roles: [
          'Configured everything from master data (employees, departments, account items, tax categories) to complex approval workflows, for both new implementations and updates.',
          'Reviewed accounting software specifications and sample data, and defined output formats for accounting data integration.',
          'Customized settings based on each company’s actual operations, preventing specification inconsistencies in advance.',
          'Prioritized responsiveness and clear explanations, with communication that eased concerns during implementation.',
        ],
        results: [
          'Earned top ratings (score of 6) from many clients for customer satisfaction.',
          'Prevented specification inconsistencies in advance and delivered an environment ready for production use.',
          'Responded quickly to reorganizations at existing clients, ensuring continuity of operations.',
        ],
      },
    },
  },
  {
    slug: 'procurement-system',
    industry: '大手企業（基幹システム）',
    title: '購買システムの大規模改修',
    system: '購買システム（Basware）。SAP S/4HANAなど関連システムとの連携を含む改修（UATリード）',
    result: '6ヶ月で300件超の改修を完遂。本番リリース後の重大障害ゼロ',
    communication: '英語、日本語',
    detail: {
      purpose:
        '全社的な基幹システム刷新プロジェクトの一環として、購買（P2P：Procure to Pay）領域のシステムを大幅に改修し、本番リリースを安定して実現すること。',
      challenges: [
        '基幹システムや関連システムとのデータ連携が複雑に絡み合い、網羅的な検証が必要だった。',
        'UAT以降も、追加改修や変更要求（Change Request）が継続して発生した。',
        '海外ベンダーとの調整や、英語ドキュメントの精査が必須だった。',
      ],
      roles: [
        'UATリードとして、テストシナリオの設計・テストの実施・進捗管理を担当。職員情報、会計情報、サプライヤ情報など他システムとの連携を網羅的に検証。',
        'Smokeテストを主導し、リリース直前の品質を確認。改修内容の最終調整を、関係部門・開発ベンダーと実施。',
        'リリース後は、追加改修の優先度整理と調整を担い、ユーザー部門と開発側の橋渡し役を務めた。',
        'ユーザー向けの操作マニュアルを作成し、現場への定着を支援。',
        '英語での要件定義・仕様確認・会議進行を行い、英語版設計書のレビューと最終化をリード。',
      ],
      results: [
        '6ヶ月で300件超の改修を着実に遂行。',
        'Smokeテストをリードし、本番リリース後の重大障害ゼロを実現。',
        'ユーザーマニュアルの整備により、業務部門が自走できる状態を実現。',
        '英語設計書を最終化し、海外ベンダーとの認識齟齬を解消。',
        '運用移行フェーズにおいて、安定運用（BAU）体制の早期安定化に貢献。',
      ],
    },
    en: {
      industry: 'Large enterprise (core business systems)',
      title: 'Large-Scale Enhancement of a Procurement System',
      system:
        'Procurement system (Basware). Enhancement including integration with related systems such as SAP S/4HANA (UAT lead).',
      result: 'Completed over 300 enhancements in 6 months; zero critical incidents after production release',
      communication: 'English, Japanese',
      detail: {
        purpose:
          'As part of a company-wide core system renewal, substantially enhance the procurement (P2P: Procure to Pay) system and achieve a stable production release.',
        challenges: [
          'Data integration with core and related systems was complex, requiring comprehensive testing.',
          'Additional enhancements and change requests continued to arise even after UAT.',
          'Coordination with overseas vendors and review of English documentation were essential.',
        ],
        roles: [
          'As UAT lead, designed and executed test scenarios and managed progress. Comprehensively verified integrations with other systems, including employee, accounting, and supplier information.',
          'Led smoke testing to confirm quality just before release. Coordinated final adjustments with relevant departments and development vendors.',
          'After release, managed prioritization and coordination of additional enhancements, serving as a bridge between business users and the development team.',
          'Created user manuals to support adoption on the ground.',
          'Led requirements definition, specification review, and meeting facilitation in English, and finalized the English design documents.',
        ],
        results: [
          'Steadily delivered over 300 enhancements in 6 months.',
          'Led smoke testing and achieved zero critical incidents after production release.',
          'User manuals enabled business departments to operate independently.',
          'Finalized the English design documents and resolved misunderstandings with overseas vendors.',
          'Contributed to the early stabilization of the operations team during the transition to steady-state operations.',
        ],
      },
    },
  },
  {
    slug: 'cbt-system',
    industry: '教育',
    title: 'CBT（コンピュータ試験）システムの新規開発',
    system: '受験画面、自動採点、テスト結果分析、問題登録・管理機能（PMとして開発全体を統括）',
    result: '5ヶ月で展示会向けデモ製品（全機能の約40%）を開発',
    communication: '日本語',
    detail: {
      purpose:
        '紙で行っていた各種テストを、コンピュータ上で受験できるCBT（Computer-Based Testing）システムとして新規開発し、展示会向けのデモ製品を完成させること。',
      challenges: [
        '受験者の利便性向上が求められた（タブレット対応、UIの最適化、縦書き・横書きへの対応）。',
        'テスト結果の分析を強化する必要があった（ログ解析を活用した惜しい解答の表示、グラフによる可視化など）。',
        '不正防止のため、選択肢のシャッフルなどの機能が必要だった。',
        '試験運用を効率化する自動採点機能、問題の登録・管理の仕組みが必要だった。',
        '展示会に間に合わせるため、5ヶ月という短期間での開発が求められた。',
      ],
      roles: [
        'プロジェクトマネージャーとして、開発全体のスケジュールと進捗を管理。',
        'クライアントとの折衝を担い、要件定義と仕様整理をリード。仕様変更が発生した際は、開発スコープを調整して納期を守った。',
        '開発チーム（8名）の窓口として、仕様の決定と開発の優先度を決定。',
        'Backlogで進捗を可視化し、受験画面・採点機能・テスト結果画面などの主要機能を重点的に推進。',
      ],
      results: [
        '5ヶ月で、展示会向けデモ製品（全機能の約40%）を開発。',
        'クライアントと開発チームの双方の窓口として機能し、今後の機能追加・改善を円滑に進める体制を構築。',
      ],
    },
    en: {
      industry: 'Education',
      title: 'New Development of a CBT (Computer-Based Testing) System',
      system:
        'Test-taking screens, automatic scoring, test result analysis, and question registration and management (as PM, overall leadership of development).',
      result: 'Developed a demo product for an exhibition (about 40% of full functionality) in 5 months',
      communication: 'Japanese',
      detail: {
        purpose:
          'Newly develop a CBT (Computer-Based Testing) system so that various tests previously conducted on paper can be taken on computers, and complete a demo product for an exhibition.',
        challenges: [
          'Improved convenience for test takers was required (tablet support, UI optimization, support for both vertical and horizontal writing).',
          'Test result analysis needed to be strengthened (displaying “almost correct” answers using log analysis, visualization with graphs, etc.).',
          'Features such as shuffling answer choices were needed to prevent cheating.',
          'Automatic scoring and a system for registering and managing questions were needed to streamline test operations.',
          'Development had to be completed in just 5 months to meet the exhibition deadline.',
        ],
        roles: [
          'As project manager, managed the schedule and progress of the entire development.',
          'Led negotiations with the client, requirements definition, and specification organization. When changes arose, adjusted the development scope and kept to the deadline.',
          'Served as the point of contact for the development team (8 members), deciding specifications and development priorities.',
          'Used Backlog to visualize progress, and focused on developing key features: test-taking screens, scoring, and result screens.',
        ],
        results: [
          'Developed a demo product (about 40% of full functionality) for an exhibition in 5 months.',
          'Served as the bridge between the client and the development team, establishing a structure for smooth future feature additions and improvements.',
        ],
      },
    },
  },
  {
    slug: 'parts-procurement-saas',
    industry: '製造業',
    title: '機械部品調達SaaSの開発・海外展開',
    system: '3DCAD連携による見積・調達システム。北米・韓国市場向けの機能追加（PdM）',
    result: '見積から調達までのリードタイムを大幅短縮（最大4週間→3日の事例）',
    communication: '英語、日本語',
    detail: {
      purpose:
        '3DCADで設計された特注部品について、見積から調達までを効率化する機械部品調達SaaSを開発し、製造業のDXを推進すること。あわせて、海外市場（北米・韓国）への展開を支援すること。',
      challenges: [
        '特注部品の見積から調達までに、最大4週間かかるケースがあった。',
        '見積後に製造不可と判明するケースがあり、手戻りが発生していた。',
        '北米・韓国などの海外市場では、単位（mm・inch）や端数処理など、国ごとの要件に対応する必要があった。',
        '製造情報のセキュリティを高め、サプライヤーとの連携を安全に行う必要があった。',
      ],
      roles: [
        'プロダクトマネージャーとして、新機能の開発、品質改善、海外市場向けプロジェクトを推進。',
        '韓国・北米市場への展開を支援し、各国の需要に応える機能を企画・開発。',
        '海外オフショアチームとのブリッジ役を担い、個別機能の自動回帰テストを運用（業務の約30%は英語）。',
        'アジャイル開発でスプリント運用を実施し、プランニング、リファインメント、スプリントレビューを担当。',
      ],
      results: [
        '見積から調達までのリードタイムを大幅に短縮（最大4週間→3日の事例）。',
        '北米向けの新規ローンチを実現（mm↔inchの切替、小数点の丸め処理を実装）。',
        '韓国向けに機能を追加（糸面取りオプション、短納期出荷のUI改善）。',
        '製造可否判断の精度を向上（形状認識ロジック、材料・加工方法の選択肢を拡大）。',
        '見積後の製造不可エラーを削減（顧客モデリングの自動修正機能）。',
        '製造情報を暗号化し、データのセキュリティとサプライヤーとの連携を強化。',
      ],
    },
    en: {
      industry: 'Manufacturing',
      title: 'Development and Overseas Expansion of a Machine Parts Procurement SaaS',
      system:
        'Quoting and procurement system integrated with 3D CAD. Added features for North American and Korean markets (as PdM).',
      result: 'Substantially reduced lead time from quotation to procurement (up to 4 weeks reduced to 3 days in one case)',
      communication: 'English, Japanese',
      detail: {
        purpose:
          'Develop a machine parts procurement SaaS that streamlines the process from quotation to procurement for custom parts designed in 3D CAD, to promote DX in manufacturing. Also support expansion into overseas markets (North America and Korea).',
        challenges: [
          'Quotation to procurement for custom parts could take up to 4 weeks.',
          'Some parts were found to be unmanufacturable after quotation, causing rework.',
          'In overseas markets such as North America and Korea, country-specific requirements such as units (mm/inch) and rounding had to be supported.',
          'Manufacturing data needed stronger security and safe integration with suppliers.',
        ],
        roles: [
          'As product manager, drove new feature development, quality improvements, and overseas market projects.',
          'Supported expansion into the Korean and North American markets, planning and developing features to meet each country’s needs.',
          'Served as the bridge with an overseas offshore team, operating automated regression tests for individual features (about 30% of work in English).',
          'Ran sprints in agile development, handling planning, refinement, and sprint reviews.',
        ],
        results: [
          'Substantially reduced lead time from quotation to procurement (up to 4 weeks to 3 days in one case).',
          'Launched a new product for North America (mm/inch switching and decimal rounding implemented).',
          'Added features for Korea (thread chamfer option, UI improvements for short-lead-time shipments).',
          'Improved the accuracy of manufacturability judgments (shape recognition logic, expanded material and process options).',
          'Reduced post-quotation unmanufacturable errors (automatic correction of customer modeling).',
          'Strengthened data security and supplier integration through encryption of manufacturing data.',
        ],
      },
    },
  },
  {
    slug: 'telecom-application',
    industry: '通信',
    title: '携帯電話のWeb申し込みシステム',
    system: '端末購入と回線契約を伴うオンライン申し込みフロー。eKYC連携などの新機能（UI/UXディレクター）',
    result: '1年間で400万回線の申し込みを達成',
    communication: '英語、日本語',
    detail: {
      purpose:
        '携帯電話のWeb申し込みで、端末購入と回線契約をオンラインでスムーズに完結できるUX/UIを実現すること。コロナ禍において、店舗に依存しない申し込みチャネルを確立すること。',
      challenges: [
        '契約者の年齢（未成年は追加認証が必要）、端末のみの購入か回線契約を伴うか、契約済み回線数による制約など、多岐にわたる契約条件に対応する必要があった。',
        '本人確認（eKYC・書類アップロード）や、通信事業者グループの銀行システムとの連携が必要だった。',
        '総務省の規制要件を満たすための仕様調整が必要だった。',
        '国内の複数部署（ビジネス・法務・開発）と海外開発ベンダーとの調整を、日英両言語で行う必要があった。',
      ],
      roles: [
        'UI/UXディレクターとして、オンライン申し込みフローの設計と改善を主導。',
        '海外オフショアチームと連携し、eKYC機能や1クリック申し込みなどの新機能を開発（業務の約50%は英語）。',
        '社内法務部門やグループ企業と調整し、法令を遵守しながらプロジェクトを推進。',
      ],
      results: [
        '1年間で400万回線の申し込みを達成。',
        '新機能を15件開発（eKYCシステム、銀行のKYC連携、回線譲渡フローなど）。',
        '既存機能を15件改善（ポイント利用の促進、誤購入の防止、総額表示など）。',
        '担当案件で問い合わせを削減し、法令遵守にも貢献。',
      ],
    },
    en: {
      industry: 'Telecommunications',
      title: 'Web Application System for Mobile Phone Subscriptions',
      system:
        'Online application flow combining device purchase and line contracts. New features such as eKYC integration (as UI/UX director).',
      result: 'Achieved 4 million line applications within one year',
      communication: 'English, Japanese',
      detail: {
        purpose:
          'Enable smooth online completion of device purchases and line contracts in mobile phone web applications, with an optimized UX/UI. During the COVID-19 pandemic, establish an application channel that does not depend on stores.',
        challenges: [
          'Diverse contract conditions had to be supported: the applicant’s age (minors require additional verification), device-only purchase vs. line contract, and limits based on the number of lines already contracted.',
          'Identity verification (eKYC, document upload) and integration with the group’s banking system were required.',
          'Specification adjustments were needed to meet regulatory requirements.',
          'Coordination across multiple domestic departments (business, legal, development) and overseas development vendors had to be carried out in both Japanese and English.',
        ],
        roles: [
          'As UI/UX director, led the design and improvement of the online application flow.',
          'Worked with an overseas offshore team to develop new features such as eKYC and one-click applications (about 50% of work in English).',
          'Coordinated with internal legal departments and group companies, advancing the project while ensuring legal compliance.',
        ],
        results: [
          'Achieved 4 million line applications within one year.',
          'Developed 15 new features (eKYC system, KYC integration with the bank, line transfer flow, etc.).',
          'Improved 15 existing features (promoting point usage, preventing erroneous purchases, displaying total prices, etc.).',
          'Reduced inquiries for the projects in charge and contributed to legal compliance.',
        ],
      },
    },
  },
];

export const getAchievement = (slug: string) => achievements.find((a) => a.slug === slug);
