export default function ContactPage() {
  return (
    <div className="bg-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom max-w-2xl">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">お問い合わせ</h1>
          <p className="text-charcoal-light">
            恒石の時計に関するご購入、アフターサービス、またはご質問について承ります。
          </p>
        </header>

        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs tracking-widest text-charcoal">お名前</label>
              <input 
                type="text" 
                id="name" 
                className="w-full bg-transparent border-b border-steel py-3 focus:outline-none focus:border-charcoal transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs tracking-widest text-charcoal">メールアドレス</label>
              <input 
                type="email" 
                id="email" 
                className="w-full bg-transparent border-b border-steel py-3 focus:outline-none focus:border-charcoal transition-colors"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="subject" className="text-xs tracking-widest text-charcoal">お問い合わせ内容</label>
            <select 
              id="subject" 
              className="w-full bg-transparent border-b border-steel py-3 focus:outline-none focus:border-charcoal transition-colors appearance-none rounded-none"
            >
              <option value="">選択してください</option>
              <option value="purchase">ご購入について</option>
              <option value="service">修理・メンテナンス</option>
              <option value="press">プレス・取材</option>
              <option value="other">その他</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-xs tracking-widest text-charcoal">メッセージ</label>
            <textarea 
              id="message" 
              rows={6}
              className="w-full bg-transparent border-b border-steel py-3 focus:outline-none focus:border-charcoal transition-colors resize-none"
            ></textarea>
          </div>

          <button 
            type="button" 
            className="w-full bg-charcoal text-ivory py-4 text-sm tracking-widest hover:bg-copper transition-colors"
          >
            送信する
          </button>
        </form>
      </div>
    </div>
  );
}
