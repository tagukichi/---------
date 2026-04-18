function About() {
  useReveal();
  return (
    <section id="about">
      <div className="wrap">
        <div className="section-header reveal">
          <p className="h-eyebrow"><span className="num">08</span>ABOUT — 会社について</p>
          <h2 className="h-section">私たちは、小さな<br/>専門家の集団です。</h2>
        </div>
        <div className="about-layout reveal">
          <div>
            <div className="about-kanji">共<span className="accent">創</span></div>
            <p className="mono small" style={{ marginTop: 20, letterSpacing: '0.2em' }}>KYŌ-SŌ / co-creation</p>
          </div>
          <div>
            <p className="about-statement">
              受託開発を、<span className="emph">「作業」</span>ではなく<br/>
              お客様との<span className="emph">「共創」</span>へ。
            </p>
            <p className="about-body">
              チムワークスは2017年、大手SIerから独立した4人のエンジニアによって東京・神田に設立されました。基幹業務SaaSの開発に特化し、現在47名のチームで38社のエンタープライズ企業様を支援しています。
              <br/><br/>
              私たちが信じているのは、優れたソフトウェアは仕様書から生まれるのではなく、お客様の事業への深い理解と、作り手の手触りある判断から生まれる、ということです。だから私たちは少数精鋭で、一人ひとりが設計から運用まで責任を持ちます。
            </p>
            <div className="about-facts">
              <div className="fact"><span className="fact-label">商号</span><span className="fact-value">株式会社チムワークス</span></div>
              <div className="fact"><span className="fact-label">設立</span><span className="fact-value">2017年4月</span></div>
              <div className="fact"><span className="fact-label">代表</span><span className="fact-value">柏木 悠介</span></div>
              <div className="fact"><span className="fact-label">資本金</span><span className="fact-value">9,800万円</span></div>
              <div className="fact"><span className="fact-label">本社</span><span className="fact-value">東京都千代田区神田司町</span></div>
              <div className="fact"><span className="fact-label">拠点</span><span className="fact-value">福岡 / リモート</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { About });
