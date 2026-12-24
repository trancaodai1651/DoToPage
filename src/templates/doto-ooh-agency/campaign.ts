import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'playbook',
  photos: ["intersection-led","mall-lcd"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Hồ sơ tư vấn dành cho thương hiệu", "A media brief for brands", "ブランド向け媒体提案", "브랜드 미디어 제안서"),
    description: t("Chốt mục tiêu, địa bàn, ngân sách và cách nghiệm thu trong cùng một hồ sơ để agency và nhãn hàng dễ đối chiếu.", "Put objective, geography, budget and acceptance criteria together for agency and client review.", "目的、地域、予算、検収条件をまとめて双方で確認します。", "목표, 지역, 예산, 검수 기준을 한 문서에서 검토합니다."),
  },
  chapters: [
    {
      layout: 'feature',
      title: t("Danh mục điểm chạm", "Placement options", "広告接点の選択肢", "광고 접점 옵션"),
      description: t("Chọn điểm theo cách người xem tiếp cận thông điệp.", "Match placements to how audiences encounter the message.", "視聴者がメッセージに出会う場面から選びます。", "관객이 메시지를 만나는 상황에 맞춰 선택합니다."),
      entries: [
        {
          title: t("Điểm nhấn ngoài trời", "Outdoor flagship", "屋外の主力地点", "옥외 대표 지점"),
          description: t("Dành cho hình ảnh chủ đạo và khung giờ tập trung. Chốt góc quay nghiệm thu ngay khi đặt.", "Use for hero creative and focused time windows. Agree on proof angles at booking.", "主役素材と集中枠に使い、予約時に確認撮影の角度を決めます。", "대표 소재와 집중 시간대에 사용하고 예약 때 촬영 각도를 정합니다."),
          photo: 'intersection-led',
        },
        {
          title: t("Màn tại nơi mua", "Retail touchpoint", "購買地点の画面", "구매 지점 화면"),
          description: t("Nhắc đường tới quầy, điều kiện ưu đãi và giờ đổi quà.", "Reinforce store directions, offer terms and redemption hours.", "売場への行き方、特典条件、引換時刻を案内します。", "매장 위치, 혜택 조건, 수령 시간을 안내합니다."),
          photo: 'mall-lcd',
        },
      ],
    },
    {
      layout: 'sequence',
      title: t("Quy trình duyệt và nghiệm thu", "Approval and delivery process", "承認と検収", "승인 및 검수 절차"),
      description: t("Phân rõ người duyệt cho từng mốc.", "Assign a reviewer to each milestone.", "工程ごとに承認者を決めます。", "단계마다 승인자를 정합니다."),
      entries: [
        {
          title: t("Chốt tệp và mốc phát", "Lock creative and schedule", "素材と放映日程を確定", "소재와 송출 일정 확정"),
          description: t("Đối chiếu tỉ lệ màn, thời lượng và hạn đổi file.", "Reconcile ratio, duration and switch deadline.", "画面比率、長さ、切替期限を照合します。", "화면 비율, 길이, 파일 교체 마감일을 대조합니다."),
        },
        {
          title: t("Đối chiếu và bàn giao", "Reconcile and deliver", "照合して納品", "대조 후 전달"),
          description: t("Giao ảnh, clip và báo cáo ghi rõ thay đổi phát sinh.", "Deliver photos, clips and a report identifying changes.", "写真、動画、変更点を記した報告を納品します。", "사진, 영상, 변경 내용을 적은 보고서를 전달합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Có cần chốt ngân sách riêng cho nội dung?", "Separate production budget?", "制作予算を分けますか？", "제작 예산을 분리해야 하나요?"),
      description: t("Tách phần phát, dựng và ghi hình để dễ so phạm vi giữa các phương án.", "Separate media, production and documentation to compare scopes.", "放映、制作、撮影を分けると範囲を比較できます。", "매체, 제작, 촬영을 구분하면 범위를 비교하기 쉽습니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Mục tiêu, đối tượng và thị trường.", "Objective, audience and market.", "目的、対象、市場。", "목표, 고객층, 시장."),
      t("Khung phát, trần ngân sách và thời hạn duyệt.", "Slots, budget ceiling and approval deadline.", "放映枠、予算上限、承認期限。", "편성, 예산 한도, 승인 기한."),
      t("Quy cách báo cáo và các kênh sẽ đăng lại.", "Reporting format and publishing channels.", "報告形式と再掲載媒体。", "보고 형식과 재게시 채널."),
    ],
  },
};
