export default function FAQPage() {
  return (
    <div className="bg-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom max-w-3xl">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">よくあるご質問</h1>
        </header>

        <div className="space-y-12">
          <div className="border-b border-steel pb-8">
            <h2 className="text-xl font-serif mb-4 text-charcoal">時計の購入方法は？</h2>
            <p className="text-charcoal-light leading-relaxed">
              恒石の時計は、当社のウェブサイトから直接お問い合わせいただくか、世界中の限られた正規取扱店ネットワークを通じてご購入いただけます。生産数が非常に限られているため、特定のモデルについてはお待ちいただく場合がございます。
            </p>
          </div>

          <div className="border-b border-steel pb-8">
            <h2 className="text-xl font-serif mb-4 text-charcoal">オーバーホールの推奨期間は？</h2>
            <p className="text-charcoal-light leading-relaxed">
              お客様の時計の精度と寿命を維持するため、5年ごとのオーバーホールを推奨しております。すべてのオーバーホールは東京の自社工房で行われ、組み立てた職人と同じ基準で細心の注意を払って作業が行われます。
            </p>
          </div>

          <div className="border-b border-steel pb-8">
            <h2 className="text-xl font-serif mb-4 text-charcoal">保証期間について教えてください。</h2>
            <p className="text-charcoal-light leading-relaxed">
              すべての恒石のタイムピースには、製造上の欠陥に対する5年間の国際保証が付いています。
            </p>
          </div>

          <div className="border-b border-steel pb-8">
            <h2 className="text-xl font-serif mb-4 text-charcoal">工房を見学することは可能ですか？</h2>
            <p className="text-charcoal-light leading-relaxed">
              時計職人の集中力と工房の無菌環境を維持するため、一般公開は行っておりません。ただし、既存のお客様へのプライベートな見学は、リクエストに応じてご案内できる場合がございます。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
