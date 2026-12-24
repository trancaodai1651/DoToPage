import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { circleReference, sampleSchedule } from '../shared/doohSource';
import { socials } from '../shared/showcaseFields';
import { campaign } from './campaign';

export default defineShowcaseTemplate({
  id: 'doto-bus-roadshow', brandName: "DoToBus Route", industry: 'dooh-media',
  designStyle: 'industrial-spec', defaultTheme: 'light-clean', accentHex: '#315e36', secondaryHex: '#426970',
  tags: ["DoToBus Route","Fandom","Roadshow","LED","CIRCLE M","Xe buýt hai tầng qua từng điểm chạm"],
  heroHeadline: t("Xe buýt hai tầng qua từng điểm chạm", "A double-decker with a route that works", "二階建てバスでつなぐ接点", "이층버스로 잇는 캠페인 거점"),
  heroSubheadline: t("Landing cho chiến dịch đường phố có lịch tuyến, phương án nhận diện trên xe và hồ sơ bàn giao cho nhãn hàng.", "A street campaign landing with route windows, bus branding and a client evidence pack.", "運行時間、車体広告、納品資料をまとめた街頭キャンペーンページです。", "운행 시간, 차체 광고, 브랜드 검수 자료를 담은 거리 캠페인 페이지입니다."),
}, {
  variant: 'bus-atlas', intro: 'bus-avenue',
  facts: [],
  itemsTitle: t("Tuyến chạy minh họa", "Sample route plan", "走行ルート例", "운행 노선 예시"),
  itemsDisplay: 'timeline', sectionOrder: ['items', 'links'],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(12), note: sampleSchedule,
  items: [
    {
      title: t("Điểm xuất phát và ảnh nhận diện", "Departure and branded photos", "出発地点と車体写真", "출발 지점과 광고 사진"),
      description: t("Kiểm tra mặt xe, chụp ảnh bàn giao và phổ biến giờ quay cho tổ hậu cần.", "Check the wrap, take handoff photos and brief the logistics crew.", "ラッピングを確認し、写真を撮影して運営班へ時刻を共有します。", "랩핑을 확인하고 검수 사진을 찍어 운영팀에 시간을 공유합니다."),
      meta: t("08:30 · Bãi xe", "08:30 · Depot", "08:30・車庫", "08:30 · 차고지"),
    },
    {
      title: t("Đoạn chính qua đại lộ", "Main avenue loop", "大通りの運行区間", "대로 주 노선"),
      description: t("Đi theo lộ trình và khung giờ đã duyệt. Ghi mốc giờ thực tế ở điểm đầu và cuối đoạn.", "Use the approved route and time window. Log actual start and finish times.", "承認済みのルートと枠を使い、実際の開始・終了時刻を記録します。", "승인된 노선과 시간에 따라 운행하고 실제 시작과 종료를 기록합니다."),
      meta: t("09:00 · Di chuyển", "09:00 · Run", "09:00・走行", "09:00 · 이동"),
      photo: 'bus-avenue',
    },
    {
      title: t("Điểm dừng activation", "Activation stop", "催事の停車地点", "행사 정차 지점"),
      description: t("Bố trí nhân sự đón khách, khu vực đứng chụp và thời điểm kết thúc nhận khách.", "Set reception staff, a photo zone and a cutoff for arrivals.", "受付担当、撮影場所、受付終了時刻を決めます。", "안내 인력, 촬영 구역, 방문 접수 마감 시각을 정합니다."),
      meta: t("10:15 · Điểm dừng", "10:15 · Stop", "10:15・停車", "10:15 · 정차"),
      photo: 'bus-activation',
    },
  ],
}, campaign);
