import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'playbook',
  photos: ["bus-depot","launch-kiosk"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Bằng chứng có thể đối chiếu", "Evidence that can be reconciled", "照合できる放映証明", "대조 가능한 증빙"),
    description: t("Gắn thông tin tệp, giờ thực tế và người duyệt vào tư liệu tại từng điểm, từ màn hình đến xe roadshow.", "Attach version, actual time and approver per placement, from screens to vehicles.", "画面から車両まで地点別に版、実施時刻、承認を付けます。", "화면에서 차량까지 지점별 버전, 실제 시각, 승인자를 기록합니다."),
  },
  chapters: [
    {
      layout: 'sequence',
      title: t("Luồng xác nhận ba bước", "Three-step acceptance flow", "三段階の検収", "세 단계 검수 절차"),
      description: t("Làm rõ dữ liệu thu thập ở hiện trường và phần khách cần duyệt.", "Define what crews collect and what clients approve.", "現場で集める資料と承認対象を明確にします。", "현장 수집 자료와 고객 승인 항목을 명확히 합니다."),
      entries: [
        {
          title: t("Ghi tại hiện trường", "Capture at the site", "現地で撮影", "현장에서 기록"),
          description: t("Chụp rộng, quay đủ vòng và ghi ngay mã điểm, giờ thực tế.", "Capture a wide shot and a full loop with site code and actual time.", "全景、一巡動画、地点コード、実施時刻を記録します。", "전경, 전체 재생, 지점 코드, 실제 시간을 기록합니다."),
        },
        {
          title: t("Đối soát và báo sai lệch", "Reconcile and flag deviations", "照合と差異報告", "대조 및 차이 보고"),
          description: t("Chỉ ra khác biệt về giờ, tệp hoặc vị trí và đính kèm phương án xử lý.", "Flag changes in timing, creative or location with resolution notes.", "時刻、素材、場所の差異と対応案を記録します。", "시간, 소재, 위치 차이와 대응안을 기록합니다."),
        },
        {
          title: t("Chốt quyền công bố", "Approve publication rights", "公開権限を確定", "공개 권한 확정"),
          description: t("Ghi kênh được sử dụng và phiên bản cuối cùng đã duyệt.", "Record approved channels and final versions.", "許可媒体と承認済みの最終版を記録します。", "승인 채널과 최종 버전을 기록합니다."),
        },
      ],
    },
    {
      layout: 'feature',
      title: t("Minh họa tư liệu theo loại điểm", "Evidence examples by placement", "設置形式別の記録例", "설치 형식별 자료 예시"),
      description: t("Tên thư mục dùng mã điểm rồi mới đến ngày và loại file.", "Name folders by site code, date and asset type.", "フォルダー名は地点、日付、ファイル種別の順にします。", "폴더명은 지점 코드, 날짜, 파일 형식 순으로 작성합니다."),
      entries: [
        {
          title: t("Kiểm tra xe trước và sau thi công", "Inspect the vehicle before and after installation", "施工前後の車両確認", "설치 전후 차량 확인"),
          description: t("Đối chiếu thiết kế và ảnh từng mặt, ghi chú hạng mục cần chụp lại.", "Match art to each side and list anything that needs a reshoot.", "各面をデザインと照合し、再撮影が必要な箇所を記録します。", "각 면을 시안과 대조하고 재촬영 항목을 기록합니다."),
          photo: 'bus-depot',
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Nếu clip thiếu vài giây cuối?", "What if the clip is incomplete?", "映像が途中で切れたら？", "영상 마지막이 빠지면?"),
      description: t("Đánh dấu bản chưa đủ vòng và bổ sung một lượt ghi hình để đối chiếu.", "Mark it incomplete and capture a new full loop.", "不完全と記録し、改めて一巡を撮影します。", "불완전으로 표시하고 전체 재생을 다시 촬영합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Danh sách mã điểm và thời gian đã đặt.", "Placement codes and booked times.", "地点コードと予約時間。", "지점 코드와 예약 시각."),
      t("Tệp được duyệt và góc quay cần có.", "Approved creative and required shots.", "承認素材と撮影カット。", "승인 소재와 필요한 촬영 각도."),
      t("Đầu mối duyệt và kênh phát hành.", "Approver and publication channels.", "承認担当と公開媒体。", "승인 담당과 공개 채널."),
    ],
  },
};
