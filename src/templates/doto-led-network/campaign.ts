import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'directory',
  photos: ["mall-lcd","premiere-led"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Danh mục màn theo môi trường xem", "A directory by viewing environment", "視聴環境別の画面一覧", "시청 환경별 화면 목록"),
    description: t("Bắt đầu từ vị trí của người xem. Tiếp đó chốt tỉ lệ, cách đọc và tư liệu ghi lại tại đúng điểm phát.", "Start with where the viewer stands, then confirm ratio, legibility and proof at that placement.", "見る位置から比率、読みやすさ、現地記録を決めます。", "관람 위치부터 정하고 비율, 가독성, 현장 자료를 확인합니다."),
  },
  chapters: [
    {
      layout: 'grid',
      title: t("Thông số nên hỏi trước", "Specifications to request", "事前に確認する仕様", "미리 확인할 사양"),
      description: t("Nhập thông số theo đúng màn và khung giờ.", "Request specs for the actual screen and window.", "実際の画面と時間帯の仕様を確認します。", "실제 화면과 시간대에 맞는 사양을 요청합니다."),
      entries: [
        {
          title: t("Hình học và tầm nhìn", "Geometry and sightlines", "形状と視線", "형태와 시야"),
          description: t("Đo cự ly và xem thử từ phía khách thường đi qua.", "Measure distance and review from the main approach.", "距離を測り、主な進入方向から見え方を確認します。", "거리를 재고 주 통행 방향에서 확인합니다."),
        },
        {
          title: t("Nội dung và tệp phát", "Message and asset", "メッセージと素材", "메시지와 소재"),
          description: t("Chốt tỉ lệ, thời lượng vòng và vùng chữ đo được từ xa.", "Confirm ratio, loop length and legible text area.", "比率、ループ時間、離れて読める文字範囲を決めます。", "비율, 반복 시간, 멀리서 읽기 좋은 문구 영역을 정합니다."),
        },
      ],
    },
    {
      layout: 'feature',
      title: t("Ảnh kiểm tra theo định dạng", "Format checks with photos", "形式別の確認写真", "형식별 사진 점검"),
      description: t("Mỗi ảnh minh họa một môi trường phát khác nhau.", "Each image shows a different playback setting.", "各写真は別の放映環境です。", "각 사진은 서로 다른 송출 환경을 보여 줍니다."),
      entries: [
        {
          title: t("LCD đứng ở sảnh", "Portrait LCD in a lobby", "ロビーの縦型LCD", "로비 세로 LCD"),
          description: t("Đứng tại lối đi và kiểm tra phụ đề còn đọc được khi khách đi qua.", "Check subtitle legibility while walking past.", "歩きながら字幕を読めるか確認します。", "지나가면서 자막을 읽을 수 있는지 확인합니다."),
          photo: 'mall-lcd',
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Một chiến dịch có dùng nhiều tỉ lệ được không?", "Can one campaign use several ratios?", "一つの企画で複数比率は使えますか？", "한 캠페인에 여러 비율을 쓸 수 있나요?"),
      description: t("Có. Chốt bố cục an toàn cho từng tỉ lệ và duyệt tệp riêng trước khi chạy.", "Yes. Approve safe layouts and separate files before playback.", "比率ごとに安全領域と素材を承認します。", "비율별 안전 영역과 별도 파일을 승인합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Khu vực, cự ly và khung giờ cần xem.", "Area, viewing distance and slot.", "地域、視認距離、時間枠。", "지역, 시청 거리, 시간대."),
      t("Tỉ lệ và thời lượng video.", "Creative ratio and duration.", "映像比率と長さ。", "영상 비율과 길이."),
      t("Mã màn và ảnh nghiệm thu cần nhận.", "Screen code and requested proof photos.", "画面コードと必要な確認写真。", "화면 코드와 필요한 검수 사진."),
    ],
  },
};
