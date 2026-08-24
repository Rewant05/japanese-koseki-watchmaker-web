import Image from "next/image";
import Link from "next/link";
import { collections, watches, journalArticles } from "@/lib/data";

export default function Home() {
  const signatureWatch = watches[0];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center bg-charcoal text-ivory">
        <Image
          src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop"
          alt="恒石の時計"
          fill
          priority
          quality={60}
          className="object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/30"></div>
        <div className="relative z-10 text-center container-custom flex flex-col items-center animate-fade-in-up">
          <p className="tracking-[0.3em] text-xs mb-6 text-copper-light">独立系高級時計メーカー</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight font-serif">
            絶対的<br />
            <span className="font-light">精度の追求</span>
          </h1>
          <Link href="/watches" className="group flex items-center gap-4 border border-ivory/30 px-8 py-4 hover:bg-ivory hover:text-charcoal transition-all duration-500 text-sm tracking-widest">
            コレクションを見る
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </section>

      {/* Signature Watch Highlight */}
      <section className="py-24 md:py-32 bg-ivory">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative aspect-[4/5] w-full overflow-hidden shadow-2xl">
            <Image
              src={signatureWatch.image}
              alt={signatureWatch.name}
              fill
              priority
              quality={60}
              className="object-cover hover:scale-105 transition-transform duration-1000 ease-out"
            />
          </div>
          <div className="order-1 md:order-2 flex flex-col justify-center">
            <h2 className="text-xs tracking-widest text-copper mb-4">シグネチャーモデル</h2>
            <h3 className="text-4xl md:text-5xl mb-6 font-serif">{signatureWatch.name}</h3>
            <p className="text-charcoal-light leading-relaxed mb-8 max-w-md">
              {signatureWatch.description}
            </p>
            <div className="space-y-4 mb-10 text-sm border-l border-steel pl-6">
              <p><span className="font-semibold">ムーブメント:</span> {signatureWatch.details.movement}</p>
              <p><span className="font-semibold">ケース:</span> {signatureWatch.details.case}</p>
              <p><span className="font-semibold">限定:</span> {signatureWatch.details.limited}</p>
            </div>
            <Link href={`/watches/${signatureWatch.slug}`} className="flex items-center gap-2 text-sm tracking-widest hover:text-copper transition-colors w-max">
              詳細を見る <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy / Precision */}
      <section className="py-32 bg-charcoal text-ivory text-center">
        <div className="container-custom max-w-3xl flex flex-col items-center">
          <span className="text-copper-light mb-8 opacity-70">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </span>
          <h2 className="text-3xl md:text-5xl leading-tight mb-8 font-serif">
            「真のラグジュアリーはささやくものです。それはミクロ単位の公差、隠されたブリッジの鏡面仕上げ、そして完璧な脱進機の静かなリズムの中に見出されます。」
          </h2>
          <p className="tracking-[0.2em] text-xs text-steel-dark">小助 浩、マスターウォッチメーカー</p>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 bg-steel/30">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif">コレクション</h2>
            </div>
            <Link href="/collections" className="hidden md:flex items-center gap-2 text-sm tracking-widest hover:text-copper transition-colors">
              すべて見る <span>→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {collections.slice(0, 2).map((collection) => (
              <Link href={`/collections`} key={collection.name} className="group block relative aspect-[16/10] overflow-hidden bg-charcoal">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent flex flex-col justify-end p-8 md:p-12">
                  <h3 className="text-ivory text-3xl mb-2 font-serif">{collection.name}</h3>
                  <p className="text-steel max-w-sm text-sm">{collection.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship & Atelier */}
      <section className="py-24">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-0 border border-steel/50">
          <div className="relative aspect-square lg:aspect-auto">
            <Image
              src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=2070&auto=format&fit=crop"
              alt="時計職人"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <div className="flex flex-col justify-center p-12 md:p-24 bg-ivory">
            <h2 className="text-xs tracking-widest text-copper mb-4">東京の工房</h2>
            <h3 className="text-3xl md:text-4xl mb-6 font-serif">時が手作業で組み立てられる場所</h3>
            <p className="text-charcoal-light leading-relaxed mb-8">
              東京の静かな工房では、時が違う流れ方をしています。恒石の時計のすべての部品は、手作業で仕上げられ、組み立てられ、調整されます。伝統的な技術と現代の冶金学を組み合わせ、妥協のない耐久性と美しさを持つムーブメントを生み出しています。
            </p>
            <Link href="/atelier" className="inline-block border-b border-charcoal pb-1 w-max text-xs tracking-widest hover:text-copper hover:border-copper transition-colors">
              工房の中へ
            </Link>
          </div>
        </div>
      </section>

      {/* Journal / Latest */}
      <section className="py-24 bg-ivory border-t border-steel/30">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl mb-16 text-center font-serif">紀行</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {journalArticles.slice(0, 3).map((article) => (
              <Link href={`/journal/${article.slug}`} key={article.slug} className="group hover-lift block">
                <div className="relative aspect-[4/3] w-full mb-6 overflow-hidden bg-steel">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-xs text-copper-light mb-3 tracking-widest">{article.date}</p>
                <h3 className="text-xl mb-3 font-serif">{article.title}</h3>
                <p className="text-sm text-charcoal-light line-clamp-2">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
