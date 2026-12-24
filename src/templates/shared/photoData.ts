import type { TemplatePhotoId } from '../../types';
import { localize as t } from '../../data/localized';

const positions = ['left top', 'right top', 'left bottom', 'right bottom'] as const;

function photo(group: 'places' | 'services' | 'catalog' | 'special', quadrant: number, alt: ReturnType<typeof t>) {
  return { group, position: positions[quadrant], alt, size: '200% 200%' };
}

function focusPhoto(group: 'creatorProducts' | 'creatorPortfolio', cell: number, alt: ReturnType<typeof t>) {
  return { group, position: `${(cell % 3) * 50}% ${Math.floor(cell / 3) * 50}%`, alt, size: '300% 300%' };
}

export const TEMPLATE_PHOTOS = {
  resort: photo('places', 0, t('Khu nghỉ dưỡng bên biển', 'Coastal resort', '海辺のリゾート', '해안 리조트')),
  interior: photo('places', 1, t('Nội thất nhà phố', 'Townhouse interior', 'タウンハウスの内装', '타운하우스 인테리어')),
  wedding: photo('places', 2, t('Bàn tiệc cưới', 'Wedding tablescape', '披露宴のテーブル', '웨딩 테이블')),
  cafe: photo('places', 3, t('Cà phê phin và món brunch', 'Phin coffee and brunch', 'フィンコーヒーとブランチ', '핀 커피와 브런치')),
  dental: photo('services', 0, t('Không gian phòng khám', 'Clinic interior', '診察室', '진료실')),
  garage: photo('services', 1, t('Kỹ thuật viên kiểm tra ô tô', 'Technician inspecting a car', '車を点検する技術者', '차량을 점검하는 기술자')),
  factory: photo('services', 2, t('Xưởng gia công CNC', 'CNC machining workshop', 'CNC加工工場', 'CNC 가공 공장')),
  community: photo('services', 3, t('Tình nguyện viên sắp xếp sách', 'Volunteers organizing books', '本を整理するボランティア', '책을 정리하는 자원봉사자')),
  warehouse: photo('catalog', 0, t('Kho xử lý đơn hàng', 'Fulfillment warehouse', '物流倉庫', '물류 창고')),
  retail: photo('catalog', 1, t('Sản phẩm chăm sóc cá nhân', 'Personal care products', 'パーソナルケア製品', '퍼스널 케어 제품')),
  training: photo('catalog', 2, t('Lớp học thực hành', 'Hands-on classroom', '実践形式の教室', '실습 수업')),
  roadshow: photo('catalog', 3, t('Màn LED và xe buýt roadshow', 'LED billboard and roadshow bus', '大型LEDとロードショーバス', 'LED 광고판과 로드쇼 버스')),
  vehicle: photo('special', 0, t('Xe điện trên đường ven biển', 'Electric vehicle on a coastal road', '海岸道路の電気自動車', '해안 도로의 전기차')),
  fitness: photo('special', 1, t('Buổi tập cùng huấn luyện viên', 'Session with a fitness coach', 'トレーナーとのトレーニング', '트레이너와 함께하는 운동')),
  studio: photo('special', 2, t('Phòng thu podcast', 'Podcast recording studio', 'ポッドキャスト収録スタジオ', '팟캐스트 녹음 스튜디오')),
  fashion: photo('special', 3, t('Bộ sưu tập thời trang trung tính', 'Neutral fashion collection', 'ニュートラルなファッション', '중성 색조 패션 컬렉션')),
  'desk-fan': focusPhoto('creatorProducts', 0, t("Quạt bàn nhỏ", "Small desk fan", "小型デスクファン", "미니 탁상 선풍기")),
  'tumbler': focusPhoto('creatorProducts', 1, t("Ly giữ nhiệt", "Insulated tumbler", "保温タンブラー", "보온 텀블러")),
  'cable-kit': focusPhoto('creatorProducts', 2, t("Túi đựng cáp", "Cable pouch", "ケーブルポーチ", "케이블 파우치")),
  'spice-jars': focusPhoto('creatorProducts', 3, t("Hũ gia vị", "Spice jars", "スパイス容器", "향신료 용기")),
  'containers': focusPhoto('creatorProducts', 4, t("Hộp đựng xếp chồng", "Stackable containers", "積み重ね収納", "적층 보관함")),
  'travel-pouches': focusPhoto('creatorProducts', 5, t("Túi sắp xếp hành lý", "Travel packing pouches", "旅行用収納ポーチ", "여행용 정리 파우치")),
  'serum': focusPhoto('creatorProducts', 6, t("Chai serum minh họa", "Illustrative serum bottle", "美容液ボトルのイメージ", "세럼 병 예시")),
  'planner': focusPhoto('creatorProducts', 7, t("Sổ kế hoạch", "Desk planner", "デスクプランナー", "데스크 플래너")),
  'tripod': focusPhoto('creatorProducts', 8, t("Chân đỡ điện thoại", "Phone tripod", "スマートフォン三脚", "휴대폰 삼각대")),
  'creator-portrait': focusPhoto('creatorPortfolio', 0, t("Chân dung nhà sáng tạo minh họa", "Illustrative creator portrait", "クリエイターのイメージ", "크리에이터 이미지")),
  'developer-portrait': focusPhoto('creatorPortfolio', 1, t("Chân dung lập trình viên minh họa", "Illustrative developer portrait", "開発者のイメージ", "개발자 이미지")),
  'photographer-portrait': focusPhoto('creatorPortfolio', 2, t("Chân dung nhiếp ảnh gia minh họa", "Illustrative photographer portrait", "写真家のイメージ", "사진가 이미지")),
  'brand-project': focusPhoto('creatorPortfolio', 3, t("Dự án bao bì minh họa", "Illustrative brand packaging project", "パッケージ制作例", "패키지 프로젝트 예시")),
  'coast-project': focusPhoto('creatorPortfolio', 4, t("Ảnh phong cảnh ven biển", "Coastal landscape photograph", "海岸の風景写真", "해안 풍경 사진")),
  'interior-project': focusPhoto('creatorPortfolio', 5, t("Dự án nội thất minh họa", "Illustrative interiors project", "インテリア制作例", "인테리어 프로젝트 예시")),
  'video-project': focusPhoto('creatorPortfolio', 6, t("Bàn dựng video", "Video editing desk", "映像編集デスク", "영상 편집 작업대")),
  'city-led': focusPhoto('creatorPortfolio', 7, t("Màn hình LED ngoài trời", "Outdoor LED display", "屋外LEDディスプレイ", "옥외 LED 디스플레이")),
  'fan-event': focusPhoto('creatorPortfolio', 8, t("Khán giả ở buổi biểu diễn minh họa", "Illustrative live event audience", "ライブ観客のイメージ", "공연 관객 이미지")),
} satisfies Record<TemplatePhotoId, { group: string; position: string; alt: ReturnType<typeof t>; size: string }>;

export type PhotoSources = Partial<Record<(typeof TEMPLATE_PHOTOS)[TemplatePhotoId]['group'], string>>;
