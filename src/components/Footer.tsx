import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-indigo text-ivory/80 py-16 mt-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-ivory/10 pb-12 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl text-ivory mb-6 tracking-widest">恒石</h3>
            <p className="max-w-sm text-sm leading-relaxed mb-6">
              絶対的な精度と抑制されたエレガンスの追求に捧げられた、独立系日本の時計メーカー。東京にて製造。
            </p>
            <div className="flex gap-4">
              <div className="w-8 h-8 border border-ivory/20 flex items-center justify-center hover:bg-ivory hover:text-indigo transition-colors cursor-pointer">
                聯
              </div>
              <div className="w-8 h-8 border border-ivory/20 flex items-center justify-center hover:bg-ivory hover:text-indigo transition-colors cursor-pointer">
                写
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs tracking-widest text-copper-light mb-6">コレクション</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/watches" className="hover:text-ivory transition-colors">すべての時計</Link></li>
              <li><Link href="/collections" className="hover:text-ivory transition-colors">真 (SHIN) クロノグラフ</Link></li>
              <li><Link href="/collections" className="hover:text-ivory transition-colors">光 (KŌ) ミニマリスト</Link></li>
              <li><Link href="/collections" className="hover:text-ivory transition-colors">月 (TSUKI) ムーンフェイズ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest text-copper-light mb-6">メゾン</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-ivory transition-colors">私たちについて</Link></li>
              <li><Link href="/craftsmanship" className="hover:text-ivory transition-colors">職人技</Link></li>
              <li><Link href="/atelier" className="hover:text-ivory transition-colors">工房</Link></li>
              <li><Link href="/heritage" className="hover:text-ivory transition-colors">歴史</Link></li>
              <li><Link href="/journal" className="hover:text-ivory transition-colors">紀行</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-ivory transition-colors">プライバシーポリシー</Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">利用規約</Link>
            <Link href="/faq" className="hover:text-ivory transition-colors">よくあるご質問</Link>
          </div>
          <p>&copy; {new Date().getFullYear()} 恒石時計製造. 無断転載を禁じます。</p>
        </div>
      </div>
    </footer>
  );
}
