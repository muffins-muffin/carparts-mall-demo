# 카파츠몰 - 자동차 용품 쇼핑몰

React(Vite) + Node.js/Express + SQLite(Prisma) 풀스택 자동차 용품(타이어/오일/카오디오/액세서리) 쇼핑몰 애플리케이션.

## 기술 스택
- Frontend: React, React Router, Context API (Vite)
- Backend: Node.js, Express, Prisma ORM
- DB: SQLite (`server/data/dev.db`) — `server/prisma/schema.prisma`의 `provider`만 바꾸면 PostgreSQL로 이관 가능
- 결제: Mock 결제 프로바이더 (`server/src/services/payments/`) — 실제 PG 연동 시 `PaymentProvider` 인터페이스를 구현하여 교체

## 시작하기

```bash
# 1. 의존성 설치 (루트에서 한 번에 client+server 설치)
npm install

# 2. 환경변수 설정
cp .env.example server/.env
# server/.env 의 JWT_SECRET을 임의의 긴 문자열로 변경하세요
# RESEND_API_KEY / SENTRY_DSN은 선택사항 — 비워두면 이메일 발송/에러 모니터링이 조용히 비활성화됩니다
# 프론트엔드 에러 모니터링을 켜려면 client/.env에 VITE_SENTRY_DSN 추가

# 3. DB 마이그레이션 (최초 1회, 이후 스키마 변경 시에도 실행)
npm run migrate

# 4. 데모 데이터 시딩 (카테고리/상품/관리자·고객 계정)
npm run seed

# 5. 개발 서버 실행 (client :5173, server :4000 동시 실행)
npm run dev
```

브라우저에서 http://localhost:5173 접속.

## 데모 계정
- 관리자: `admin@example.com` / `admin1234`
- 고객: `customer@example.com` / `customer1234`

## 폴더 구조
```
client/   React 프론트엔드 (Vite)
server/   Express 백엔드 + Prisma
```

## 주요 기능
- 회원가입 / 로그인 (JWT)
- 상품 목록(검색/카테고리 필터) / 상세
- 장바구니
- 주문/결제 (Mock 결제, 재고 차감은 트랜잭션 처리)
- 주문 내역 조회
- 관리자: 상품 등록/수정/삭제, 주문 상태 관리

## DB 확인
```bash
cd server
npx prisma studio
```
