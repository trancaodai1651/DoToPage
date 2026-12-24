import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'editorial',
  photos: ["car-photo-crew","roadshow-convertible"],
  navLabel: t("Ý tưởng", "Concept", "コンセプト", "콘셉트"),
  overview: {
    title: t("Một đội nhỏ, ba cảnh quay chủ đạo", "A small crew, three key scenes", "少人数で撮る三つの場面", "작은 팀으로 찍는 세 가지 장면"),
    description: t("Tập trung vào điểm xe xuất hiện, góc nhìn người xem và các tư liệu cần cắt dựng sau buổi quay.", "Plan around arrival, viewer sightline and the footage needed for editing.", "登場位置、見る方向、編集用素材を中心に計画します。", "등장 위치, 관객 시선, 편집에 필요한 자료를 중심으로 준비합니다."),
  },
  chapters: [
    {
      layout: 'grid',
      title: t("Chuẩn bị trước buổi quay", "Before the shoot", "撮影の準備", "촬영 준비"),
      description: t("Những quyết định ảnh hưởng đến bộ tư liệu và thời lượng tại điểm quay.", "The decisions that affect footage and time on location.", "素材と現地の所要時間に関わる確認事項です。", "자료와 현장 촬영 시간에 영향을 주는 결정입니다."),
      entries: [
        {
          title: t("Chốt tông màu và phiên bản xe", "Approve palette and vehicle", "配色と車両を決める", "색상 및 차량 확인"),
          description: t("Xem màu xe dưới ánh sáng thật và giữ một bản hình dung cho đội thiết kế.", "Check the car color in real light and share a reference with the design team.", "自然光で車色を確認し、制作班に見本を共有します。", "실제 조명에서 차 색상을 확인하고 디자인팀에 참고 이미지를 공유합니다."),
        },
        {
          title: t("Đặt lịch theo giờ ánh sáng", "Schedule around available light", "光に合わせて撮影枠を確保", "빛이 좋은 시간에 촬영"),
          description: t("Đặt lịch chụp rộng trước cận cảnh, có một vị trí được phép dùng nếu trời mưa.", "Schedule wide shots before details and confirm a permitted rain location.", "引きから寄りの順で組み、許可済みの雨天場所を確認します。", "전경을 먼저 촬영하고 우천 시 허용된 장소를 확인합니다."),
        },
      ],
    },
    {
      layout: 'ledger',
      title: t("Tư liệu bàn giao và quyền sử dụng", "Deliverables and usage rights", "納品素材と利用権", "전달물과 사용 권한"),
      description: t("Ghi rõ từng tỷ lệ, phiên bản và kênh có quyền đăng.", "Record the ratio, version and approved channels for each asset.", "素材ごとに比率、版、使用できる媒体を記録します。", "자료마다 비율, 버전, 승인된 채널을 기록합니다."),
      entries: [
        {
          title: t("Ảnh chủ đạo", "Hero stills", "主役写真", "대표 사진"),
          description: t("Bàn giao ảnh ngang dùng web, kèm ảnh dọc đã chọn cho bảng nội dung.", "Deliver horizontal web stills and selected portrait frames for social.", "Web向け横写真と選定した縦写真を納品します。", "웹용 가로 사진과 소셜용 세로 사진을 전달합니다."),
        },
        {
          title: t("Clip dọc và clip ngang", "Vertical and horizontal cuts", "縦型・横型動画", "세로 및 가로 영상"),
          description: t("Ghi độ dài, người duyệt và thời hạn sử dụng hình ảnh cho mỗi bản.", "List duration, approver and usage period for each cut.", "各動画の長さ、承認者、使用期間を記録します。", "영상별 길이, 승인자, 사용 기간을 기록합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Mưa thì dùng được xe mui trần không?", "How is rain handled?", "雨天はどうしますか？", "우천 시 어떻게 하나요?"),
      description: t("Thống nhất cảnh thay thế tại điểm có mái che và chốt lại với người phụ trách xe.", "Confirm a sheltered alternative with the vehicle operator.", "車両担当と屋根のある代替撮影を確認します。", "차량 담당자와 지붕이 있는 대체 촬영을 확인합니다."),
    },
    {
      title: t("Có thể phối hợp LED tại điểm đến?", "Can an LED be used at the destination?", "到着地点でLEDと連携できますか？", "도착지에서 LED를 함께 사용할 수 있나요?"),
      description: t("Chốt khung phát và góc quay với cả địa điểm lẫn đội xe, chuẩn bị một khung hình dùng cho màn.", "Coordinate playback and shot angle with the venue and vehicle crew, and prep a screen asset.", "会場と車両担当で放映枠・撮影角度を決め、画面素材を用意します。", "장소와 차량 팀이 송출 시간과 촬영 각도를 조율하고 화면 소재를 준비합니다."),
    },
  ],
  brief: {
    title: t("Chốt yêu cầu quay roadshow", "Share a roadshow shoot brief", "撮影ロードショーの相談", "로드쇼 촬영 문의"),
    description: t("Đưa thông tin về sản phẩm, địa điểm và bộ ảnh cần nhận.", "Provide product, location and expected assets.", "商品、場所、必要な素材を共有してください。", "제품, 장소, 필요한 자료를 알려 주세요."),
    checklist: [
      t("Tên chiến dịch và bối cảnh hình ảnh.", "Campaign and visual direction.", "施策名とビジュアルの方向性。", "캠페인명과 시각 방향."),
      t("Ngày, điểm đỗ và phương án mưa.", "Date, parking and rain plan.", "日程、停車候補、雨天案。", "날짜, 정차 지점, 우천 계획."),
      t("Tỷ lệ và thời lượng tư liệu cần nhận.", "Required asset ratios and duration.", "必要な素材比率と長さ。", "필요한 결과물 비율과 길이."),
    ],
  },
};
