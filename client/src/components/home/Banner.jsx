import { useEffect, useState, useCallback } from 'react';

const SLIDES = [
  {
    key: 'tire-sale',
    eyebrow: 'TIRE SALE',
    title: '여름 타이어 최대 30% 할인',
    subtitle: '지금 놓치면 후회할 시즌 특가',
    className: 'banner-slide-1',
  },
  {
    key: 'new',
    eyebrow: 'NEW ARRIVAL',
    title: '이번 주 새로 들어온 차량용품',
    subtitle: '가장 먼저 만나보세요',
    className: 'banner-slide-2',
  },
  {
    key: 'free-shipping',
    eyebrow: 'FREE INSTALL',
    title: '타이어/오일 구매 시 무료 장착',
    subtitle: '전국 제휴 정비소에서 이용 가능',
    className: 'banner-slide-3',
  },
];

const AUTOPLAY_MS = 4500;

export default function Banner() {
  const [index, setIndex] = useState(0);

  const goTo = useCallback((i) => {
    setIndex((i + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="banner">
      <div className="banner-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {SLIDES.map((slide) => (
          <div key={slide.key} className={`banner-slide ${slide.className}`}>
            <div className="banner-content">
              <span className="banner-eyebrow">{slide.eyebrow}</span>
              <h2 className="banner-title">{slide.title}</h2>
              <p className="banner-subtitle">{slide.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="banner-arrow banner-arrow-prev" onClick={() => goTo(index - 1)} aria-label="이전 배너">
        &#8249;
      </button>
      <button className="banner-arrow banner-arrow-next" onClick={() => goTo(index + 1)} aria-label="다음 배너">
        &#8250;
      </button>

      <div className="banner-dots">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.key}
            className={`banner-dot ${i === index ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`${i + 1}번 배너로 이동`}
          />
        ))}
      </div>

      <div className="banner-counter">
        <strong>{String(index + 1).padStart(2, '0')}</strong> / {String(SLIDES.length).padStart(2, '0')}
      </div>
    </div>
  );
}
