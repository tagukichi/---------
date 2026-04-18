function Contact() {
  useReveal();
  return (
    <section className="contact" id="contact">
      <div className="contact-sun" />
      <div className="wrap contact-inner">
        <div className="reveal">
          <p className="h-eyebrow"><span className="num">12</span>LET'S TALK — お問い合わせ</p>
          <h1 className="contact-headline">
            事業を、<br/>
            <span className="em it">一緒に</span>作り<br/>
            ませんか。
          </h1>
        </div>
        <div className="contact-grid">
          <div className="contact-copy reveal">
            お問い合わせから平均1営業日以内にご返信します。初回はオンラインで30分、事業課題と候補となる解決策をフラットにお話させてください。NDA締結後の具体的な見積もりも可能です。
            <br/><br/>
            ご相談は「まだ何を作るか決まっていない」段階から歓迎しています。
          </div>
          <div className="contact-cta-wrap reveal">
            <a className="contact-cta" href="#">
              プロジェクトを相談する
              <span className="arr">→</span>
            </a>
            <div className="contact-sec">
              <a className="s-btn" href="#careers">採用に応募する</a>
              <a className="s-btn" href="#">資料請求</a>
            </div>
          </div>
        </div>
        <div className="contact-info-grid reveal">
          <div>
            EMAIL
            <b>hello@chimworks.co.jp</b>
          </div>
          <div>
            TEL
            <b>03 - 6xxx - xxxx</b>
          </div>
          <div>
            ADDRESS
            <b>東京都千代田区神田司町 2-X-X</b>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Contact });
