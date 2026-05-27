export type ArticleMeta = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: "費用" | "症状" | "識別" | "対策" | "法律" | "補助金" | "比較" | "健康" | "封鎖技術" | "季節性";
};

export const ARTICLES: ArticleMeta[] = [
  {
    slug: "koumori-kuchu-hiyou",
    shortTitle: "駆除費用",
    title: "コウモリ駆除費用の相場｜1箇所2-3万円から足場あり40万円超",
    description:
      "コウモリ駆除費用は1箇所2〜3万円が中心帯で、屋根の足場が必要な場合は40万円を超えるケースもあります。鳥獣保護管理法により殺処分が禁止のため、追い出し・侵入口封鎖・糞清掃が標準工程。後悔しない見積もりの取り方を整理しました。",
    category: "費用",
  },
  {
    slug: "koumori-gyousha-erabikata",
    shortTitle: "業者の選び方",
    title: "コウモリ駆除業者の選び方｜鳥獣保護管理法対応と封鎖技術",
    description:
      "コウモリは鳥獣保護管理法で殺処分・捕獲が禁止されているため、業者選びは「鳥獣保護管理法対応」「5mm隙間封鎖技術」「6-8月の施工禁止期間の遵守」が必須条件。実在業者を編集部基準で比較しました。",
    category: "比較",
  },
  {
    slug: "koumori-jibun-de",
    shortTitle: "自分で駆除",
    title: "コウモリを自分で追い出す方法｜法律違反になる行為と忌避剤",
    description:
      "コウモリは鳥獣保護管理法により捕獲・殺処分が禁止されています。市販忌避剤や煙による追い出しは合法ですが、捕獲・殺傷は違法行為。DIYで可能な追い出し方法と、絶対にやってはいけないことを整理しました。",
    category: "対策",
  },
  {
    slug: "koumori-naki-goe",
    shortTitle: "鳴き声・羽音識別",
    title: "コウモリの鳴き声・羽音識別｜屋根裏音の正体",
    description:
      "コウモリの鳴き声は超音波が主ですが、可聴域では「カチカチ」「キーキー」という高音、羽音は「バタバタ」と特徴的です。ネズミ・イタチ・ハクビシンとの判別方法と、季節性のパターンを整理しました。",
    category: "識別",
  },
  {
    slug: "abura-koumori-seitai",
    shortTitle: "アブラコウモリの生態",
    title: "アブラコウモリ（イエコウモリ）の生態｜日本の家屋に住むコウモリ",
    description:
      "日本の家屋に侵入するコウモリのほとんどがアブラコウモリ（イエコウモリ）です。体長5cm前後、5mm隙間から侵入、夜行性、超音波で飛行などの生態と、繁殖期・冬眠期のサイクルを整理しました。",
    category: "識別",
  },
  {
    slug: "koumori-fun-kansenshou",
    shortTitle: "糞と感染症",
    title: "コウモリの糞による感染症｜ヒストプラズマ症・狂犬病ほか",
    description:
      "コウモリの糞には病原菌・寄生虫が含まれるリスクがあり、特にヒストプラズマ症（真菌感染症）はコウモリ糞を介した呼吸器感染が知られています。糞清掃時の安全対策と医療的留意点を厚労省情報をもとに整理しました。",
    category: "健康",
  },
  {
    slug: "chouju-hogo-hou-koumori",
    shortTitle: "鳥獣保護管理法",
    title: "鳥獣保護管理法とコウモリ｜捕獲・殺処分は禁止",
    description:
      "コウモリは鳥獣保護管理法の保護対象で、無許可の捕獲・殺処分は1年以下の懲役または100万円以下の罰金の対象です。合法的な対応は「追い出し」と「侵入口封鎖」のみ。法律の解説と業者の正規対応を整理しました。",
    category: "法律",
  },
  {
    slug: "koumori-fuusa-gijutsu",
    shortTitle: "5mm隙間封鎖技術",
    title: "コウモリ侵入口の5mm隙間封鎖技術｜建材選定ガイド",
    description:
      "コウモリは5mmの隙間からも侵入します。シーリング材・ステンレスメッシュ・コーキング・防鳥ネットなど、コウモリ侵入口の封鎖に使用される建材の選定基準と施工ポイントを整理しました。",
    category: "封鎖技術",
  },
  {
    slug: "koumori-kisetsu-calendar",
    shortTitle: "季節カレンダー",
    title: "コウモリ駆除の季節カレンダー｜6-8月施工禁止・11-3月適期",
    description:
      "コウモリ駆除は季節により施工可否が変わります。6-8月の出産・育児期は施工禁止（鳥獣保護管理法）、11-3月の冬眠期は適期、4-5月と9-10月は確認推奨。年間スケジュールを整理しました。",
    category: "季節性",
  },
  {
    slug: "koumori-hojo-kin-zenkoku",
    shortTitle: "47都道府県補助金",
    title: "コウモリ駆除の補助金一覧｜47都道府県の助成制度",
    description:
      "コウモリ駆除単独の補助金は限定的ですが、衛生害虫対策や鳥獣被害対策の一環として運用される場合があります。市町村単位の制度のため、自治体の生活衛生課・農林課への確認推奨ポイントを47都道府県別に整理しました。",
    category: "補助金",
  },
];

export function getArticle(slug: string): ArticleMeta | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
