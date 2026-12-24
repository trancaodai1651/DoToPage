import type { TemplatePhotoId } from '../../types';
import { localize as t } from '../../data/localized';

const positions = ['left top', 'right top', 'left bottom', 'right bottom'] as const;

function photo(group: 'places' | 'services' | 'catalog' | 'special', quadrant: number, alt: ReturnType<typeof t>) {
  return { group, position: positions[quadrant], alt };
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
} satisfies Record<TemplatePhotoId, ReturnType<typeof photo>>;
