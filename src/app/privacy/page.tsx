export default function PrivacyPage() {
  return (
    <div className="bg-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom max-w-3xl">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">プライバシーポリシー</h1>
        </header>

        <div className="prose prose-p:text-charcoal-light max-w-none">
          <p>
            恒石（以下「当社」）は、お客様のプライバシーを尊重し、お客様の個人データを保護することをお約束します。本プライバシーポリシーでは、お客様が当社のウェブサイトを訪問した際、または当社のサービスを利用した際に、お客様の個人データがどのように取り扱われるかについてお知らせします。
          </p>
          
          <h2 className="text-2xl font-serif mt-12 mb-6">1. 収集するデータ</h2>
          <p>
            当社は、氏名、連絡先情報、購入履歴など、お客様が直接当社に提供した情報を収集する場合があります。
          </p>

          <h2 className="text-2xl font-serif mt-12 mb-6">2. データの使用方法</h2>
          <p>
            当社は、お客様の情報を、時計やサービスの提供、保証に関するお客様との連絡、および同意がある場合は、新しいタイムピースやイベントに関する情報の送信のためにのみ使用します。
          </p>

          <h2 className="text-2xl font-serif mt-12 mb-6">3. データセキュリティ</h2>
          <p>
            当社は、お客様の個人データが偶然に失われたり、不正な方法で使用またはアクセスされたり、変更されたり、開示されたりすることを防ぐための適切なセキュリティ対策を講じています。
          </p>
        </div>
      </div>
    </div>
  );
}
