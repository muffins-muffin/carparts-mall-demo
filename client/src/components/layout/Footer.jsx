export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">카파츠몰</div>
            <p className="footer-text">한 자리에서 만나는 프리미엄 자동차 용품. 타이어부터 카오디오, 액세서리까지 엄선해 큐레이션합니다.</p>
          </div>
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><a href="/">전체 상품</a></li>
              <li><a href="/">타이어/휠</a></li>
              <li><a href="/">엔진오일/소모품</a></li>
              <li><a href="/">카오디오/전자장비</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Service</h4>
            <ul>
              <li><a href="/orders">주문 내역</a></li>
              <li><a href="/cart">장바구니</a></li>
              <li><span>방문 설치 안내</span></li>
              <li><span>교환 · 환불</span></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><span>서울 강남구 테헤란로 000</span></li>
              <li><span>02-000-0000</span></li>
              <li><span>care@carpartsmall.kr</span></li>
              <li><span>평일 10 &ndash; 20시</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>본 사이트는 데모(샘플)용으로 제작되었으며 실제 결제가 이루어지지 않습니다.</span>
          <span>&copy; {new Date().getFullYear()} CARPARTSMALL. ALL RIGHTS RESERVED.</span>
        </div>
      </div>
    </footer>
  );
}
