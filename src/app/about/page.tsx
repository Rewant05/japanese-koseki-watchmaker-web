import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">私たちについて</h1>
          <p className="max-w-2xl mx-auto text-charcoal-light">
            時間の本質そのものを形にするという哲学。
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[3/4] w-full bg-steel/20">
            <Image
              src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=2070&auto=format&fit=crop"
              alt="恒石の時計作り"
              fill
              className="object-cover grayscale"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-serif mb-8">静かなる正確さ</h2>
            <div className="prose prose-p:text-charcoal-light max-w-none">
              <p>
                恒石では、時計製造とは時間を計ること以上の意味を持ちます。それは、時間をどのように表現するかという哲学的な探求です。私たちは、真のラグジュアリーは自慢するものではなく、静かに、そして確固として存在するものであると信じています。
              </p>
              <p>
                私たちの時計には、目立つロゴや余分なテキストはありません。私たちが提供するのは、手作業で作られた文字盤の質感、針の重み、そして日本の職人によって調律されたキャリバーの正確な鼓動だけです。
              </p>
              <p>
                東京を拠点とする独立系時計メーカーとして、私たちは株主やマスマーケットのトレンドに縛られることはありません。私たちの唯一の責任は、工芸そのものにあります。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
