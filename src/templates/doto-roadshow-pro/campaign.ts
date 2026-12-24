import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'route',
  photos: ["roadshow-convertible","bus-depot"],
  navLabel: t("Tổng quan", "Overview", "概要", "개요"),
  overview: {
    title: t("Thiết kế hành trình theo loại xe", "Match the route to the vehicle", "車種に合わせたルート設計", "차량에 맞춘 노선 설계"),
    description: t("Xe buýt phù hợp cho chiến dịch phủ tuyến. Xe mui trần dành cho đoàn nhỏ và khung hình cận. Chốt điểm dừng và loại tư liệu trước khi so báo giá.", "A bus covers a corridor. A convertible serves a small crew and closer shots. Set stops and deliverables before comparing quotes.", "バスで広い区間を走り、オープンカーで少人数の近景を撮影できます。停車と納品物を先に決めます。", "버스는 넓은 구간에 적합하고 오픈카는 소규모 팀의 근접 촬영에 맞습니다. 견적 전 정차 지점과 결과물을 정합니다."),
  },
  chapters: [
    {
      layout: 'sequence',
      title: t("Điều phối trong ngày chạy", "Day-of coordination", "運行当日の調整", "운행 당일 조율"),
      description: t("Dùng lịch chung để nhóm xe, quay và địa điểm theo dõi thay đổi.", "Keep one schedule for the vehicle crew, media crew and venues.", "車両、撮影、会場の担当で日程を共有します。", "차량, 촬영, 장소 담당자가 일정을 공유합니다."),
      entries: [
        {
          title: t("Kiểm xe và bàn giao mặt dán", "Inspect the vehicle and wrap", "車両とラッピングを確認", "차량과 랩핑 확인"),
          description: t("Chụp hai mặt xe, chốt giờ xuất phát và xác nhận tuyến thay thế.", "Photograph both sides and confirm departure and alternate route.", "両側面を撮影し、出発と代替ルートを確認します。", "양쪽을 촬영하고 출발 시각과 대체 노선을 확인합니다."),
          photo: 'bus-depot',
        },
        {
          title: t("Xác nhận từng điểm dừng", "Confirm each stop", "停車地点を確認", "정차 지점 확인"),
          description: t("Trao đổi đầu mối an toàn tại địa điểm. Tách lối đi của khách và vị trí đặt máy.", "Coordinate with the venue lead. Keep visitor access apart from camera setup.", "会場担当と調整し、来場者動線と撮影位置を分けます。", "현장 담당자와 조율하고 방문객 동선과 촬영 위치를 분리합니다."),
        },
      ],
    },
    {
      layout: 'grid',
      title: t("Hồ sơ nghiệm thu roadshow", "Roadshow handoff", "ロードショー納品資料", "로드쇼 검수 자료"),
      description: t("Gom tư liệu theo xe và mốc thời gian.", "Organize evidence by vehicle and time.", "車両と時刻ごとに資料をまとめます。", "차량과 시간대별로 자료를 정리합니다."),
      entries: [
        {
          title: t("Ảnh nhận diện và góc quay", "Wrap photos and footage", "車体写真と映像", "차체 사진 및 영상"),
          description: t("Giao ảnh chi tiết nhận diện, ảnh rộng điểm dừng và video sau khi duyệt.", "Deliver wrap details, wide stop photos and approved video.", "車体の詳細、停車地点の全景、承認済み動画を渡します。", "차체 디테일, 정차 지점 전경, 승인 영상을 전달합니다."),
          photo: 'bus-activation',
        },
        {
          title: t("Biên bản thay đổi tuyến", "Route change log", "ルート変更記録", "노선 변경 기록"),
          description: t("Ghi điểm phát sinh, giờ thay đổi và nơi lấy tư liệu thay thế.", "List changed stops, times and alternate evidence locations.", "変更箇所、時刻、代替撮影地点を記録します。", "변경 지점, 시간, 대체 촬영 위치를 기록합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Xe có dừng theo yêu cầu giữa tuyến không?", "Can the vehicle make ad hoc stops?", "途中で任意に停車できますか？", "노선 중간에 임의 정차할 수 있나요?"),
      description: t("Chỉ đưa vào kế hoạch các điểm dừng được xác nhận để điều phối trước nhân sự và khu vực chụp.", "Use confirmed stops so staff and photography areas can be arranged.", "事前確認した停車地点でスタッフと撮影場所を用意します。", "인력과 촬영 구역을 준비할 수 있도록 확인된 지점에서만 정차합니다."),
    },
    {
      title: t("Cần hỏi gì khi chạy nhiều ngày?", "What matters on a multi-day run?", "複数日運行で確認することは？", "여러 날 운행할 때 무엇을 확인하나요?"),
      description: t("Xác nhận giờ mỗi ngày, cách bảo quản xe và báo cáo theo từng ca.", "Confirm daily hours, vehicle storage and shift reporting.", "毎日の時間、車両保管、シフト別報告を確認します。", "일별 시간, 차량 보관, 교대 보고를 확인합니다."),
    },
  ],
  brief: {
    title: t("Thông tin cần gửi khi tư vấn", "Details to share for a consultation", "相談時に共有する情報", "상담에 필요한 정보"),
    description: t("Chuẩn bị các mục dưới đây để bên thực hiện dự trù lịch, chi phí và nội dung bàn giao.", "Prepare these details so the production team can plan timing, budget and delivery.", "次の項目をそろえると日程、費用、納品内容を確認できます。", "아래 항목을 준비하면 일정, 비용, 결과물을 협의할 수 있습니다."),
    checklist: [
      t("Tuyến và giờ mong muốn.", "Preferred route and hours.", "希望ルートと時間。", "희망 노선과 시간."),
      t("Số xe, nhân sự và điểm quay.", "Vehicle count, crew and camera stops.", "台数、人員、撮影地点。", "차량 수, 인력, 촬영 지점."),
      t("Tệp nhận diện và tiêu chí bàn giao.", "Brand assets and delivery criteria.", "ブランド素材と納品条件。", "브랜드 소재와 전달 기준."),
    ],
  },
};
