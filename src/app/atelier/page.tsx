import Image from "next/image";

export default function AtelierPage() {
  return (
    <div className="bg-charcoal text-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">東京工房</h1>
          <p className="max-w-2xl mx-auto text-steel-dark">
            東京の静かな地区に佇む私たちの工房は、静寂と精度の聖域です。
          </p>
        </header>

        <div className="relative aspect-video w-full mb-24">
          <Image
            src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=2070&auto=format&fit=crop"
            alt="恒石工房の内部"
            fill
            className="object-cover opacity-60 mix-blend-luminosity"
          />
        </div>

        <div className="max-w-3xl mx-auto space-y-8 text-steel-dark text-lg leading-relaxed">
          <p>
            巨大な工業用時計工場とは異なり、恒石の工房は意図的に小さく保たれています。それは集中力を高めるために設計された空間であり、熟練の時計職人たちが北向きの自然光に照らされながら、ほぼ無音の中で作業を進めています。
          </p>
          <p>
            すべての時計職人が、ムーブメントの組み立てを最初から最後まで一人で担当します。組立ラインは存在しません。このアプローチにより、すべてのタイムピースに作り手の明確な個性が宿ることを保証します。
          </p>
          <p>
            組立室の空気は10分ごとに完全に入れ替わり、温度は摂氏22度、湿度は正確に45%に保たれています。この無菌室のような環境は、ミクロン単位で測定される部品や、何十年にもわたる信頼性の高い性能を保証する特殊な潤滑油を扱うために不可欠なのです。
          </p>
        </div>
      </div>
    </div>
  );
}
