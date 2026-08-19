import Image from "next/image";

export default function CraftsmanshipPage() {
  return (
    <div className="bg-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">職人技</h1>
          <p className="max-w-2xl mx-auto text-charcoal-light">
            恒石の時計の魂は、職人の手から生まれます。目に見えないミクロの細部への献身。
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative aspect-[4/5] w-full">
            <Image
              src="https://images.unsplash.com/photo-1509650085816-c95610ec1f21?q=80&w=2070&auto=format&fit=crop"
              alt="時計ケースの研磨"
              fill
              className="object-cover grayscale"
            />
          </div>
          <div className="md:pl-12">
            <h2 className="text-3xl font-serif mb-6">ザラツ研磨</h2>
            <p className="text-charcoal-light leading-relaxed mb-6">
              当社のケースは、ザラツ研磨として知られる日本の伝統的な下地処理技術を用いて仕上げられています。この方法は、何年もの専門的な訓練を必要とし、光学的な歪みのない鏡面のような仕上がりと、絶対的な平滑面を生み出します。
            </p>
            <p className="text-charcoal-light leading-relaxed">
              光が恒石のケースに当たると、深くブラッシュ加工された表面とザラツ研磨されたエッジの間のコントラストが、光と影の劇的な相互作用を生み出します。これこそが、私たちのデザイン言語の特徴です。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 md:pr-12 text-right">
            <h2 className="text-3xl font-serif mb-6">エナメルと漆の文字盤</h2>
            <p className="text-charcoal-light leading-relaxed mb-6">
              時計の顔は、時間のキャンバスを表しています。私たちのピュアアイボリーの文字盤は焼成エナメルであり、不良率が高い非常に困難なプロセスを経ています。完璧なものだけが生き残るのです。
            </p>
            <p className="text-charcoal-light leading-relaxed">
              暗い色の文字盤には、漆塗りの技術を採用しています。ミクロの層を幾重にも塗り重ね、何週間もかけて硬化させることで、肉眼では果てしなく続くような奥行きを実現しています。
            </p>
          </div>
          <div className="order-1 md:order-2 relative aspect-[4/5] w-full">
            <Image
              src="https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=2070&auto=format&fit=crop"
              alt="文字盤の製作"
              fill
              className="object-cover grayscale"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
