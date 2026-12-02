import Link from "next/link";
import { ARTICLES } from "./lib/articles";
import { getTopProviders, PROVIDERS } from "./lib/providers";
import { ComparisonTable } from "./components/ComparisonTable";
import { PrPartnerLink } from "./components/PrPartnerLink";
import { RankingTable } from "./components/RankingTable";
import { RegionList } from "./components/RegionList";
import { CTAButton, PhoneCTA } from "./components/CTAButton";
import { FAQ, FaqJsonLd, FaqItem } from "./components/FAQ";

const faqs: FaqItem[] = [
  {
    question: "コウモリ駆除の費用はいくらかかりますか？",
    answer:
      "コウモリ駆除の費用は侵入口の数・施工場所で大きく変わります。1箇所2〜3万円が中心帯ですが、屋根の高所で足場が必要な場合は40万円を超えるケースもあります。鳥獣保護管理法により殺処分が禁止のため、追い出し・侵入口封鎖・糞清掃が標準工程です。現地調査の無料相談から始めるのが安全です。",
  },
  {
    question: "自分でコウモリを捕まえてもよいですか？",
    answer:
      "コウモリは鳥獣保護管理法の保護対象で、無許可の捕獲・殺処分は1年以下の懲役または100万円以下の罰金の対象になります。市販忌避剤や煙による追い出しは合法ですが、捕獲・殺傷・殺虫剤の直接噴射は違法行為です。合法的な対応は「追い出し」と「侵入口封鎖」のみと覚えてください。",
  },
  {
    question: "コウモリの駆除に適した時期は？",
    answer:
      "11月〜3月の冬眠期、4月〜5月の繁殖前、9月〜10月の繁殖後が施工適期です。一方、6月〜8月は出産・育児期にあたるため、母コウモリと幼獣が分離されると幼獣が死亡するリスクがあり、鳥獣保護管理法の精神に反するため施工を避けるべき期間です。",
  },
  {
    question: "コウモリの侵入口はどれくらいの大きさですか？",
    answer:
      "日本の家屋に侵入するアブラコウモリは体長5cm前後で、わずか5mmの隙間からも侵入できます。屋根の隙間・換気口・配管周りなど、人間が見落としがちな細い隙間も塞ぐ必要があるため、専門業者の建築的封鎖技術が重要です。",
  },
  {
    question: "コウモリの糞に健康リスクはありますか？",
    answer:
      "コウモリの糞には病原菌や寄生虫が含まれるリスクがあり、特にヒストプラズマ症（真菌感染症）はコウモリ糞の粉塵を吸入することで感染する可能性があります。清掃時は必ずN95マスク・手袋・防護メガネを着用し、可能であれば専門業者に依頼してください。",
  },
];

const persona = [
  {
    title: "屋根裏の羽音・鳴き声で困っている方",
    desc: "コウモリは5mm隙間から侵入し、屋根裏や軒下に住み着きます。6-8月の出産期は施工不可のため、適期での対応が重要です。",
    link: "/articles/koumori-naki-goe/",
    cta: "鳴き声・羽音識別を読む",
  },
  {
    title: "業者の選び方がわからない方",
    desc: "鳥獣保護管理法に対応した正規業者、5mm隙間封鎖技術を持つ業者を編集部基準で比較しています。",
    link: "/articles/koumori-gyousha-erabikata/",
    cta: "業者の選び方を見る",
  },
  {
    title: "法律や季節性が気になる方",
    desc: "鳥獣保護管理法による殺処分禁止、6-8月の施工禁止期間など、合法的な駆除のために知っておくべき情報を整理しています。",
    link: "/articles/chouju-hogo-hou-koumori/",
    cta: "鳥獣保護管理法を確認する",
  },
];

export default function Home() {
  const top = getTopProviders();

  return (
    <>
      <FaqJsonLd items={faqs} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-primary-dark text-white">
        <div aria-hidden className="absolute inset-0">
          <img src="/images/hero.png" alt="" className="w-full h-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/85 to-primary-dark/30" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 py-16 md:py-24">
          <p className="text-accent-light text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-4">
            Koumori Expert Navi 2026
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight mb-5">
            コウモリ駆除を、
            <br />
            <span className="text-accent-light">法律と季節性</span>で選ぶ。
          </h1>
          <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
            鳥獣保護管理法対応の正規業者のみを厳選。5mm隙間封鎖技術・季節カレンダー（6-8月施工禁止）・ヒストプラズマ症対策まで、コウモリ駆除に本当に必要な情報を集約しました。
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <CTAButton href="/articles/koumori-gyousha-erabikata/" variant="accent">
              業者の選び方を見る
            </CTAButton>
            <CTAButton
              href="/articles/koumori-kisetsu-calendar/"
              variant="outline"
              className="bg-white/10 text-white border-white/40 hover:bg-white/20"
            >
              季節カレンダーを確認
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-muted-bg border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs md:text-sm text-foreground/80">
            <div className="flex items-start gap-2">
              <span className="text-accent font-bold">01</span>
              <p>鳥獣保護管理法対応の業者のみ掲載</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-accent font-bold">02</span>
              <p>5mm隙間封鎖の建築技術を解説</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-accent font-bold">03</span>
              <p>6-8月施工禁止の季節カレンダー</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-accent font-bold">04</span>
              <p>ヒストプラズマ症の安全対策ガイド</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ranking */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-dark mb-2 text-center">
          コウモリ駆除おすすめ業者ランキング
        </h2>
        <p className="text-muted text-sm text-center mb-8">
          鳥獣保護管理法対応・封鎖技術・保証期間の3軸で厳選した、公式情報を確認済みの専門業者です
        </p>
        <RankingTable providers={top} />
        <div className="text-center mt-8">
          <CTAButton href="/articles/koumori-gyousha-erabikata/" variant="primary">
            すべての業者比較を見る（全5社）
          </CTAButton>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-muted-bg py-14">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-dark mb-2 text-center">
            主要5社の対応エリア・保証 一覧
          </h2>
          <p className="text-muted text-sm text-center mb-8">
            気になる業者を素早く比較できます
          </p>
          <ComparisonTable providers={PROVIDERS} />
          <PrPartnerLink />
        </div>
      </section>

      {/* Persona */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-dark mb-2 text-center">
          あなたの状況から、必要な記事へ
        </h2>
        <p className="text-muted text-sm text-center mb-8">
          被害の状況や知りたい情報に合わせてご案内します
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {persona.map((p) => (
            <div
              key={p.title}
              className="bg-white border border-border rounded-md p-6 flex flex-col"
            >
              <h3 className="font-display text-lg font-bold text-primary-dark mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-foreground/80 leading-relaxed mb-5 flex-1">
                {p.desc}
              </p>
              <CTAButton href={p.link} variant="outline" className="w-full">
                {p.cta}
              </CTAButton>
            </div>
          ))}
        </div>
      </section>

      {/* All articles */}
      <section className="bg-muted-bg py-14">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-dark mb-2 text-center">
            記事カテゴリ一覧
          </h2>
          <p className="text-muted text-sm text-center mb-8">
            全{ARTICLES.length}本の専門記事を公開しています
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ARTICLES.map((a) => (
              <Link
                key={a.slug}
                href={`/articles/${a.slug}/`}
                className="block bg-white border border-border rounded-sm px-5 py-4 hover:border-primary hover:shadow-sm transition-all"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-block bg-primary/10 text-primary border border-primary/20 text-[10px] font-bold px-2 py-0.5 rounded-sm whitespace-nowrap mt-0.5">
                    {a.category}
                  </span>
                  <div className="flex-1">
                    <p className="font-bold text-sm text-primary-dark leading-snug mb-1">
                      {a.shortTitle}
                    </p>
                    <p className="text-xs text-muted leading-relaxed line-clamp-2">
                      {a.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Subsidy summary */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-dark mb-2 text-center">
          47都道府県の補助金 確認マップ
        </h2>
        <p className="text-muted text-sm text-center mb-8">
          鳥獣被害補助・衛生害虫対策は市区町村ごとに制度が異なるため、地域の窓口を一覧で確認できます
        </p>
        <RegionList variant="summary" />
        <div className="text-center mt-8">
          <CTAButton href="/articles/koumori-hojo-kin-zenkoku/" variant="primary">
            47都道府県の詳細を見る
          </CTAButton>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted-bg py-10">
        <FAQ items={faqs} />
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary text-white py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
            まずは現地調査・見積もり無料の業者へ
          </h2>
          <p className="text-white/85 mb-8 text-sm md:text-base leading-relaxed">
            無理な自己駆除は法律違反や追加被害のおそれがあります。
            <br className="hidden md:inline" />
            無料相談で被害状況を共有することからはじめましょう。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <CTAButton
              href="https://gaiju-buzz.com/"
              external
              sponsored
              variant="accent"
            >
              害獣BUZZ 公式
            </CTAButton>
            <PhoneCTA phone="0120-987-282" label="ハウスプロテクトに電話" />
          </div>
          <p className="text-white/55 text-[10px] mt-6">
            ※業者の対応エリア・料金は2026-05-28時点の公式サイト確認情報です。最新情報は各公式をご確認ください。
          </p>
        </div>
      </section>
    </>
  );
}
