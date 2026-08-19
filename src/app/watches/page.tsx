import Image from "next/image";
import Link from "next/link";
import { watches } from "@/lib/data";

export default function WatchesPage() {
  return (
    <div className="bg-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom">
        <header className="mb-20 text-center animate-fade-in">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">時計</h1>
          <p className="max-w-2xl mx-auto text-charcoal-light">
            恒石のすべての時計は、プロポーション、メカニズム、そして抑制された美学の結晶です。機械式時計の完全なコレクションをご覧ください。
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-24">
          {watches.map((watch) => (
            <Link href={`/watches/${watch.slug}`} key={watch.slug} className="group flex flex-col items-center text-center">
              <div className="relative w-full aspect-[4/5] bg-steel/20 mb-8 overflow-hidden">
                <Image
                  src={watch.image}
                  alt={watch.name}
                  fill
                  className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>
              <h2 className="text-xs tracking-[0.2em] text-copper mb-3">{watch.collection}</h2>
              <h3 className="text-3xl font-serif mb-4">{watch.name}</h3>
              <p className="text-sm text-charcoal-light max-w-sm mb-6 line-clamp-2">{watch.description}</p>
              <span className="text-sm border-b border-transparent group-hover:border-charcoal transition-colors pb-1">
                詳細を見る
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
