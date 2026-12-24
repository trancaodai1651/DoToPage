import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-overseas-dooh', brandName: "DoToOverseas Media", industry: 'dooh-media',
  designStyle: 'minimal-editorial', defaultTheme: 'light-clean', accentHex: '#314eab', secondaryHex: '#426970',
  tags: ["Seoul","Bangkok","LED quốc tế","tuk-tuk"],
  heroHeadline: t("Một lời chúc, hai thị trường", "One message, two markets", "一つのメッセージ、二つの市場", "하나의 메시지, 두 개의 시장"),
  heroSubheadline: t("Đối chiếu LED ga tàu ở Seoul và tuk-tuk ở Bangkok trước khi đặt chiến dịch xuyên biên giới.", "Compare Seoul subway LED and Bangkok tuk-tuk advertising before booking across borders.", "国際企画の手配前にソウル地下鉄LEDとバンコクのトゥクトゥク広告を比較します。", "해외 캠페인을 예약하기 전에 서울 지하철 LED와 방콕 툭툭 광고를 비교합니다."),
}, {
  variant: 'market-compare',
  intro: 'seoul-subway',
  facts: [],
  itemsTitle: t("So sánh theo thị trường", "Market by market", "市場別の比較", "시장별 비교"),
  itemsDisplay: 'rows', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(14),
  note: t("Định dạng minh họa. Vị trí, lịch và quy định do đơn vị sở tại xác nhận.", "Formats are illustrative. Confirm placements, schedule and rules with local operators.", "形式は例です。設置先、日程、規則は現地運営者にご確認ください。", "형식은 예시입니다. 장소, 일정, 규정은 현지 운영사에 확인하세요."),
  items: [
    {
      title: t("LED bên trong ga", "Subway LED", "地下鉄駅のLED", "지하철역 LED"), meta: t("Seoul · UTC+9", "Seoul · UTC+9", "Seoul · UTC+9", "Seoul · UTC+9"),
      description: t("Cần tên ga, vị trí trong ga và lịch phát theo giờ địa phương. Hỏi quy cách duyệt nội dung của nhà vận hành.", "Request station, concourse location and local slots. Check the operator’s creative approval requirements.", "駅名、駅内位置、現地時間の放映枠と運営会社の審査条件を確認します。", "역명, 역 안의 위치, 현지 편성 시간, 운영사의 콘텐츠 심사 기준을 확인합니다."),
      photo: 'seoul-subway',
      facts: [
        { label: t("Tư liệu", "Proof", "報告資料", "증빙"), value: t("Ảnh tại ga", "Station photos", "駅内写真", "역 내부 사진") },
      ],
    },
    {
      title: t("Tuk-tuk chạy tuyến", "Tuk-tuk route activation", "トゥクトゥクの走行広告", "툭툭 노선 광고"), meta: t("Bangkok · UTC+7", "Bangkok · UTC+7", "Bangkok · UTC+7", "Bangkok · UTC+7"),
      description: t("Thống nhất thứ tự điểm chạy, thời lượng và ảnh xe tại các mốc. Chuẩn bị bản nội dung tiếng Thái nếu cần.", "Agree on route stops, duration and vehicle photos at key points. Prepare Thai copy when required.", "経由地点、時間、車両写真の撮影地点を決め、必要に応じてタイ語原稿を用意します。", "경유지, 기간, 차량 촬영 위치를 정하고 필요한 경우 태국어 문구를 준비합니다."),
      photo: 'bangkok-tuktuk',
      facts: [
        { label: t("Tư liệu", "Proof", "報告資料", "증빙"), value: t("Ảnh theo tuyến", "Route photos", "ルート別写真", "노선별 사진") },
      ],
    },
  ],
}, campaign);
