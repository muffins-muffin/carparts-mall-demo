const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const CATEGORY_NAMES = ['타이어/휠', '엔진오일/소모품', '카오디오/전자장비', '차량용품/액세서리'];

// Verified free (Unsplash License) photos, one per category.
const CATEGORY_IMAGES = {
  '타이어/휠': 'https://images.unsplash.com/photo-1685270387102-5c0fccf96ad9?w=640&q=60&auto=format&fit=crop',
  '엔진오일/소모품': 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=640&q=60&auto=format&fit=crop',
  '카오디오/전자장비': 'https://images.unsplash.com/photo-1632330159771-4818bf2e1650?w=640&q=60&auto=format&fit=crop',
  '차량용품/액세서리': 'https://images.unsplash.com/photo-1700317638933-a2542739ae70?w=640&q=60&auto=format&fit=crop',
};

const PRODUCTS = [
  { name: '미쉐린 프라이머시4 215/55R17', description: '젖은 노면 제동력이 뛰어난 프리미엄 타이어', price: 158000, stock: 40, category: '타이어/휠' },
  { name: '콘티넨탈 스포츠컨택 225/45R18', description: '스포츠 주행에 최적화된 고성능 타이어', price: 189000, stock: 30, category: '타이어/휠' },
  { name: '알루미늄 합금휠 18인치 세트', description: '경량 알루미늄 합금휠 4개 세트', price: 620000, stock: 12, category: '타이어/휠' },
  { name: '타이어 공기압 센서(TPMS) 4개 세트', description: '실시간 공기압 모니터링 무선 센서', price: 89000, stock: 25, category: '타이어/휠' },
  { name: '합성엔진오일 5W-30 4L', description: '고온 안정성이 우수한 100% 합성 엔진오일', price: 45000, stock: 70, category: '엔진오일/소모품' },
  { name: '순정형 에어필터 세트', description: '흡기 효율을 높이는 순정형 에어필터', price: 18000, stock: 60, category: '엔진오일/소모품' },
  { name: '와이퍼 블레이드 좌우 세트', description: '무소음 실리콘 와이퍼 블레이드', price: 22000, stock: 65, category: '엔진오일/소모품' },
  { name: '브레이크 패드 세트(전륜)', description: '분진이 적은 세라믹 브레이크 패드', price: 68000, stock: 35, category: '엔진오일/소모품' },
  { name: '9인치 안드로이드 네비게이션', description: '카플레이/안드로이드오토 지원 대형 네비게이션', price: 289000, stock: 20, category: '카오디오/전자장비' },
  { name: '후방카메라 풀HD', description: '야간 화질이 우수한 방수 후방카메라', price: 49000, stock: 45, category: '카오디오/전자장비' },
  { name: '2채널 4K 블랙박스', description: '전후방 4K 초고화질 상시 녹화 블랙박스', price: 219000, stock: 28, category: '카오디오/전자장비' },
  { name: '무선 카플레이 동글', description: '유선 카플레이를 무선으로 바꿔주는 동글', price: 79000, stock: 50, category: '카오디오/전자장비' },
  { name: '가죽 시트커버 풀세트', description: '고급 인조가죽 5인승 풀세트 시트커버', price: 189000, stock: 18, category: '차량용품/액세서리' },
  { name: '트렁크 정리함', description: '접이식 대용량 트렁크 수납함', price: 32000, stock: 55, category: '차량용품/액세서리' },
  { name: '차량용 무선충전 거치대', description: '송풍구 거치형 15W 고속 무선충전 거치대', price: 35000, stock: 60, category: '차량용품/액세서리' },
  { name: '올웨더 실내 매트 세트', description: '방수 소재의 사계절용 차량 매트 세트', price: 69000, stock: 40, category: '차량용품/액세서리' },
];

async function main() {
  const categories = {};
  for (const name of CATEGORY_NAMES) {
    categories[name] = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  for (const p of PRODUCTS) {
    const imageUrl = CATEGORY_IMAGES[p.category];
    const existing = await prisma.product.findFirst({ where: { name: p.name } });
    if (existing) {
      await prisma.product.update({ where: { id: existing.id }, data: { imageUrl } });
      continue;
    }
    await prisma.product.create({
      data: {
        name: p.name,
        description: p.description,
        price: p.price,
        stock: p.stock,
        categoryId: categories[p.category].id,
        imageUrl,
      },
    });
  }

  const adminEmail = 'admin@example.com';
  const adminExisting = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!adminExisting) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        name: '관리자',
        role: 'admin',
        passwordHash: await bcrypt.hash('admin1234', 10),
        cart: { create: {} },
      },
    });
  }

  const customerEmail = 'customer@example.com';
  const customerExisting = await prisma.user.findUnique({ where: { email: customerEmail } });
  if (!customerExisting) {
    await prisma.user.create({
      data: {
        email: customerEmail,
        name: '데모고객',
        role: 'customer',
        passwordHash: await bcrypt.hash('customer1234', 10),
        cart: { create: {} },
      },
    });
  }

  console.log('Seed complete.');
  console.log('Admin login: admin@example.com / admin1234');
  console.log('Customer login: customer@example.com / customer1234');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
