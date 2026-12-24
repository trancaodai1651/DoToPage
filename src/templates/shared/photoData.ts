import type { TemplatePhotoId } from '../../types';
import { localize as t } from '../../data/localized';

const positions = ['left top', 'right top', 'left bottom', 'right bottom'] as const;

function photo(group: 'places' | 'services' | 'catalog' | 'special', quadrant: number, alt: ReturnType<typeof t>) {
  return { group, position: positions[quadrant], alt, size: '200% 200%' };
}

function focusPhoto(group: 'creatorProducts' | 'creatorPortfolio' | 'doohExpansion' | 'peopleExpansion' | 'fanRoadshow', cell: number, alt: ReturnType<typeof t>) {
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
  'intersection-led': focusPhoto('doohExpansion', 0, t("LED tại giao lộ", "Intersection LED", "交差点のLED", "교차로 LED")),
  'mall-lcd': focusPhoto('doohExpansion', 1, t("Màn LCD tại trung tâm thương mại", "Mall LCD screens", "商業施設のLCD", "쇼핑몰 LCD")),
  'double-decker': focusPhoto('doohExpansion', 2, t("Xe buýt hai tầng", "Double-decker bus", "二階建てバス", "이층버스")),
  'fan-checkin': focusPhoto('doohExpansion', 3, t("Góc check-in fandom", "Fandom photo spot", "ファン撮影スポット", "팬 인증 공간")),
  'seoul-subway': focusPhoto('doohExpansion', 4, t("Màn LED trong ga Seoul", "Seoul subway LED", "ソウル地下鉄のLED", "서울 지하철 LED")),
  'bangkok-tuktuk': focusPhoto('doohExpansion', 5, t("Tuk-tuk tại Bangkok", "Bangkok tuk-tuk", "バンコクのトゥクトゥク", "방콕 툭툭")),
  'roadshow-convertible': focusPhoto('doohExpansion', 6, t("Xe mui trần roadshow", "Roadshow convertible", "PR用オープンカー", "로드쇼 오픈카")),
  'media-proof': focusPhoto('doohExpansion', 7, t("Kỹ thuật viên đối chiếu màn hình", "Technician checking the screen", "画面を確認する担当者", "화면을 확인하는 기술자")),
  'premiere-led': focusPhoto('doohExpansion', 8, t("Màn LED tại buổi ra mắt", "Premiere LED display", "発表会のLED", "공개 행사 LED")),
  'shop-founder': focusPhoto('peopleExpansion', 0, t("Chủ shop minh họa", "Illustrative shop owner", "ショップオーナーのイメージ", "쇼핑몰 운영자 이미지")),
  'canvas-tote': focusPhoto('peopleExpansion', 1, t("Túi vải và túi nhỏ", "Tote and organizer pouch", "トートバッグとポーチ", "토트백과 파우치")),
  'property-agent': focusPhoto('peopleExpansion', 2, t("Môi giới tại căn hộ mẫu", "Agent in a sample apartment", "住宅内覧の担当者", "샘플 주택의 중개인")),
  'artisan-baker': focusPhoto('peopleExpansion', 3, t("Thợ bánh và bánh đặt riêng", "Baker and custom cake", "パティシエとオーダーケーキ", "제빵사와 주문 케이크")),
  'makeup-artist': focusPhoto('peopleExpansion', 4, t("Chuyên viên trang điểm", "Makeup artist", "メイクアップアーティスト", "메이크업 아티스트")),
  'woodworker': focusPhoto('peopleExpansion', 5, t("Thợ mộc trong xưởng", "Woodworker in the workshop", "工房の木工作家", "공방의 목공 작업자")),
  'desk-setup': focusPhoto('peopleExpansion', 6, t("Phụ kiện góc làm việc", "Desk accessories", "デスクアクセサリー", "책상 액세서리")),
  'adult-teacher': focusPhoto('peopleExpansion', 7, t("Giảng viên lớp người lớn", "Adult-learning instructor", "成人向け講座の講師", "성인 교육 강사")),
  'gift-wrap': focusPhoto('peopleExpansion', 8, t("Hộp quà được gói thủ công", "Hand-wrapped gift", "手包みのギフト", "손으로 포장한 선물")),
  'fan-birthday-led': focusPhoto('fanRoadshow', 0, t("Màn LED sinh nhật", "Birthday LED screen", "誕生日のLED画面", "생일 LED 화면")),
  'fan-kits': focusPhoto('fanRoadshow', 1, t("Fanclub chuẩn bị bộ quà", "Fanclub preparing kits", "グッズを用意するファン", "키트를 준비하는 팬클럽")),
  'fan-comeback-led': focusPhoto('fanRoadshow', 2, t("Fan xem màn comeback", "Fans at a comeback screen", "カムバック映像を見るファン", "컴백 전광판을 보는 팬")),
  'bus-avenue': focusPhoto('fanRoadshow', 3, t("Xe buýt hai tầng trên đại lộ", "Double-decker on an avenue", "大通りの二階建てバス", "대로의 이층버스")),
  'bus-depot': focusPhoto('fanRoadshow', 4, t("Đội vận hành kiểm tra xe buýt", "Crew checking the bus", "バスを点検する担当者", "버스 점검 직원")),
  'car-portrait': focusPhoto('fanRoadshow', 5, t("Xe mui trần ở sân trong", "Convertible in a courtyard", "中庭のオープンカー", "안뜰의 오픈카")),
  'car-photo-crew': focusPhoto('fanRoadshow', 6, t("Đội quay xe mui trần", "Crew filming a convertible", "オープンカーの撮影", "오픈카 촬영팀")),
  'bus-activation': focusPhoto('fanRoadshow', 7, t("Xe buýt tại khu sự kiện", "Roadshow bus at an event plaza", "イベント会場のバス", "행사장 로드쇼 버스")),
  'launch-kiosk': focusPhoto('fanRoadshow', 8, t("Màn LCD tại lối vào", "LCD at the venue entrance", "入口のLCD", "입구의 LCD")),
} satisfies Record<TemplatePhotoId, { group: string; position: string; alt: ReturnType<typeof t>; size: string }>;

export type PhotoSources = Partial<Record<(typeof TEMPLATE_PHOTOS)[TemplatePhotoId]['group'], string>>;
