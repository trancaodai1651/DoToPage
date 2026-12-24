import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'poster',
  photos: ["launch-kiosk","media-proof"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Ra mắt theo giờ công bố", "Plan around release time", "解禁時刻に合わせた展開", "공개 시각에 맞춘 캠페인"),
    description: t("Ghép nội dung chờ, thời điểm chuyển tệp và báo cáo để đội phát hành có lịch triển khai thống nhất.", "Give the release team one plan for hold frames, switching and reporting.", "告知素材、切替、報告の計画を一本化します。", "대기 소재, 전환 시간, 보고 계획을 한곳에 담습니다."),
  },
  chapters: [
    {
      layout: 'grid',
      title: t("Chọn điểm theo vai trò", "Place each screen by role", "役割で画面を選ぶ", "역할에 맞춰 화면 선택"),
      description: t("Bố trí thông báo, hướng dẫn và khu chụp theo từng điểm.", "Assign awareness, directions and photos to distinct sites.", "告知、案内、撮影の場所を分けます。", "공지, 안내, 촬영 위치를 나눕니다."),
      entries: [
        {
          title: t("Ngoài trời trước giờ mở cửa", "Outdoor before doors open", "開場前の屋外", "개장 전 옥외"),
          description: t("Đặt tên dự án và mốc công bố ở khung dễ nhìn từ xa.", "Use a large title and clear release time.", "作品名と公開時刻を遠くから読めるようにします。", "제목과 공개 시각을 멀리서 읽기 쉽게 표시합니다."),
          photo: 'intersection-led',
        },
        {
          title: t("Trong sảnh sự kiện", "Inside the event lobby", "イベントロビーの内部", "행사 로비 내부"),
          description: t("Chỉ rõ cửa vào hoặc giờ mở cửa trên màn đứng.", "Use portrait displays for entrance and door information.", "縦画面で入口と開場時刻を表示します。", "세로 화면에 입구와 개장 시각을 알립니다."),
          photo: 'launch-kiosk',
        },
      ],
    },
    {
      layout: 'ledger',
      title: t("Hồ sơ bàn giao cho đội phát hành", "Handoff for the release team", "配給担当への納品", "배급팀 전달 자료"),
      description: t("Gom bản ghi đủ để đối chiếu mốc công bố.", "Collect records that reconcile against the release time.", "解禁時刻を照合できる記録を集めます。", "공개 시각을 대조할 수 있는 자료를 모읍니다."),
      entries: [
        {
          title: t("Clip chuyển tệp", "Switch evidence", "切替映像", "전환 영상"),
          description: t("Quay ít nhất một vòng tệp mới kèm đồng hồ và mã màn.", "Capture a full new loop with timestamp and screen code.", "新映像一巡と時刻、画面コードを記録します。", "새 영상 한 바퀴와 시각, 화면 코드를 기록합니다."),
        },
        {
          title: t("Bản tổng hợp đầu ngày tiếp theo", "Next-day recap", "翌日のまとめ", "다음 날 요약"),
          description: t("Ghi điểm đã chạy, điểm chờ và ô xác nhận của mỗi đầu mối.", "List aired and pending sites with each owner’s sign-off.", "放映済み、保留中の地点と各担当の確認を記録します。", "송출 완료·대기 지점과 담당자 확인을 기록합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Có phương án giữ embargo không?", "How is an embargo handled?", "情報解禁前の扱いは？", "공개 제한은 어떻게 처리하나요?"),
      description: t("Chỉ phát bản teaser đã duyệt cho đến khi đầu mối xác nhận mốc công bố.", "Keep the approved teaser up until the release owner confirms the switch.", "解禁担当の確認までは承認済み予告を使います。", "공개 담당자가 전환을 확인할 때까지 승인된 예고편을 사용합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Mốc công bố và người xác nhận đổi.", "Release time and switch approver.", "公開時刻と切替承認者。", "공개 시각과 전환 승인자."),
      t("Danh sách tệp ngang, dọc và tệp thay thế.", "Landscape, portrait and fallback files.", "横、縦、予備素材。", "가로, 세로, 대체 소재."),
      t("Đầu ra nghiệm thu cho nhà phát hành.", "Evidence package for the distributor.", "配給向け確認資料。", "배급사 검수 자료."),
    ],
  },
};
