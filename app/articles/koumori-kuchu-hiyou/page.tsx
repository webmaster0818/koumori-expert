import type { Metadata } from "next";
import { ArticleLayout } from "../../components/ArticleLayout";
import { ComparisonTable } from "../../components/ComparisonTable";
import { RankingTable } from "../../components/RankingTable";
import { FAQ, FaqJsonLd, FaqItem } from "../../components/FAQ";
import { PROVIDERS, getTopProviders } from "../../lib/providers";
import { getArticle } from "../../lib/articles";

const meta = getArticle("koumori-kuchu-hiyou")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
};

const faqs: FaqItem[] = [
  {
    question: "コウモリ駆除の費用相場はいくらですか？",
    answer:
      "1箇所2〜3万円が中心帯で、侵入口の数・施工場所により変動します。屋根の高所で足場が必要な場合は40万円を超えるケースもあります。鳥獣保護管理法により殺処分が禁止のため、追い出し・侵入口封鎖・糞清掃が標準工程となります。",
  },
  {
    question: "足場代はどれくらいかかりますか？",
    answer:
      "屋根の高所作業で足場を組む場合、足場代は10万〜30万円が一般的なレンジです。2階建て住宅の屋根施工では、駆除費用本体より足場代のほうが高くなるケースもあります。可能であれば屋根足場を必要としない侵入口に対応する業者選びも検討項目です。",
  },
  {
    question: "見積もりに含まれる項目は？",
    answer:
      "標準的な見積もりには（1）追い出し作業費、（2）侵入口封鎖費、（3）糞清掃・消毒費、（4）足場費（必要な場合）、（5）保証費が含まれます。追加費用が発生する条件は見積書に明記してもらってください。",
  },
  {
    question: "保険は使えますか？",
    answer:
      "コウモリによる住宅被害そのものは火災保険の対象外が原則です。ただし、コウモリ侵入が原因の屋根損傷など、付随する物損は保険適用される可能性があります。具体的な適用可否は保険会社にご相談ください。",
  },
  {
    question: "6-8月は施工できないと聞きました",
    answer:
      "コウモリの出産・育児期（6-8月）に親コウモリを追い出すと、巣に残った幼獣が餓死してしまうリスクがあります。鳥獣保護管理法の精神に反するため、正規業者は6-8月の施工を避けるのが標準対応です。施工は11-3月の冬眠期、または4-5月・9-10月が適期となります。",
  },
];

export default function Page() {
  const top = getTopProviders();
  return (
    <ArticleLayout meta={meta}>
      <FaqJsonLd items={faqs} />
      <p>
        コウモリ駆除の費用は<strong>侵入口の数・施工場所の高さ・足場の必要性</strong>で大きく変わります。本記事では業界の相場帯を整理し、後悔しない見積もりの取り方を解説します。
      </p>

      <div className="notice-box">
        <p className="font-bold text-primary-dark mb-1">この記事の確認方針</p>
        <p className="text-sm leading-relaxed mb-0">
          掲載業者はすべて2026年5月時点で公式サイトを確認しています。料金は業界の公開情報・業者公式の記載をもとにレンジで提示し、推測値は使用していません。
        </p>
      </div>

      <h2>コウモリ駆除費用の構造</h2>
      <table>
        <thead>
          <tr><th>項目</th><th>費用レンジ</th><th>備考</th></tr>
        </thead>
        <tbody>
          <tr><td>追い出し作業</td><td>1〜3万円</td><td>侵入口数による</td></tr>
          <tr><td>侵入口封鎖（1箇所）</td><td>2〜3万円</td><td>5mm隙間も対象</td></tr>
          <tr><td>糞清掃・消毒</td><td>1〜5万円</td><td>被害範囲による</td></tr>
          <tr><td>足場（屋根施工時）</td><td>10〜30万円</td><td>2階建て以上</td></tr>
          <tr><td>合計（軽度・足場なし）</td><td>5〜15万円</td><td>低層・侵入口少数</td></tr>
          <tr><td>合計（重度・足場あり）</td><td>30〜50万円超</td><td>高所・複数侵入口</td></tr>
        </tbody>
      </table>

      <h2>費用の内訳：見積書で確認すべき項目</h2>
      <h3>1. 追い出し作業費</h3>
      <p>
        市販忌避剤・煙・光・超音波装置などを使ってコウモリを侵入口から追い出す作業費用です。1〜3万円が目安で、コウモリの個体数や侵入経路の複雑さで変動します。
      </p>
      <h3>2. 侵入口封鎖費</h3>
      <p>
        コウモリが侵入できないように、5mmの隙間まで含めて封鎖する建築的工事の費用です。1箇所2〜3万円が標準で、ステンレスメッシュ・コーキング・防鳥ネットなどの建材を使用します。
      </p>
      <h3>3. 糞清掃・消毒費</h3>
      <p>
        屋根裏・軒下に堆積したコウモリの糞を清掃し、消毒する作業費用です。ヒストプラズマ症などの感染症リスクがあるため、N95マスク・防護服での作業が必須です。
      </p>
      <h3>4. 足場費（屋根施工時）</h3>
      <p>
        2階屋根の高所作業では足場を組む必要があり、10〜30万円が追加費用になります。足場費は駆除費用本体より高くなることもあるため、見積書での明示が重要です。
      </p>
      <h3>5. 保証費</h3>
      <p>
        再発時の無償対応保証で、業者により5年〜10年の保証期間設定があります。保証範囲を書面で確認してください。
      </p>

      <h2>主要業者の比較</h2>
      <div className="not-prose my-6">
        <RankingTable providers={top} />
      </div>

      <h2>主要5社の比較表</h2>
      <div className="not-prose my-6">
        <ComparisonTable providers={PROVIDERS} />
      </div>

      <h2>追加費用が発生しやすいケース</h2>
      <ul>
        <li><strong>2階屋根・高所施工で足場が必要</strong>：10〜30万円の足場費用が追加</li>
        <li><strong>侵入口が多数ある場合</strong>：1箇所2〜3万円が積算される</li>
        <li><strong>糞清掃の範囲が広い場合</strong>：屋根裏全体の清掃で追加費用</li>
        <li><strong>断熱材交換が必要な場合</strong>：糞で汚染された断熱材の撤去・新設</li>
        <li><strong>神社・文化財などの特殊建築物</strong>：歴史的建造物の保全に配慮した特殊施工</li>
      </ul>

      <h2>後悔しない見積もりの取り方</h2>
      <ol>
        <li><strong>複数社で見積もりを取得する</strong>。最低でも2〜3社で相見積もりを取ります。</li>
        <li><strong>現地調査後の書面見積もりを基本とする</strong>。電話のみの概算金額は信頼性が低いです。</li>
        <li><strong>足場費の有無と金額を確認する</strong>。屋根施工時は足場費が大きな要素になります。</li>
        <li><strong>侵入口の場所と数を明記してもらう</strong>。写真付きの報告書を依頼するとよいです。</li>
        <li><strong>保証条件を書面で確認する</strong>。保証期間・再発時の対応範囲を明記。</li>
        <li><strong>6-8月の施工は避ける</strong>。出産・育児期の施工は鳥獣保護管理法の精神に反します。</li>
      </ol>

      <h2>季節と費用の関係</h2>
      <p>
        コウモリ駆除は<strong>11-3月の冬眠期</strong>が施工適期で、業者の予約も取りやすく費用も安定しています。4-5月や9-10月は繁忙期で予約が取りにくくなることがあります。6-8月は施工禁止期間のため、急ぎの場合でも翌秋以降の対応となります。
      </p>

      <h2>まとめ：足場の有無で費用が大きく変わる</h2>
      <p>
        コウモリ駆除の費用は<strong>侵入口の数と足場の有無</strong>で大きく変わります。1箇所2〜3万円の基本料金に、屋根施工の場合は足場代10〜30万円が加算されることを念頭に、複数社の見積もりで適正価格を見極めましょう。鳥獣保護管理法の遵守と6-8月の施工回避は正規業者の必須条件です。
      </p>

      <FAQ items={faqs} />
    </ArticleLayout>
  );
}
