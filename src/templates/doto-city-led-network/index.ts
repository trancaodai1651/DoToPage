import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference, sampleSchedule } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-city-led-network', brandName: "DoToCity LED", industry: 'dooh-media',
  designStyle: 'bento-modern', defaultTheme: 'cyber-grid', accentHex: '#56dbc1', secondaryHex: '#426970',
  tags: ["LED đa điểm","ngoài trời","độ phủ"],
  heroHeadline: t("Phủ ba thành phố theo một lịch", "Three cities, one media plan", "三都市を一つの放映計画で", "세 도시, 하나의 미디어 계획"),
  heroSubheadline: t("Phân bổ điểm nhấn, khung giờ và người phụ trách cho các cụm màn ngoài trời.", "Allocate hero placements, time windows and owners across outdoor screen clusters.", "屋外画面を都市別にまとめ、優先地点、時間帯、担当を割り当てます。", "옥외 전광판을 도시별로 묶어 주요 위치, 시간대, 담당을 배정합니다."),
}, {
  variant: 'city-network',
  intro: 'intersection-led',
  facts: [],
  itemsTitle: t("Bản phân bổ theo thành phố", "City-by-city allocation", "都市別の配分", "도시별 배분"),
  itemsDisplay: 'cards', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(8),
  note: sampleSchedule,
  items: [
    {
      title: t("Màn điểm nhấn ở trục trung tâm", "Flagship screen downtown", "中心部の主力スクリーン", "도심 대표 화면"), meta: t("TP.HCM · 18:00–20:00", "TP.HCM · 18:00–20:00", "TP.HCM · 18:00–20:00", "TP.HCM · 18:00–20:00"),
      description: t("Chạy nội dung chính ở một điểm lớn, kèm góc quay toàn cảnh vào tối đầu tiên.", "Run the main creative on a flagship screen and capture a wide shot on opening night.", "大型画面で主要素材を放映し、初日の夜に全景を撮影します。", "대표 대형 화면에 메인 소재를 송출하고 첫날 저녁 전경을 촬영합니다."),
      photo: 'intersection-led',
    },
    {
      title: t("Cụm màn trên tuyến đi làm", "Morning commute cluster", "通勤ルートの画面群", "출근길 화면 그룹"), meta: t("Hà Nội · 07:30–09:00", "Hà Nội · 07:30–09:00", "Hà Nội · 07:30–09:00", "Hà Nội · 07:30–09:00"),
      description: t("Dùng định dạng ngắn có một thông điệp để phù hợp nhịp di chuyển buổi sáng.", "Use a short, single-message format for morning commuters.", "朝の通勤動線に合わせ、短い映像に一つのメッセージを載せます。", "출근 흐름에 맞춰 한 가지 메시지의 짧은 소재를 사용합니다."),
      photo: 'city-led',
    },
    {
      title: t("Điểm phát quanh khu sự kiện", "Event-area placement", "イベント周辺の放映地点", "행사장 인근 송출 위치"), meta: t("Đà Nẵng · 19:00–21:00", "Đà Nẵng · 19:00–21:00", "Đà Nẵng · 19:00–21:00", "Đà Nẵng · 19:00–21:00"),
      description: t("Điều phối giờ phát với thời điểm khách vào và rời sự kiện.", "Coordinate slots with event arrival and departure times.", "来場と退場の時間に合わせて放映枠を調整します。", "관객 입장과 퇴장 시간에 맞춰 송출합니다."),
      photo: 'premiere-led',
    },
  ],
}, campaign);
