import type { LocalizedText } from '../../types';

export function circleText(vi: string, en: string, ja: string, ko: string): LocalizedText {
  return { vi, en, ja, ko };
}

const t = circleText;

export { CIRCLE_PROFILE } from '../shared/doohSource';

export const CIRCLE_SERVICES = [
  {
    id: 'led',
    title: t('LED – LCD', 'LED & LCD', 'LED・LCD', 'LED·LCD'),
    items: [
      t('LED outdoor toàn quốc', 'Nationwide outdoor LED', 'ベトナム全国の屋外LED', '베트남 전국 옥외 LED'),
      t('LED indoor toàn quốc', 'Nationwide indoor LED', 'ベトナム全国の屋内LED', '베트남 전국 실내 LED'),
      t('LCD trung tâm thương mại', 'Shopping mall LCD', '商業施設のLCD', '쇼핑몰 LCD'),
    ],
  },
  {
    id: 'bus',
    title: t('Bus roadshow', 'Bus roadshow', 'バスロードショー', '버스 로드쇼'),
    items: [t('Roadshow xe buýt 2 tầng', 'Double-decker bus roadshow', '2階建てバスのロードショー', '2층 버스 로드쇼')],
  },
  {
    id: 'car',
    title: t('Car roadshow', 'Car roadshow', 'カーロードショー', '카 로드쇼'),
    items: [t('Roadshow xe mui trần', 'Convertible roadshow', 'オープンカーのロードショー', '오픈카 로드쇼')],
  },
  {
    id: 'international',
    title: t('Hàn Quốc & Thái Lan', 'South Korea & Thailand', '韓国・タイ', '한국·태국'),
    items: [
      t('LED Hàn Quốc', 'LED in South Korea', '韓国のLED', '한국 LED'),
      t('LED tàu điện ngầm Hàn Quốc', 'South Korean subway LED', '韓国の地下鉄LED', '한국 지하철 LED'),
      t('LED Thái Lan', 'LED in Thailand', 'タイのLED', '태국 LED'),
      t('Roadshow xe TukTuk Thái Lan', 'Tuk-tuk roadshow in Thailand', 'タイのトゥクトゥクロードショー', '태국 툭툭 로드쇼'),
      t('Tư vấn các dịch vụ khác', 'Other media on request', 'その他の媒体もご相談ください', '기타 매체 상담'),
    ],
  },
] as const;

export const CIRCLE_PROJECTS = [
  { slide: 7, title: t('Nghệ sĩ check-in', 'Artist check-ins', 'アーティストの来訪', '아티스트 인증') },
  { slide: 8, title: t('LED outdoor', 'Outdoor LED', '屋外LED', '옥외 LED') },
  { slide: 10, title: t('LED indoor', 'Indoor LED', '屋内LED', '실내 LED') },
  { slide: 12, title: CIRCLE_SERVICES[1].title },
  { slide: 13, title: CIRCLE_SERVICES[2].title },
  { slide: 14, title: CIRCLE_SERVICES[3].items[0] },
  { slide: 15, title: CIRCLE_SERVICES[3].items[2] },
  { slide: 16, title: t('Các dịch vụ khác', 'Other media', 'その他の媒体', '기타 매체') },
];

export const CIRCLE_CAMPAIGNS = [
  {
    title: t('FC, Fandom & nghệ sĩ', 'Fan clubs, fandoms & artists', 'ファンクラブ・アーティスト', '팬클럽·팬덤·아티스트'),
    items: [
      t('Chiến dịch ngắn ngày, tối ưu chi phí', 'Short campaigns with a focused budget', '予算を抑えた短期キャンペーン', '예산에 맞춘 단기 캠페인'),
      t('Sinh nhật nghệ sĩ, comeback hoặc ra mắt MV', 'Artist birthdays, comebacks and music video releases', '誕生日・カムバック・MV公開', '아티스트 생일·컴백·뮤직비디오 공개'),
      t('Sự kiện âm nhạc, concert, fan meeting và fancon', 'Concerts, fan meetings and fancons', 'コンサート・ファンミーティング・ファンコン', '콘서트·팬미팅·팬콘'),
      t('Tăng độ phủ và khuyến khích check-in', 'Reach more people and encourage check-ins', '認知拡大と来場・撮影の促進', '도달 범위 확대 및 인증 참여 유도'),
    ],
  },
  {
    title: t('Doanh nghiệp, nhãn hàng & agency', 'Businesses, brands & agencies', '企業・ブランド・広告代理店', '기업·브랜드·에이전시'),
    items: [
      t('Chiến dịch dài ngày, tăng độ tiếp cận', 'Longer campaigns to build reach', '認知を広げる長期キャンペーン', '도달 범위를 넓히는 장기 캠페인'),
      t('Truyền thông và ra mắt phim', 'Film launches and promotion', '映画の公開・プロモーション', '영화 개봉 및 홍보'),
      t('Công bố sản phẩm mới', 'New product launches', '新製品発表', '신제품 출시'),
      t('Chiến dịch trọng điểm theo mốc thời gian', 'Campaigns tied to key dates', '重要日程に合わせたキャンペーン', '주요 일정에 맞춘 캠페인'),
    ],
  },
];

export const CIRCLE_LABELS = {
  navigation: t('Điều hướng CIRCLE M', 'CIRCLE M navigation', 'CIRCLE M ナビゲーション', 'CIRCLE M 탐색'),
  navServices: t('Dịch vụ', 'Services', 'サービス', '서비스'),
  navProjects: t('Dự án', 'Portfolio', '実績', '포트폴리오'),
  navCampaigns: t('Chiến dịch', 'Campaigns', 'キャンペーン', '캠페인'),
  contact: t('Liên hệ', 'Contact', 'お問い合わせ', '문의'),
  profile: t('Xem hồ sơ trên Canva', 'View the Canva portfolio', 'Canvaで実績を見る', 'Canva 포트폴리오 보기'),
  projects: t('Dự án đã triển khai', 'Campaign portfolio', 'キャンペーン実績', '캠페인 포트폴리오'),
  services: t('Dịch vụ quảng cáo', 'Advertising services', '広告サービス', '광고 서비스'),
  campaigns: t('Chiến dịch theo mục tiêu', 'Campaigns by objective', '目的別キャンペーン', '목표별 캠페인'),
  about: t('Về CIRCLE M', 'About CIRCLE M', 'CIRCLE Mについて', 'CIRCLE M 소개'),
  capabilities: t('Năng lực triển khai', 'Our track record', '実績とパートナー', '캠페인 역량'),
  briefing: t('Thông tin cần gửi để lên phương án', 'What to include in your brief', 'ご相談時に必要な情報', '문의할 때 필요한 정보'),
  illustration: t('Ảnh dịch vụ minh họa. Xem hình dự án thực tế trong hồ sơ Canva.', 'Illustrative service images. See the Canva profile for actual project images.', 'サービス画像はイメージです。実績写真はCanvaの会社案内をご覧ください。', '서비스 이미지는 예시입니다. 실제 프로젝트 사진은 Canva 소개서를 확인하세요.'),
};

export const CIRCLE_BRIEF = [
  {
    title: t('Mốc và địa bàn', 'Dates and locations', '日程と地域', '일정과 지역'),
    description: t('Gửi ngày cần lên hình, khu vực ưu tiên và hình thức muốn triển khai.', 'Share the target date, priority area and preferred media format.', '放映希望日、優先地域、希望する広告形式を共有してください。', '희망 송출일, 우선 지역, 원하는 매체 형식을 알려 주세요.'),
  },
  {
    title: t('Ngân sách và bản dựng', 'Budget and creative', '予算と制作素材', '예산과 콘텐츠'),
    description: t('Cho biết ngân sách dự kiến và tình trạng video để chốt quy cách phù hợp với từng màn.', 'Share the budget and video status so the team can confirm screen specifications.', '予算と映像の準備状況を共有し、画面仕様を確認してください。', '예산과 영상 준비 상태를 공유해 화면 규격을 확인하세요.'),
  },
  {
    title: t('Ảnh và video nghiệm thu', 'Photo and video proof', '実施確認用の写真と動画', '검수용 사진과 영상'),
    description: t('Chọn góc quay, thời điểm bàn giao và kênh được đăng tư liệu sau chương trình.', 'Agree on camera angles, delivery timing and publication channels.', '撮影角度、納品時期、掲載先を決めてください。', '촬영 각도, 전달 시점, 자료를 게시할 채널을 정하세요.'),
  },
];
