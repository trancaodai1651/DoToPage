import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'mosaic',
  photos: ["city-led","media-proof"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Phủ theo mục tiêu từng cụm", "Plan each city cluster around a goal", "都市クラスターごとの目的", "도시 그룹별 목표 설정"),
    description: t("Một thành phố làm điểm nhấn, các cụm khác giữ nhịp nhận diện theo khung giờ xem thực tế.", "Use one flagship city and set the other windows around local audience behavior.", "主力都市を決め、他の地域は動線に合わせて放映時間を決めます。", "대표 도시를 정하고 다른 도시는 지역 관객 동선에 맞춰 송출합니다."),
  },
  chapters: [
    {
      layout: 'sequence',
      title: t("Cách phân bổ trước ngày phát", "Scheduling before launch", "放映前の配分", "송출 전 배정"),
      description: t("Thống nhất đầu mối cấp thành phố rồi mới lên lịch chung.", "Set city owners before finalizing the shared schedule.", "全体日程の前に都市担当を決めます。", "전체 일정을 확정하기 전에 도시별 담당자를 정합니다."),
      entries: [
        {
          title: t("Chọn thành phố điểm nhấn", "Choose the flagship city", "主力都市を選ぶ", "대표 도시 선택"),
          description: t("Đặt phim chính và chọn điểm có góc quay phù hợp để làm tư liệu mở chiến dịch.", "Use the hero creative and choose a site with a suitable camera angle.", "主役素材と開始記録に適した撮影地点を決めます。", "대표 소재와 시작 기록에 적합한 촬영 위치를 정합니다."),
        },
        {
          title: t("Chia khung cho các cụm còn lại", "Assign slots for the other clusters", "他の都市の時間枠を決める", "다른 도시의 시간대 배정"),
          description: t("Ưu tiên giờ đi làm hoặc giờ vào cửa địa điểm sự kiện theo mục tiêu từng cụm.", "Prioritize commute or event arrival windows for each cluster’s goal.", "通勤やイベントの来場に合わせて時間を選びます。", "그룹의 목적에 맞춰 출근 또는 행사 입장 시간대를 우선합니다."),
        },
      ],
    },
    {
      layout: 'ledger',
      title: t("Đối chiếu giữa thành phố", "Cross-city reconciliation", "都市間の照合", "도시 간 대조"),
      description: t("Dùng chung cách ghi mã và quy tắc đặt tên.", "Use the same codes and naming rules.", "共通のコードと命名規則を使います。", "공통 코드와 이름 규칙을 사용합니다."),
      entries: [
        {
          title: t("Một báo cáo tổng và nhật ký từng điểm", "One summary, individual site logs", "概要と地点別ログ", "총괄 요약과 지점별 기록"),
          description: t("Lưu ngày, mã màn, giờ và ảnh của từng điểm trước khi tổng hợp.", "Log the date, screen code, time and evidence photo for each site.", "日付、画面コード、時刻、写真を地点別に記録します。", "지점마다 날짜, 화면 코드, 시각, 증빙 사진을 기록합니다."),
        },
        {
          title: t("Nguồn lực thay thế", "Backup coverage", "代替枠", "대체 편성"),
          description: t("Ghi điểm thay thế cùng tỉ lệ video và khung giờ có thể dùng.", "Log backup sites with ratios and available slots.", "代替地点、画面比率、利用可能な時間枠を記録します。", "대체 지점, 화면 비율, 사용 가능한 편성을 기록합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Nếu một cụm đổi suất phát?", "What if one cluster reschedules?", "一都市で放映枠が変わったら？", "한 도시의 송출 시간이 바뀌면?"),
      description: t("Cập nhật bảng tổng với mốc thực tế và lưu giải trình theo đúng điểm ảnh hưởng.", "Update the schedule and record the reason under the affected location.", "全体表に実施時刻を入れ、該当地点に理由を残します。", "종합표에 실제 시각을 넣고 해당 지점에 사유를 기록합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Thành phố ưu tiên và mục tiêu từng cụm.", "Priority city and goals per cluster.", "優先都市と各地域の目的。", "우선 도시와 그룹별 목표."),
      t("Video chính và vòng lịch dự phòng.", "Main creative and backup slots.", "主素材と予備枠。", "메인 소재와 예비 시간."),
      t("Quy ước báo cáo từng địa điểm.", "Reporting rules for every site.", "地点別の報告ルール。", "지점별 보고 규칙."),
    ],
  },
};
