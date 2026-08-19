import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-ivory/90 backdrop-blur-sm border-b border-steel/50 transition-colors duration-300">
      <div className="container-custom h-20 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl tracking-widest text-charcoal flex items-center gap-2 hover:text-copper transition-colors">
          恒石
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm tracking-widest text-charcoal-light">
          <Link href="/watches" className="hover:text-copper transition-colors">時計</Link>
          <Link href="/collections" className="hover:text-copper transition-colors">コレクション</Link>
          <Link href="/craftsmanship" className="hover:text-copper transition-colors">職人技</Link>
          <Link href="/journal" className="hover:text-copper transition-colors">紀行</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden lg:block text-xs tracking-widest border border-charcoal/20 px-4 py-2 hover:bg-charcoal hover:text-ivory transition-all">
            お問い合わせ
          </Link>
          <button className="md:hidden p-2 text-charcoal">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
