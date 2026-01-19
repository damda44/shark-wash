
import { SiteContent } from './types';

export const INITIAL_CONTENT: SiteContent = {
  seoTitle: "샤크워시 | 프리미엄 카 케어 시스템",
  seoDescription: "전문적인 세차 및 광택 제작 업체, 샤크워시입니다.",
  heroTitle: "예술로 승화된 프리미엄 카 케어",
  heroSubtitle: "샤크워시는 단순한 세차를 넘어, 당신의 차량에 새로운 생명력을 불어넣는 완벽한 광택과 관리를 제공합니다.",
  heroImage: "https://picsum.photos/id/111/1920/1080",
  companyName: "샤크워시",
  contactEmail: "contact@sharkwash.com",
  address: "서울시 강남구 명품로 123 샤크빌딩 1F",
  services: [
    { id: '1', icon: 'fa-droplet', title: '나노 코팅', description: '최첨단 나노 기술을 활용한 장기 지속 유리막 코팅 서비스입니다.' },
    { id: '2', icon: 'fa-car', title: '정밀 광택', description: '숙련된 장인의 손길로 미세 스크래치까지 완벽하게 제거합니다.' },
    { id: '3', icon: 'fa-hand-sparkles', title: '실내 클리닝', description: '친환경 약재를 사용하여 신차 컨디션의 쾌적한 실내를 만듭니다.' }
  ],
  portfolios: [
    { id: '1', title: '포르쉐 타이칸 광택', description: '다크 블루 메탈릭 복원 프로젝트', imageUrl: 'https://picsum.photos/id/1071/800/600' },
    { id: '2', title: '벤츠 S클래스 유리막', description: '나노 하이글로시 코팅 시공', imageUrl: 'https://picsum.photos/id/133/800/600' },
    { id: '3', title: '아우디 e-tron 실내클리닝', description: '최고급 가죽 케어 시스템', imageUrl: 'https://picsum.photos/id/183/800/600' }
  ],
  reviews: [
    { id: '1', author: '김철수 고객님', content: '여러 곳을 다녀봤지만 샤크워시만큼 꼼꼼한 곳은 처음입니다. 차가 거울이 되었네요.', rating: 5 },
    { id: '2', author: '이영희 고객님', content: '실내 세차 후 냄새가 정말 쾌적해졌어요. 아이와 타기에도 안심입니다.', rating: 5 }
  ]
};
