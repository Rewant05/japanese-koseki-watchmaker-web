import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { journalArticles } from "@/lib/data";

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = journalArticles.find(a => a.slug === resolvedParams.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="bg-ivory min-h-screen pt-12 pb-32">
      <div className="container-custom max-w-3xl">
        <Link href="/journal" className="inline-flex items-center gap-2 text-xs tracking-widest text-charcoal-light hover:text-charcoal transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" /> 紀行に戻る
        </Link>

        <article className="animate-fade-in-up">
          <header className="mb-12">
            <p className="text-xs text-copper-light mb-4 tracking-widest">{article.date}</p>
            <h1 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">{article.title}</h1>
            <p className="text-xl text-charcoal-light leading-relaxed">{article.excerpt}</p>
          </header>

          <div className="relative aspect-video w-full mb-16 bg-steel/20">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="prose prose-lg prose-headings:font-serif prose-headings:font-normal prose-p:text-charcoal/80 max-w-none">
            <p>
              現代の大量生産の世界において、手作業による時計製造という芸術は、非効率性への抵抗として存在しています。恒石では、この非効率性を障害としてではなく、計時の精神とつながるための不可欠な手段として受け入れています。
            </p>
            <p>
              私たちの文字盤の製作プロセスを考えてみてください。それは純粋な銀の円盤から始まります。それは完璧に平らになるまで手作業で研磨されます。次に、ガラスの粉末と金属酸化物の独自のブレンドを注意深く塗布します。これを摂氏800度で焼成し、冷却し、研磨し、再び焼成します。このプロセスを何度も繰り返します。
            </p>
            <h2>完璧さの追求</h2>
            <p>
              このプロセスにおけるわずかな温度変動や、空気中の微細な埃が、何日もの作業を台無しにする可能性があります。私たちのエナメル文字盤の約60%は、当社の厳格な品質管理基準を満たしていないため、廃棄されています。
            </p>
            <p>
              生き残った文字盤は、単なる時計の部品ではありません。それは人間の忍耐力の証であり、世代を超えて色褪せることのない深みと温かみを持っています。
            </p>
            <blockquote>
              「私たちは時計を作っているだけではありません。私たちは、時間を測定するための器を作っているのです。その器は、それが保持するものと同じくらい永遠でなければなりません。」
            </blockquote>
            <p>
              次に恒石の文字盤を見つめるときは、そこに費やされた時間を思い出してください。時間は、私たちが測定しようとしているものでありながら、マスターすることが最も難しい要素なのです。
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
