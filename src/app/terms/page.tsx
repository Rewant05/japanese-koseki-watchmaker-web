export default function TermsPage() {
  return (
    <div className="bg-ivory min-h-screen pt-24 pb-32">
      <div className="container-custom max-w-3xl">
        <header className="mb-20 text-center">
          <h1 className="text-4xl md:text-6xl mb-6 font-serif">利用規約</h1>
        </header>

        <div className="prose prose-p:text-charcoal-light max-w-none">
          <p>
            本利用規約は、当社のウェブサイトの利用、および恒石からの製品の購入について規定するものです。
          </p>

          <h2 className="text-2xl font-serif mt-12 mb-6">知的財産権</h2>
          <p>
            本サイトのすべてのコンテンツ（テキスト、グラフィック、ロゴ、画像、およびソフトウェアを含みますが、これらに限定されません）は、恒石の財産であり、日本の著作権法および国際著作権法によって保護されています。
          </p>

          <h2 className="text-2xl font-serif mt-12 mb-6">購入および保証</h2>
          <p>
            当社の保証は、製造上の欠陥のみを対象としています。不正な第三者による時計の分解、または不適切な使用による損傷は、5年間の保証を無効にします。
          </p>

          <h2 className="text-2xl font-serif mt-12 mb-6">準拠法</h2>
          <p>
            本規約は日本法に準拠し、同法に従って解釈されるものとします。本規約から生じる紛争は、東京地方裁判所の専属的管轄に服するものとします。
          </p>
        </div>
      </div>
    </div>
  );
}
