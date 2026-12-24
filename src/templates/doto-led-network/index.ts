import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-led-network", brandName: "DoToLED Network", industry: "dooh-media",
  designStyle: "industrial-spec", defaultTheme: "light-clean", accentHex: "#285a70", secondaryHex: '#496457',
  tags: ["Chọn màn LED theo vị trí và thông số","Choose LED sites by placement and specifications","LED","Fandom","DOOH"],
  heroHeadline: t("Chọn màn LED theo vị trí và thông số", "Choose LED sites by placement and specifications", "設置場所と仕様でLEDを選ぶ", "위치와 사양으로 LED 선택"),
  heroSubheadline: t("Trang danh mục cho đơn vị quảng cáo, gồm vị trí, loại màn, thông số file và bước hỏi lịch phát.", "An inventory page for media operators with screen types, file specs and availability steps.", "媒体の場所・種類・入稿仕様・空き枠案内を掲載します。", "매체 위치, 유형, 파일 규격과 일정 문의를 안내합니다."),
}, {
  variant: "media-network",
  intro: "city-led",
  facts: [],
  itemsTitle: t("Danh mục màn hình minh họa", "Example screen inventory", "媒体一覧の例", "화면 목록 예시"),
  socials: [socials.zalo, socials.email],
  items: [
    {
      title: t("LED ngoài trời giao lộ", "Outdoor intersection LED", "交差点の屋外LED", "교차로 옥외 LED"), meta: t("16:9 · 15s", "16:9 · 15s", "16:9 · 15s", "16:9 · 15s"),
      description: t("Bố cục ưu tiên góc nhìn giao lộ và khung giờ theo đề xuất địa điểm.", "Plan for intersection sightlines and time slots matched to the site.", "Plan for intersection sightlines and time slots matched to the site.", "Plan for intersection sightlines and time slots matched to the site."), photo: "city-led",
    },
    {
      title: t("LCD ở trung tâm thương mại", "Shopping mall LCD", "商業施設のLCD", "쇼핑몰 LCD"), meta: t("9:16 · 10s", "9:16 · 10s", "9:16 · 10s", "9:16 · 10s"),
      description: t("Phù hợp nội dung dọc, cân đối thời lượng và tần suất theo nhóm màn.", "Vertical format with length and frequency matched to the screen group.", "Vertical format with length and frequency matched to the screen group.", "Vertical format with length and frequency matched to the screen group."), photo: "roadshow",
    },
  ],
  stepsTitle: t("Các bước triển khai", "Campaign steps", "実施ステップ", "진행 단계"),
  steps: [
    { title: t("Gửi vị trí", "Send placements", "設置場所の指定", "설치 위치 지정"), description: t("Chọn khu vực, màn hình và khung giờ dự kiến.", "Choose your area, screen and preferred slot.", "希望の地域、媒体、時間を選びます。", "희망 지역, 화면과 시간을 선택합니다.") },
    { title: t("Kiểm tra file", "Check artwork", "入稿確認", "소재 확인"), description: t("Đối chiếu tỷ lệ, thời lượng và vùng an toàn.", "Check ratio, duration and safe area.", "比率、尺、セーフエリアを確認。", "비율, 길이와 안전 영역을 확인합니다.") },
    { title: t("Xác nhận lịch", "Confirm the schedule", "日程確認", "일정 확인"), description: t("Chốt lịch và phương án nghiệm thu.", "Confirm the schedule and reporting.", "日程と報告方法を確定。", "일정과 보고 방식을 확정합니다.") },
  ],
});
