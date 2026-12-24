import { localize as t } from '../../data/localized';
import type { CampaignStory } from '../shared/showcaseTypes';

export const campaign: CampaignStory = {
  cover: 'route',
  photos: ["bus-depot","bus-activation"],
  navLabel: t("Phương án", "Plan", "計画", "계획"),
  overview: {
    title: t("Chọn tuyến theo việc khách cần thấy", "Choose a route around what people should see", "見せたい場面からルートを選ぶ", "사람들에게 보여 줄 장면에 맞춰 노선 선택"),
    description: t("Kết hợp đoạn chạy qua trục lớn với một điểm dừng có đủ không gian để ghi hình hoặc tổ chức hoạt động. Mọi điểm dừng cần được xác nhận trước.", "Pair a main-road run with an authorized stop for filming or activation. Confirm all stops before the event.", "主要道路と、撮影や催事が可能な停車地点を組み合わせ、すべて事前確認します。", "큰 도로 주행과 촬영 또는 행사가 가능한 정차를 결합하고 사전에 확인합니다."),
  },
  before: {
    layout: 'sequence',
    title: t("Từ bản dựng đến xuất bến", "From mock-up to departure", "デザイン案から出発まで", "시안에서 출발까지"),
    description: t("Mỗi mốc có một người duyệt trước khi chuyển sang bước sau.", "Assign a reviewer at each stage.", "各工程で確認担当を決めます。", "단계마다 승인 담당자를 정합니다."),
    entries: [
      {
        title: t("Duyệt bố cục trên thân xe", "Approve artwork on the bus", "車体デザインを承認", "차체 시안 승인"),
        description: t("Duyệt hai mặt bên và đuôi xe. Đối chiếu vùng cửa, kính, đèn và biển số với đơn vị vận hành.", "Review both sides and the rear. Check doors, glazing, lights and plates with the operator.", "左右と後部を確認し、ドア、窓、灯火、ナンバー範囲を運行者と照合します。", "양쪽 측면과 후면을 확인하고 문, 유리, 조명, 번호판 범위를 운영사와 대조합니다."),
      },
      {
        title: t("Kiểm tra tại bãi xe", "Inspect at the depot", "車庫で点検", "차고지에서 점검"),
        description: t("Chụp từng mặt sau thi công, đối chiếu phiên bản và xác nhận người trực xe.", "Photograph each installed side, check artwork revision and confirm the crew lead.", "施工後の各面を撮影し、版と現場担当を確認します。", "설치 후 각 면을 촬영하고 버전과 현장 담당자를 확인합니다."),
        photo: 'bus-depot',
      },
    ],
  },
  chapters: [
    {
      layout: 'feature',
      title: t("Cách dùng điểm dừng", "Use the planned stop", "停車地点の活用", "정차 지점 활용"),
      description: t("Tách không gian quay và hoạt động để khách hiểu mình sẽ tham gia ở đâu.", "Separate filming from guest activity so visitors know where to go.", "撮影と来場者の動線を分けて案内します。", "촬영과 방문객 활동 구역을 구분해 안내합니다."),
      entries: [
        {
          title: t("Chụp toàn cảnh xe và khu vực sự kiện", "Capture the bus and plaza", "車両と会場の全景を撮影", "버스와 행사장 전경 촬영"),
          description: t("Đặt góc máy cố định tại khu được duyệt, chừa lối đi và chụp biển địa điểm.", "Choose an approved static camera position, keep access clear and include a site marker.", "許可された位置から撮影し、通路を確保して会場表示を入れます。", "승인된 위치에서 촬영하고 통로를 확보하며 장소 표시를 담습니다."),
          photo: 'bus-activation',
        },
      ],
    },
    {
      layout: 'ledger',
      title: t("Hồ sơ bàn giao theo ca", "Evidence by shift", "シフト別の納品資料", "시간대별 검수 자료"),
      description: t("Nhãn hàng dùng các mục này để đối chiếu cam kết ban đầu.", "Clients use these records to reconcile the brief.", "依頼時の内容と照合できる資料です。", "브랜드가 초기 브리프와 대조할 수 있는 자료입니다."),
      entries: [
        {
          title: t("Tuyến và thời gian thực tế", "Actual route and times", "実走ルートと時刻", "실제 노선 및 시간"),
          description: t("Ghi các điểm dừng, thời điểm đến và mọi điều chỉnh phát sinh.", "Record the stops, arrival times and any changes.", "停車地点、到着時刻、変更点を記録します。", "정차 지점, 도착 시각, 변경 내용을 기록합니다."),
        },
        {
          title: t("Ảnh xe, clip và quyền dùng", "Bus photos, clips and rights", "車両写真、映像、利用権", "차량 사진, 영상, 사용 권한"),
          description: t("Giao ảnh hai mặt, clip tại điểm chính và ghi rõ phần có thể dùng cho kênh truyền thông.", "Deliver both sides, main-stop clips and publication rights.", "左右の写真、主要地点の動画、掲載条件を共有します。", "양쪽 사진, 주요 지점 영상, 게시 권한을 전달합니다."),
        },
      ],
    },
  ],
  faq: [
    {
      title: t("Nếu đổi điểm dừng trước giờ chạy?", "What if a stop changes?", "停車地点が変更になったら？", "정차 지점이 변경되면?"),
      description: t("Xác nhận phương án thay thế với địa điểm và cập nhật giờ hẹn cho toàn đội.", "Confirm an alternative with the venue and send the revised timing to the crew.", "会場と代替案を確認し、時刻を全員に共有します。", "현장과 대체안을 확인하고 새 시각을 전 팀에 공유합니다."),
    },
    {
      title: t("Hình trên xe cần chuẩn bị gì?", "What files are needed for the wrap?", "車体用に必要な素材は？", "차체에 어떤 파일이 필요한가요?"),
      description: t("Hỏi sơ đồ kích thước và vùng làm việc của đúng xe trước khi xuất file in.", "Request dimensions and working areas for the actual bus before preparing print files.", "印刷データ作成前に実車の寸法と作業範囲を確認します。", "인쇄 파일 작성 전에 실제 차량의 치수와 작업 영역을 확인합니다."),
    },
  ],
  brief: {
    title: t("Gửi yêu cầu chạy bus roadshow", "Share a bus roadshow brief", "バスロードショーを相談", "버스 로드쇼 문의"),
    description: t("Đội triển khai cần biết tuyến, mục tiêu và đầu ra để lên phương án.", "Share route, objective and deliverables so the crew can plan.", "ルート、目的、納品物を共有してください。", "운행 노선, 목표, 결과물을 공유해 주세요."),
    checklist: [
      t("Thành phố và thời gian dự kiến.", "City and target date.", "都市と希望日程。", "도시와 희망 일정."),
      t("Điểm xuất phát, điểm dừng và số ca.", "Start, planned stops and number of shifts.", "出発地、停車地点、シフト数。", "시작 지점, 정차 지점, 시간대 수."),
      t("Mẫu thiết kế, ảnh và clip cần bàn giao.", "Artwork, photos and clips to deliver.", "デザイン案と必要な写真・映像。", "시안과 필요한 사진·영상."),
    ],
  },
};
