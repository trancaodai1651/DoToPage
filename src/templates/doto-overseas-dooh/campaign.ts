import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'editorial',
  photos: ["bangkok-tuktuk","fan-comeback-led"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Hai cách đưa thông điệp ra nước ngoài", "Two ways to take a project abroad", "海外展開の二つの方法", "프로젝트 해외 전개의 두 방식"),
    description: t("Đối chiếu vị trí cố định ở ga với xe di chuyển theo tuyến. Chốt nội dung bản địa và tư liệu cần nhận trước khi duyệt ngân sách.", "Compare a fixed station placement with a moving route. Agree on local creative and reporting before approving the budget.", "駅の固定枠と移動型を比べ、現地向け素材と報告を予算承認前に決めます。", "역의 고정 화면과 이동 노선을 비교하고 예산 승인 전에 현지 소재와 보고를 정합니다."),
  },
  chapters: [
    {
      layout: 'ledger',
      title: t("Bảng kiểm triển khai quốc tế", "Cross-market checklist", "海外展開チェック", "해외 진행 점검표"),
      description: t("Tách phần duyệt nội dung khỏi lịch phát và ghi hình.", "Track asset approvals separately from scheduling and filming.", "素材承認と放映・撮影日程を分けて管理します。", "소재 승인과 송출·촬영 일정을 나누어 관리합니다."),
      entries: [
        {
          title: t("Múi giờ và ngôn ngữ", "Time zone and language", "時差と言語", "시간대와 언어"),
          description: t("Hiển thị giờ sở tại, có người soát phụ đề và cách viết tên riêng.", "Use local times and assign an editor for captions and names.", "現地時刻を使い、字幕と固有名詞の確認担当を置きます。", "현지 시간으로 표기하고 자막과 고유명사를 검토할 담당자를 둡니다."),
        },
        {
          title: t("Phương án dự phòng", "Fallback option", "代替案", "대체 계획"),
          description: t("Hỏi trước về suất thay thế ở ga hoặc thay điểm trên tuyến nếu lịch đổi.", "Ask about a substitute station slot or route stop if timing changes.", "代替放映枠や代替停車地点を確認します。", "일정 변경 시 대체 역 편성이나 정차 지점을 확인합니다."),
        },
      ],
    },
    {
      layout: 'grid',
      title: t("Tư liệu so sánh hai thị trường", "Comparable delivery across markets", "市場ごとに比較できる資料", "시장별 비교 가능한 자료"),
      description: t("Dùng chung nguyên tắc ghi giờ và mã địa điểm.", "Use a common timestamp and site naming convention.", "時刻と地点コードの記載方法を揃えます。", "시간과 지점 코드 표기법을 통일합니다."),
      entries: [
        {
          title: t("Ảnh nhận diện ga", "Station identifier photo", "駅を識別できる写真", "역 식별 사진"),
          description: t("Ghi tên ga, khu vực và giờ clip lên màn.", "Record station, concourse and playback time.", "駅名、エリア、放映時刻を記録します。", "역명, 구역, 송출 시각을 기록합니다."),
          photo: 'seoul-subway',
        },
        {
          title: t("Ảnh nhận diện xe trên tuyến", "Vehicle proof on the route", "ルート上の車両写真", "노선의 차량 사진"),
          description: t("Chụp xe tại điểm đã thống nhất và ghi mã tuyến.", "Photograph the vehicle at an agreed stop and include a route code.", "合意地点で車両を撮影し、ルート番号を添えます。", "합의된 지점에서 차량을 촬영하고 노선 코드를 적습니다."),
          photo: 'bangkok-tuktuk',
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Có thể chạy đồng thời hai thị trường?", "Can both markets go live together?", "二市場で同時に開始できますか？", "두 시장을 동시에 시작할 수 있나요?"),
      description: t("Xác nhận giờ địa phương và có kịch bản cho trường hợp một điểm cần đổi lịch.", "Confirm local times and plan for one venue needing to reschedule.", "現地時刻を確認し、一方の変更時に備えます。", "현지 시간을 확인하고 한 지점 일정이 바뀔 경우에 대비합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Thị trường, thành phố và thời gian tại địa phương.", "Market, city and local times.", "市場、都市、現地時刻。", "시장, 도시, 현지 시각."),
      t("Ngôn ngữ, bản dịch và người duyệt.", "Languages, translations and approver.", "言語、訳文、承認担当。", "언어, 번역, 승인 담당자."),
      t("Video nghiệm thu và quyền sử dụng.", "Evidence clips and usage rights.", "確認映像と利用権。", "검수 영상 및 사용 권한."),
    ],
  },
};
