import Image from "next/image";

export default function MovementPage() {
  return (
    <div className="bg-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom max-w-4xl">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">ムーブメント</h1>
          <p className="max-w-2xl mx-auto text-charcoal-light">
            恒石のすべての時計の中で鼓動する、心臓部への探求。
          </p>
        </header>

        <div className="relative aspect-video w-full mb-16">
          <Image
            src="https://images.unsplash.com/photo-1590739958744-8c9e4210a562?q=80&w=2070&auto=format&fit=crop"
            alt="機械式時計のムーブメント"
            fill
            className="object-cover grayscale"
          />
        </div>

        <div className="prose prose-lg prose-headings:font-serif prose-headings:font-light prose-p:text-charcoal-light max-w-none">
          <h2>自社設計（インハウス・エンジニアリング）</h2>
          <p>
            既存のムーブメントを改造する多くの独立系時計メーカーとは異なり、恒石は完全に自社でキャリバーを設計しています。これにより、輪列の正確な形状を決定し、最大のエネルギー伝達と耐衝撃性を確保することができます。
          </p>
          
          <h2>クロノグラフ・キャリバー 一型</h2>
          <p>
            当社のフラッグシップ・ムーブメントである一型は、コラムホイールと垂直クラッチ機構を備えています。これにより、クロノグラフ作動時の秒針の針飛びを防ぎます。ムーブメントは300以上の個別の部品で構成されており、ブリッジの面取り（アングラージュ）など、それぞれが細心の注意を払って手作業で仕上げられています。
          </p>

          <h2>フリースプラング・テンプ</h2>
          <p>
            すべての恒石のムーブメントは、従来の緩急針の代わりに、ゴールド製の慣性ウェイトで調整されるフリースプラング・テンプを採用しています。このシステムは調整が非常に困難ですが、特に物理的な衝撃を受けた場合において、長期的に優れた計時安定性をもたらします。
          </p>
        </div>
      </div>
    </div>
  );
}
