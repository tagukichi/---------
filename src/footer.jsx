function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="f-name">チムワークス</div>
            <p>事業の芯を、ソフトウェアで編み直す。<br/>エンタープライズ向けSaaS開発スタジオ。</p>
          </div>
          <div className="footer-col">
            <h4>SERVICES</h4>
            <ul>
              <li><a href="#services">受託SaaS開発</a></li>
              <li><a href="#services">プロダクト戦略</a></li>
              <li><a href="#services">デザインシステム</a></li>
              <li><a href="#services">クラウド・SRE</a></li>
              <li><a href="#services">データ・AI</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>COMPANY</h4>
            <ul>
              <li><a href="#about">会社情報</a></li>
              <li><a href="#team">チーム</a></li>
              <li><a href="#cases">実績</a></li>
              <li><a href="#news">ニュース</a></li>
              <li><a href="#careers">採用情報</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>CONNECT</h4>
            <ul>
              <li><a href="#contact">お問い合わせ</a></li>
              <li><a href="#">GitHub</a></li>
              <li><a href="#">Zenn / Tech Blog</a></li>
              <li><a href="#">X / Twitter</a></li>
              <li><a href="#">Wantedly</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 CHIMWORKS Inc. All rights reserved.</span>
          <span>PRIVACY POLICY / INFORMATION SECURITY / 特商法</span>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">CHIMWORKS</div>
    </footer>
  );
}

Object.assign(window, { Footer });
