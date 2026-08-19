export default function HeritagePage() {
  return (
    <div className="bg-charcoal text-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom max-w-4xl">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">歴史</h1>
          <p className="max-w-2xl mx-auto text-steel-dark">
            1988年の東京に根ざした、妥協なき精度の系譜。
          </p>
        </header>

        <div className="space-y-16 border-l border-steel/20 pl-8 ml-4">
          <div className="relative">
            <div className="absolute w-3 h-3 bg-copper rounded-full -left-[38px] top-2"></div>
            <h3 className="text-xl font-serif mb-2">1988年：創設</h3>
            <p className="text-steel-dark leading-relaxed">
              小助 浩が東京・銀座に小さな修復工房を設立し、極めて複雑なスイス製および日本のヴィンテージ・クロノメーターの修理を手がける。
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute w-3 h-3 bg-steel/50 rounded-full -left-[38px] top-2"></div>
            <h3 className="text-xl font-serif mb-2">1996年：最初のキャリバー</h3>
            <p className="text-steel-dark leading-relaxed">
              8年間の修復作業を経て、小助はキャリバー 一型 を発表。最大限の耐衝撃性を確保するために設計された、独自の輪列レイアウトを特徴とする手巻きムーブメント。
            </p>
          </div>

          <div className="relative">
            <div className="absolute w-3 h-3 bg-steel/50 rounded-full -left-[38px] top-2"></div>
            <h3 className="text-xl font-serif mb-2">2005年：光（KŌ）コレクション</h3>
            <p className="text-steel-dark leading-relaxed">
              ミニマリストラインの立ち上げ。純粋なエナメル文字盤、ザラツ研磨されたケース、そして余分なテキストの完全な排除という、恒石のシグネチャーデザイン言語を確立。
            </p>
          </div>

          <div className="relative">
            <div className="absolute w-3 h-3 bg-steel/50 rounded-full -left-[38px] top-2"></div>
            <h3 className="text-xl font-serif mb-2">2014年：工房の拡大</h3>
            <p className="text-steel-dark leading-relaxed">
              三型 ムーンフェイズ・モジュールの開発に対応するため、工房を東京の専用施設に移転し、伝統的な工芸と最先端のマイクロマニュファクチュアリングを融合。
            </p>
          </div>

          <div className="relative">
            <div className="absolute w-3 h-3 bg-steel/50 rounded-full -left-[38px] top-2"></div>
            <h3 className="text-xl font-serif mb-2">今日：探求は続く</h3>
            <p className="text-steel-dark leading-relaxed">
              恒石は誇り高き独立系ブランドとして、年間生産数を1,000本未満に維持しています。綿密な手作業による仕上げの基準を妥協することを意味するのであれば、生産規模を拡大することは断じてありません。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
