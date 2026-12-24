import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-dooh-stories", brandName: "DoToDOOH Stories", industry: "dooh-media",
  designStyle: "studio-portfolio", defaultTheme: "paper-warm", accentHex: "#565d31", secondaryHex: '#496457',
  tags: ["Từ brief đến chiến dịch ngoài trời","From brief to outdoor campaign","LED","Fandom","DOOH"],
  heroHeadline: t("Từ brief đến chiến dịch ngoài trời", "From brief to outdoor campaign", "要件から屋外広告キャンペーンへ", "브리프부터 옥외 광고 캠페인까지"),
  heroSubheadline: t("Hồ sơ năng lực tập trung vào mục tiêu, vai trò, định dạng hiển thị và nghiệm thu của từng chiến dịch.", "An agency portfolio organized around the objective, role, format and reporting for each campaign.", "目的・担当・媒体・成果報告を軸にした屋外広告事例集です。", "목표, 역할, 매체와 결과 보고 중심의 옥외 광고 사례집입니다."),
}, {
  variant: "media-case",
  intro: "roadshow",
  facts: [],
  itemsTitle: t("Chiến dịch minh họa", "Example campaigns", "キャンペーン例", "캠페인 예시"),
  socials: [socials.facebook, socials.email],
  items: [
    {
      title: t("Ra mắt sản phẩm ở trung tâm thành phố", "Downtown product launch", "都心での商品ローンチ", "도심 제품 출시"), meta: t("LED · Nhận diện", "LED · Awareness", "LED · Awareness", "LED · Awareness"),
      description: t("Chuẩn bị phiên bản video theo tỷ lệ màn, thử độ đọc và bàn giao ảnh ghi nhận.", "Produced screen-specific edits, checked readability and planned photo reporting.", "Produced screen-specific edits, checked readability and planned photo reporting.", "Produced screen-specific edits, checked readability and planned photo reporting."), photo: "city-led",
    },
    {
      title: t("Phủ nhận diện dọc tuyến roadshow", "Roadshow route coverage", "ロードショー沿線の展開", "로드쇼 경로 노출"), meta: t("Roadshow · Đa điểm", "Roadshow · Multiple sites", "Roadshow · Multiple sites", "Roadshow · Multiple sites"),
      description: t("Định nghĩa điểm xuất phát, khung giờ và danh mục hình ảnh nghiệm thu.", "Defined departure points, time windows and reporting deliverables.", "Defined departure points, time windows and reporting deliverables.", "Defined departure points, time windows and reporting deliverables."), photo: "roadshow",
    },
  ],
});
