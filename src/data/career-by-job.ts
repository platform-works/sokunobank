/**
 * 職種別の転職相談窓口（/guides/career-by-job/）。1か所管理。
 *
 * 運用ルール:
 *   - rawTag は A8.net が掲載サイト「即納バンク」向けに発行したタグを無改変で保持し、ページ側で set:html で描画する。
 *     書き換え・一部抜き出し・複数箇所への複製をしない（同一ページで1回だけ描画）。
 *   - 説明文は公式サイトで確認した事実のみ（verifiedOn に確認日）。確認できない項目（費用・運営会社・対象年代）は書かない。
 *   - 「年収が上がる」「No.1」など、公式の実績数値や保証と受け取られる表現は転載しない（広告主のPR文も同様）。
 *   - A8の成果条件（年齢・地域など）は提携者向け情報のため本文には書かず、「対象条件は公式サイトで確認」と案内する。
 *   - 薬剤師は広告ではなく、姉妹サイト「ファーマバンク」への案内（PHARMA_LINK）。
 *   - 窓口を足す／外すときは、このファイルの配列だけを編集する。外すときは A8 側の提携状況も確認する。
 */
export type JobGroupId = 'general' | 'it' | 'consulting' | 'accounting' | 'creative' | 'apparel' | 'area';

export interface JobGroup {
  id: JobGroupId;
  /** 職種・分野の見出し */
  label: string;
  /** 見出し下の一文（その分野で窓口を選ぶときの観点） */
  lead: string;
}

export const JOB_GROUPS: JobGroup[] = [
  { id: 'general', label: '職種を問わず・まず相談したい', lead: '職種や業界をまだ絞れていない人向けの窓口です。経験を整理しながら、選択肢を広く見たいときに向きます。' },
  { id: 'it', label: 'ITエンジニア・セキュリティ', lead: '技術職は、扱う領域（開発・インフラ・セキュリティ）で求人の中身が大きく変わります。専門に特化した窓口を選ぶと、経験の伝え方を相談しやすくなります。' },
  { id: 'consulting', label: 'コンサル・M&A・DX・スタートアップ', lead: '選考の型や求められる経験が独特な分野です。業界を理解した担当者に、経歴の見せ方から相談できる窓口です。' },
  { id: 'accounting', label: '会計士・税理士・経理', lead: '会計・経理は、事業会社・会計事務所・監査法人などで働き方が異なります。資格や経験に合う求人を扱う窓口を選びます。' },
  { id: 'creative', label: 'マーケティング・クリエイティブ', lead: '広告・Web・広報などの職種に特化した窓口です。職務経歴だけでなく、制作物や実績の見せ方も相談できます。' },
  { id: 'apparel', label: 'アパレル・ファッション', lead: '販売・店舗の仕事を派遣で探したい人向けです。' },
  { id: 'area', label: '地域から探す', lead: '勤務地を地域で絞りたいときは、その地域の求人を専門に扱う窓口が候補になります。' },
];

export interface CareerAgent {
  id: string;
  group: JobGroupId;
  name: string;
  /** 公式サイトで確認できた内容（事実のみ） */
  summary: string;
  /** 公式サイトに記載がある対象（職種・地域など）。確認できなければ空文字 */
  target: string;
  /** 費用に関する公式の記載。確認できなければ空文字（本文には「公式で確認」と出す） */
  fee: string;
  /** 利用前に確認してほしい点 */
  caution: string;
  /** 公式サイトURL（広告ではない通常リンク） */
  officialUrl: string;
  /** 公式情報の確認日 YYYY-MM-DD */
  verifiedOn: string;
  /** A8.net発行のタグ（掲載サイト: 即納バンク）。無改変 */
  rawTag: string;
}

const COMMON_CAUTION = '対象となる年代・地域・経験などの条件は、サービスごとに異なります。申込の前に、公式サイトで確認してください。';

export const CAREER_AGENTS: CareerAgent[] = [
  {
    id: 'anna',
    group: 'general',
    name: 'ANNA',
    summary: '成長志向の20代・30代向けの、業界・職種を横断する総合型の転職エージェント。3年後・5年後から逆算したキャリア設計の相談ができます。',
    target: '20代・30代（公式の記載）',
    fee: '相談・利用は無料（公式サイトのFAQ）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://career.anna-agent.jp/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+9OAQAQ+5SFM+5YJRM" rel="nofollow">【ANNA】20代・30代のグロースキャリア転職
</a>
<img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BEE12+9OAQAQ+5SFM+5YJRM" alt="">`,
  },
  {
    id: 'assign',
    group: 'general',
    name: 'ASSIGN AGENT',
    summary: '20代〜30代のハイエンド層に特化したと案内される転職エージェント。キャリアプランの提案から相談できます。',
    target: '20代〜30代（公式の記載）',
    fee: '',
    caution: `${COMMON_CAUTION}費用の記載は公式サイトで確認できませんでした。申込前に確認してください。`,
    officialUrl: 'https://assign-inc.com/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+9N3V36+49JS+C33KY" rel="nofollow">若手ハイエンド特化の転職エージェント【アサイン】</a>
<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BEE12+9N3V36+49JS+C33KY" alt="">`,
  },
  {
    id: 'onecareer',
    group: 'general',
    name: 'ワンキャリア転職',
    summary: '転職を考える求職者向けのサービス。企業の年収・クチコミ・選考対策などの転職情報や、求人、キャリア面談などを提供しています。',
    target: '',
    fee: '会員登録は無料（公式の表示）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://plus.onecareer.jp/',
    verifiedOn: '2026-10-16',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+BB8N6Q+5O7E+BX3J6" rel="nofollow">【ワンキャリア転職】</a>

<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BEE12+BB8N6Q+5O7E+BX3J6" alt="">`,
  },
  {
    id: 'posiwill',
    group: 'general',
    name: 'POSIWILLエージェント紹介',
    summary: '転職エージェントを紹介するサービス。初回の相談で志向や状況を整理し、合うエージェント会社につなぎます。',
    target: 'ハイキャリア、エンジニア、セールス、経理などに対応（公式のFAQ）。オンライン中心で全国から利用できます。',
    fee: '「完全無料」と明記（公式サイト）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://lp.posiwill.jp/agent',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+9W1D5U+5H76+HVFKY" rel="nofollow">【POSIWILLエージェント紹介】</a>
<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BEE12+9W1D5U+5H76+HVFKY" alt="">`,
  },
  {
    id: 'techgo',
    group: 'it',
    name: 'TechGO（テックゴー）',
    summary: 'ITエンジニア専門の転職エージェント。キャリア相談から応募先の選定、選考対策、年収交渉、入社後のフォローまでを担当アドバイザーがサポートします。',
    target: 'ITエンジニアの転職希望者。未経験歓迎・第二新卒歓迎の求人も掲載（公式）。',
    fee: '無料登録・無料のキャリア相談と案内（公式サイト）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://tech-go.jp/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+B3I0BM+5B0Y+HV7V6" rel="nofollow">ITエンジニアの転職なら【TechGO（テックゴー）】</a>


<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4BEE12+B3I0BM+5B0Y+HV7V6" alt="">`,
  },
  {
    id: 'security',
    group: 'it',
    name: 'セキュリティプロ・テンショク',
    summary: 'セキュリティ職種に特化した転職エージェント。社内のセキュリティ組織からコンサルティング会社、SOC事業者まで幅広い求人を扱うとしています。',
    target: 'セキュリティエンジニア・コンサルタント。インフラや開発の経験があり、セキュリティ未経験の人の相談にも触れています（公式）。',
    fee: '登録は無料。書類添削・面接対策・年収交渉も無料（公式サイト）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://security.splash-eng.com/career/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+BA1RZ6+5N98+NTRMQ" rel="nofollow">【セキュリティプロ・テンショク】</a>
<img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BEE12+BA1RZ6+5N98+NTRMQ" alt="">`,
  },
  {
    id: 'groovement',
    group: 'consulting',
    name: 'Groovement Agent',
    summary: 'コンサルティング・スタートアップ・DX領域に特化した転職エージェント。専任コンサルタントによる無料のキャリア相談を案内しています。',
    target: '第二新卒から役員クラスまで。経験者だけでなく未経験者の相談も受け付けています（公式）。',
    fee: '無料のキャリア相談あり（公式サイト）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://groovement-agent.com/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+B6H6CI+4SXU+NTRMQ" rel="nofollow">【Groovement Agent】</a>
<img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BEE12+B6H6CI+4SXU+NTRMQ" alt="">`,
  },
  {
    id: 'sxars',
    group: 'consulting',
    name: 'sXars',
    summary: '関西に特化したコンサル転職エージェント。大阪を中心に、コンサルティング業界への転職を支援しています。経歴の見せ方の調整や選考対策も行うとしています。',
    target: 'コンサル領域（戦略・総合・ITコンサル／DX・財務／FAS）。関西勤務を前提とした求人（公式）。',
    fee: '相談は無料（公式サイトに「相談無料」と明記）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://lp.sxars.co.jp/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+9OW5WI+5YHY+5YRHE" rel="nofollow">【sXars】</a>
<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BEE12+9OW5WI+5YHY+5YRHE" alt="">`,
  },
  {
    id: 'newma',
    group: 'consulting',
    name: 'NewMA',
    summary: 'M&A・コンサル業界に特化したハイクラス向けの転職支援サービス。M&A業界出身者が、業界や求人の実情を伝えるとしています。',
    target: 'M&A・コンサル業界への転職希望者。求人例はM&A仲介、FAS、コンサル、経営企画、PEファンドなど（公式）。',
    fee: '無料相談として案内（公式サイト）。費用の詳しい説明は確認できませんでした。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://newma.co.jp/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+9QOGPU+5YCE+5YRHE" rel="nofollow">【NewMA】</a>
<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4BEE12+9QOGPU+5YCE+5YRHE" alt="">`,
  },
  {
    id: 'twinpro',
    group: 'accounting',
    name: 'ツインプロ',
    summary: '会計・経理人材の転職を支援する転職エージェント。求人紹介、書類添削、面接対策、内定後の条件交渉などを提供しています。',
    target: '会計士、USCPA、税理士、経理・財務経験者。事業会社の経理・財務、会計事務所・税理士法人、コンサル・FAS、監査法人の求人を扱います（公式）。',
    fee: '転職相談は無料と明記（公式サイト）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://twin-pro.jp/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+9RVBXE+5B0Y+BY642" rel="nofollow">経理の転職ならツインプロ</a>

<img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BEE12+9RVBXE+5B0Y+BY642" alt="">`,
  },
  {
    id: 'massmedian',
    group: 'creative',
    name: 'マスメディアン',
    summary: 'マーケティング・クリエイティブ分野に特化した転職エージェント。面接にはキャリアコンサルタントが同席し、条件交渉も担当するとしています。',
    target: 'マーケティング、広報・宣伝、グラフィックデザイナー、コピーライター、営業・アカウントエグゼクティブ、Webディレクター、編集者・ライターなど（公式）。',
    fee: '申込ボタンに「無料」と表示（公式サイト）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://www.massmedian.co.jp/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+9VFXK2+3JN0+5YJRM" rel="nofollow">【マスメディアン】</a>

<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4BEE12+9VFXK2+3JN0+5YJRM" alt="">`,
  },
  {
    id: 'apparel',
    group: 'apparel',
    name: 'アパレル派遣なび',
    summary: '派遣に特化した求人サイト。アパレル・ファッション分野の求人が中心で、販売・サービス・事務などの求人も掲載しています。',
    target: 'アパレル・ファッション業界の派遣求人（公式）。',
    fee: '',
    caution: `${COMMON_CAUTION}登録の費用や運営会社は公式サイトのこのページで確認できませんでした。登録前に会社概要を確認してください。`,
    officialUrl: 'https://haken.ca-ss.jp/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+A1E9LU+2PQC+5YJRM" rel="nofollow">アパレル派遣なび</a>
<img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BEE12+A1E9LU+2PQC+5YJRM" alt="">`,
  },
  {
    id: 'r4career',
    group: 'area',
    name: 'R4CAREER（東海：愛知・岐阜・三重）',
    summary: '名古屋を拠点とする転職エージェント。東海三県の求人を扱い、キャリアアドバイザーが専任で転職活動に伴走するとしています。電話またはWebで登録面談を行います。',
    target: '愛知・岐阜・三重（東海三県）。正社員の求人が中心（公式）。',
    fee: '「転職支援サービスは全て無料」と記載（公式サイト）。',
    caution: COMMON_CAUTION,
    officialUrl: 'https://www.r4career.co.jp/',
    verifiedOn: '2026-11-07',
    rawTag: `<a href="https://px.a8.net/svt/ejp?a8mat=4BEE12+9XTNZ6+576C+5YRHE" rel="nofollow">東海三県に特化した転職支援【R4CAREER】</a>
<img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BEE12+9XTNZ6+576C+5YRHE" alt="">`,
  },
];

/** 薬剤師は広告ではなく、姉妹サイト「ファーマバンク」の転職ページへ案内する */
export const PHARMA_LINK = {
  label: 'ファーマバンク「キャリア・転職」',
  href: 'https://pharmabank.jp/career/',
  summary: '薬剤師向けの情報サイトです。現職での改善や異動を検討しても解決しにくい場合に、転職を選択肢として整理しています。薬剤師向けの転職サービスの比較ページへの案内もあります。',
  verifiedOn: '2026-11-07',
};
