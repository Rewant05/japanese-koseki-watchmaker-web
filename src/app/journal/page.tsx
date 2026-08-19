import Image from "next/image";
import Link from "next/link";
import { journalArticles } from "@/lib/data";

export default function JournalPage() {
  return (
    <div className="bg-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">紀行</h1>
          <p className="max-w-2xl mx-auto text-charcoal-light">
            私たちの工房からの物語、技術的な洞察、そして哲学的な考察。
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {journalArticles.map((article) => (
            <Link href={`/journal/${article.slug}`} key={article.slug} className="group hover-lift block">
              <div className="relative aspect-[4/3] w-full mb-6 overflow-hidden bg-steel/20">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="text-xs text-copper-light mb-3 tracking-widest">{article.date}</p>
              <h2 className="text-2xl mb-3 font-serif">{article.title}</h2>
              <p className="text-sm text-charcoal-light line-clamp-3">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
