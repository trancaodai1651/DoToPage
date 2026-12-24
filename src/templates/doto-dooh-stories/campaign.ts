import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'editorial',
  photos: ["intersection-led","fan-checkin"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Case study có hiện trường và đầu ra", "Case studies from site to handoff", "現場から納品までの事例", "현장에서 전달까지 사례"),
    description: t("Mỗi hồ sơ kể rõ điều kiện ban đầu, quyết định tại chỗ và tư liệu dùng để kiểm chứng.", "Each case explains initial conditions, on-site decisions and the evidence afterward.", "当初条件、現場判断、確認資料を事例ごとに整理します。", "사례마다 초기 조건, 현장 결정, 확인 자료를 정리합니다."),
  },
  chapters: [
    {
      layout: 'feature',
      title: t("Những gì đội hiện trường ghi lại", "What the field crew captured", "現場チームの記録内容", "현장 팀이 기록한 내용"),
      description: t("Hình ảnh đi kèm vai trò của tư liệu trong báo cáo.", "Pair each photo with its purpose in the report.", "写真と報告書での用途を併記します。", "사진과 보고서에서의 용도를 함께 보여 줍니다."),
      entries: [
        {
          title: t("Góc toàn cảnh xác nhận địa điểm", "A wide shot to identify the site", "地点が分かる全景", "장소를 확인하는 전경"),
          description: t("Lấy cả biểu trưng của vị trí để phân biệt với các màn khác.", "Include local landmarks to distinguish similar screens.", "周辺の目印を入れて他の画面と区別します。", "주변 표식을 담아 다른 화면과 구별합니다."),
          photo: 'intersection-led',
        },
        {
          title: t("Ảnh cộng đồng có ngữ cảnh", "Community images with context", "場所の分かるコミュニティ写真", "맥락이 담긴 커뮤니티 사진"),
          description: t("Giữ phần tên sự kiện hoặc khu vực định vị và xác nhận quyền dùng trước khi chia sẻ.", "Include an event or area marker and check rights before sharing.", "イベントや場所の目印を入れ、共有前に権利を確認します。", "행사 또는 장소 표식을 담고 공유 전에 권한을 확인합니다."),
          photo: 'fan-checkin',
        },
      ],
    },
    {
      layout: 'ledger',
      title: t("Chỉ mục đọc hồ sơ", "Case evidence index", "事例資料の索引", "사례 자료 색인"),
      description: t("Đọc theo thứ tự để hiểu quyết định của đội dự án.", "Review in order to understand the crew’s decisions.", "順に読むと現場判断の背景が分かります。", "순서대로 보면 현장 결정의 배경을 알 수 있습니다."),
      entries: [
        {
          title: t("Bối cảnh và thay đổi", "Context and changes", "背景と変更", "배경과 변경"),
          description: t("Ghi điều kiện trước khi chạy, sai lệch và ai xác nhận đổi lịch.", "Log conditions, deviations and who approved the change.", "当初条件、差異、変更承認者を記録します。", "당초 조건, 차이, 변경 승인자를 기록합니다."),
        },
        {
          title: t("Ảnh và clip dùng được", "Usable photos and clips", "使用可能な写真と動画", "사용 가능한 사진과 영상"),
          description: t("Ghi rõ ảnh nội bộ và tệp đã có đồng ý cho kênh đối tác.", "Mark internal records and assets cleared for partner use.", "内部用と提携先の利用許可済み素材を区別します。", "내부 자료와 파트너가 사용하도록 승인된 자료를 표시합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Có thể dùng ảnh minh họa làm bằng chứng chạy thật không?", "Can sample photos verify a real run?", "イメージ写真を実施証明に使えますか？", "예시 사진을 실제 송출 증빙으로 쓸 수 있나요?"),
      description: t("Cần ảnh có mã màn, giờ và phiên bản nội dung quay đúng chiến dịch thực tế.", "Use real campaign evidence with the actual screen code, time and creative version.", "実際の施策で撮影し、画面コード、時刻、素材の版を添えます。", "실제 캠페인 화면 코드, 시각, 소재 버전이 담긴 자료가 필요합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Mục tiêu và bối cảnh triển khai.", "Objective and field context.", "目的と現場背景。", "목표와 현장 맥락."),
      t("Điểm thay đổi trong ngày.", "Day-of changes.", "当日の変更点。", "당일 변경 사항."),
      t("Ảnh, video và quyền sử dụng.", "Photos, clips and usage rights.", "写真、映像、利用権。", "사진, 영상, 사용 권한."),
    ],
  },
};
