import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { watches } from "@/lib/data";

export default async function WatchDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const watch = watches.find(w => w.slug === resolvedParams.slug);

  if (!watch) {
    notFound();
  }

  return (
    <div className="bg-ivory min-h-screen">
      <div className="container-custom pt-8 pb-32">
        <Link href="/watches" className="inline-flex items-center gap-2 text-xs tracking-widest text-charcoal-light hover:text-charcoal transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" /> コレクションに戻る
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="relative aspect-[3/4] w-full bg-steel/20">
            <Image
              src={watch.image}
              alt={watch.name}
              fill
              priority
              className="object-cover mix-blend-multiply"
            />
          </div>

          <div className="flex flex-col justify-center animate-fade-in-up">
            <h1 className="text-xs tracking-[0.3em] text-copper mb-4">{watch.collection} コレクション</h1>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">{watch.name}</h2>
            <p className="text-xl text-charcoal/70 mb-8">{watch.price}</p>
            
            <p className="text-charcoal-light leading-relaxed mb-12">
              {watch.description}
            </p>

            <div className="border-t border-steel pt-10 mb-12">
              <h3 className="text-xs tracking-widest text-charcoal mb-8">技術仕様</h3>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-sm">
                <div>
                  <dt className="text-charcoal-light mb-1">ムーブメント</dt>
                  <dd className="font-medium">{watch.details.movement}</dd>
                </div>
                <div>
                  <dt className="text-charcoal-light mb-1">パワーリザーブ</dt>
                  <dd className="font-medium">{watch.details.powerReserve}</dd>
                </div>
                <div>
                  <dt className="text-charcoal-light mb-1">ケース</dt>
                  <dd className="font-medium">{watch.details.case}</dd>
                </div>
                <div>
                  <dt className="text-charcoal-light mb-1">厚さ</dt>
                  <dd className="font-medium">{watch.details.thickness}</dd>
                </div>
                <div>
                  <dt className="text-charcoal-light mb-1">防水性能</dt>
                  <dd className="font-medium">{watch.details.waterResistance}</dd>
                </div>
                <div>
                  <dt className="text-charcoal-light mb-1">文字盤</dt>
                  <dd className="font-medium">{watch.details.dial}</dd>
                </div>
                <div className="md:col-span-2">
                  <dt className="text-charcoal-light mb-1">ストラップ</dt>
                  <dd className="font-medium">{watch.details.strap}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-charcoal text-ivory px-8 py-4 text-sm tracking-widest hover:bg-copper transition-colors text-center">
                購入に関するお問い合わせ
              </Link>
              <Link href="/dealers" className="border border-charcoal text-charcoal px-8 py-4 text-sm tracking-widest hover:bg-charcoal hover:text-ivory transition-colors text-center">
                正規取扱店を探す
              </Link>
            </div>
            <p className="text-xs text-charcoal-light mt-6 italic">{watch.details.limited}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
