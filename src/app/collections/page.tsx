import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/data";

export default function CollectionsPage() {
  return (
    <div className="bg-charcoal text-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom">
        <header className="mb-24 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">コレクション</h1>
          <p className="max-w-2xl mx-auto text-steel-dark">
            日本の伝統的な職人技への妥協なき献身によって結ばれた、4つの異なる計時哲学。
          </p>
        </header>

        <div className="space-y-32">
          {collections.map((collection, index) => (
            <div key={collection.name} className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 md:gap-24 items-center`}>
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-steel/20">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-1000 ease-out opacity-80 hover:opacity-100"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h2 className="text-4xl md:text-5xl font-serif mb-6">{collection.name}</h2>
                <p className="text-steel-dark leading-relaxed mb-8 max-w-md">
                  {collection.description}
                  <br /><br />
                  {collection.name} コレクション内の各時計は、東京の工房で厳格なテストを受け、世代を超えて続く性能を保証します。
                </p>
                <Link href="/watches" className="group flex items-center gap-2 text-sm tracking-widest text-copper-light hover:text-copper transition-colors w-max">
                  {collection.name} の時計を見る <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
