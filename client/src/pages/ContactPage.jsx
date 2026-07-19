export default function ContactPage() {
  return (
    <div className="page">
      <div className="section-heading">
        <span className="section-eyebrow">Contact</span>
        <h1>고객문의</h1>
        <p className="section-subtitle">궁금하신 점은 아래 연락처로 문의해 주세요</p>
      </div>

      <div className="pd-highlights">
        <div className="pd-highlight">
          <div className="k">전화</div>
          <div className="v"><a href="tel:02-000-0000">02-000-0000</a></div>
        </div>
        <div className="pd-highlight">
          <div className="k">이메일</div>
          <div className="v"><a href="mailto:care@carpartsmall.kr">care@carpartsmall.kr</a></div>
        </div>
        <div className="pd-highlight">
          <div className="k">운영 시간</div>
          <div className="v">평일 10 &ndash; 20시</div>
        </div>
        <div className="pd-highlight">
          <div className="k">주소</div>
          <div className="v">서울 강남구 테헤란로 000</div>
        </div>
      </div>
    </div>
  );
}
