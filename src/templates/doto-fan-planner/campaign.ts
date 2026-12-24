import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'playbook',
  photos: ["fan-kits","fan-birthday-led"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Một kế hoạch để cả nhóm cùng kiểm tra", "A plan the whole team can review", "チームで確認できる計画", "팀 전체가 확인하는 계획"),
    description: t("Trước khi chốt đặt màn, chuẩn bị bảng chi, người duyệt từng đầu việc và phương án nếu số tiền góp thay đổi.", "Before booking, agree on expense categories, reviewers and a funding fallback.", "予約前に費目、承認担当、資金変更時の案を決めます。", "예약 전에 비용 항목, 승인자, 모금 변동 시 대안을 정합니다."),
  },
  chapters: [
    {
      layout: 'ledger',
      title: t("Chốt mức ưu tiên", "Set priorities", "優先順位を決める", "우선순위 결정"),
      description: t("Quyết định hạng mục nào tạo giá trị trực tiếp cho dự án.", "Identify which items directly serve the campaign.", "企画に直接必要な項目を整理します。", "캠페인에 직접 필요한 항목을 정합니다."),
      entries: [
        {
          title: t("Chi phí cần giữ", "Keep in scope", "必須費用", "필수 비용"),
          description: t("Màn chính, tệp đúng thông số và một suất ghi hình toàn vòng.", "Main screen, compliant file and a full-loop recording.", "主画面、仕様に合う素材、一巡の映像撮影。", "메인 화면, 규격 파일, 전체 재생 촬영."),
        },
        {
          title: t("Hạng mục có thể giảm", "Flexible extras", "調整できる項目", "조정 가능한 항목"),
          description: t("Điểm phát phụ, số lượng quà và nhiều phiên bản recap.", "Secondary placements, giveaways and extra recap edits.", "追加地点、配布物、追加のまとめ映像。", "보조 지점, 굿즈, 추가 요약 편집."),
        },
      ],
    },
    {
      layout: 'feature',
      title: t("Bộ tài liệu theo nhóm", "Team handoff documents", "担当別の共有資料", "팀별 공유 문서"),
      description: t("Mỗi tài liệu có người cập nhật và ngày xác nhận.", "Assign an owner and confirm date to every document.", "各資料に担当と確認日を付けます。", "문서마다 담당자와 확인 날짜를 지정합니다."),
      entries: [
        {
          title: t("Brief nội dung", "Creative brief", "制作要件", "제작 브리프"),
          description: t("Lưu câu chủ đề, mẫu bố cục và quyền dùng ảnh cùng thư mục.", "Keep the main message, layout and image permissions together.", "テーマ、レイアウト、写真の権利情報をまとめます。", "메인 문구, 레이아웃, 이미지 권한을 함께 보관합니다."),
          photo: 'fan-kits',
        },
        {
          title: t("Bộ đối soát khi kết thúc", "End-of-project ledger", "終了時の精算", "프로젝트 종료 정산"),
          description: t("Kèm phiếu chi, ảnh nghiệm thu và dòng ghi chú khoản chuyển sang dự án sau.", "Attach receipts, proof photos and a note on any carried-over funds.", "領収書、確認写真、繰越金の記録を添付します。", "영수증, 검수 사진, 이월 금액 기록을 첨부합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Nếu thiếu kinh phí thì làm gì?", "What if funding falls short?", "予算不足の場合は？", "예산이 부족하면?"),
      description: t("Công bố thay đổi phạm vi và ưu tiên màn chính cùng tư liệu cơ bản.", "Publish the scope change and prioritize the main screen and basic documentation.", "範囲変更を共有し、主画面と基本資料を優先します。", "범위 변경을 공개하고 메인 화면과 기본 자료를 우선합니다."),
    },
    {
      title: t("Ai xác nhận tệp lên màn?", "Who approves the playback file?", "放映ファイルの承認担当は？", "송출 파일은 누가 승인하나요?"),
      description: t("Chỉ định một đầu mối nội dung và một người đối chiếu thông số với đơn vị vận hành.", "Assign a creative approver and an operator liaison.", "制作と画面仕様の確認担当をそれぞれ決めます。", "콘텐츠 승인자와 운영 규격 확인 담당자를 정합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Mốc chiếu và ngân sách trần.", "Screening date and budget ceiling.", "放映日と予算上限。", "상영 날짜와 예산 한도."),
      t("Vai trò thủ quỹ và người duyệt.", "Treasurer and approvers.", "会計と承認担当。", "회계 및 승인 담당자."),
      t("Cách công bố thu chi và ảnh nghiệm thu.", "Expense and evidence publication plan.", "収支と確認資料の公開方法。", "정산 및 검수 자료 공개 방식."),
    ],
  },
};
