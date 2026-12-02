// felmat 害獣プロテック（2026-12-02 設置）。ASP 提供コードは href・img・パラメータを変えない（<a> の中身の文言と rel のみ調整）。
// 公式サイトで料金・対応地域を確認できていないため、条件は書かず公式での確認を案内する。
const CODE = `<a href="https://t.felmat.net/fmcl?ak=D90758.1.Y1343144.M138224G" target="_blank" rel="nofollow sponsored noopener">害獣プロテック</a><img src="https://t.felmat.net/fmimp/D90758.Y1343144.M138224G" width="1" height="1" alt="" style="border:none;" />`;

export function PrPartnerLink() {
  return (
    <div className="not-prose my-6 border border-border rounded-md bg-white p-4 text-sm leading-relaxed">
      <span className="inline-block text-xs font-bold border border-border rounded px-1.5 py-0.5 mr-2 align-middle">PR</span>
      上記の比較表とは別に、コウモリなどの害獣駆除の相談先として
      <span className="font-bold text-primary underline" dangerouslySetInnerHTML={{ __html: CODE }} />
      もあります。対応する動物・地域・料金・保証の内容は、公式サイトにてご確認ください。
    </div>
  );
}
