export default function DealersPage() {
  return (
    <div className="bg-charcoal text-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom max-w-4xl">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">正規取扱店</h1>
          <p className="max-w-2xl mx-auto text-steel-dark">
            厳選された世界中の高級時計店にて、恒石のタイムピースをご覧いただけます。
          </p>
        </header>

        <div className="space-y-12">
          <div className="border border-steel/20 p-8 md:p-12">
            <h2 className="text-xs tracking-widest text-copper-light mb-8 uppercase">日本</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-serif mb-2">和光本店</h3>
                <p className="text-steel-dark text-sm leading-relaxed mb-4">
                  東京都中央区銀座4-5-11<br />
                  104-8105
                </p>
                <p className="text-sm text-copper">03-3562-2111</p>
              </div>
              <div>
                <h3 className="text-xl font-serif mb-2">アワーグラス銀座</h3>
                <p className="text-steel-dark text-sm leading-relaxed mb-4">
                  東京都中央区銀座5-4-6<br />
                  104-0061
                </p>
                <p className="text-sm text-copper">03-5537-7888</p>
              </div>
            </div>
          </div>

          <div className="border border-steel/20 p-8 md:p-12">
            <h2 className="text-xs tracking-widest text-copper-light mb-8 uppercase">北アメリカ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-serif mb-2">セリニ（Cellini）</h3>
                <p className="text-steel-dark text-sm leading-relaxed mb-4">
                  ニューヨーク州ニューヨーク<br />
                  パークアベニュー 430
                </p>
                <p className="text-sm text-copper">+1 212 888 0505</p>
              </div>
            </div>
          </div>

          <div className="border border-steel/20 p-8 md:p-12">
            <h2 className="text-xs tracking-widest text-copper-light mb-8 uppercase">ヨーロッパ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-serif mb-2">レ・ザルティザン・ド・ジュネーブ</h3>
                <p className="text-steel-dark text-sm leading-relaxed mb-4">
                  スイス、ジュネーブ<br />
                  リュ・デュ・ローヌ 42
                </p>
                <p className="text-sm text-copper">+41 22 731 22 22</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
