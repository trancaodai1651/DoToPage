import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-ooh-agency', brandName: "DoToOOH Agency", industry: 'dooh-media',
  designStyle: 'corporate-trust', defaultTheme: 'light-clean', accentHex: '#2854a3', secondaryHex: '#426970',
  tags: ["media brief","chiến dịch thương hiệu","quảng cáo ngoài trời"],
  heroHeadline: t("Từ brief thương hiệu đến lịch phát", "From the brand brief to the media schedule", "ブランド要件から放映計画へ", "브랜드 브리프에서 송출 일정까지"),
  heroSubheadline: t("Chọn giữa phủ nhanh cho một mốc ra mắt và hiện diện dài ngày ở nhiều điểm chạm.", "Choose a short launch burst or sustained presence across multiple placements.", "短期の集中放映と複数拠点での長期展開を比較します。", "짧은 출시 집중 송출과 여러 위치에서의 장기 노출을 비교합니다."),
}, {
  variant: 'brand-brief',
  intro: 'premiere-led',
  facts: [],
  itemsTitle: t("Đối chiếu hai phương án truyền thông", "Compare two media plans", "二つの放映案を比較", "두 가지 미디어 플랜 비교"),
  itemsDisplay: 'table', sectionOrder: ["steps","items","links"],
  primarySection: 'steps',
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(20),
  items: [
    {
      title: t("Phủ nhanh cho ngày ra mắt", "Launch burst", "発表に合わせた短期展開", "출시일 집중 노출"), meta: t("3–7 ngày", "3–7 days", "3〜7日", "3~7일"),
      description: t("Dồn suất vào mốc công bố. Chọn màn lớn ở tuyến chính và thống nhất thời hạn giao video.", "Group slots around the announcement. Pick a high-visibility screen and set the final video deadline.", "発表日前後に枠を集約し、大型画面と入稿期限を決めます。", "공개일 전후로 편성을 집중하고 대형 화면과 영상 마감일을 정합니다."),
    },
    {
      title: t("Hiện diện theo khu vực", "Sustained district coverage", "エリア別の継続放映", "지역별 지속 노출"), meta: t("2–4 tuần", "2–4 weeks", "2〜4週間", "2~4주"),
      description: t("Kết hợp LED ngoài trời và LCD trong điểm mua sắm, chia lịch theo nhóm khách và khu vực.", "Pair outdoor LED with retail LCD and plan by area and audience.", "屋外LEDと商業施設のLCDを組み合わせ、地域と対象者ごとに計画します。", "옥외 LED와 쇼핑 공간 LCD를 결합해 지역과 고객층별로 편성합니다."),
    },
  ],
  stepsTitle: t("Thông tin cần có trong brief", "What to include in the brief", "要件書に必要な情報", "브리프에 필요한 정보"),
  steps: [
    {
      title: t("Chốt mốc và địa bàn", "Set dates and areas", "日程と地域を決定", "일정 및 지역 결정"),
      description: t("Ghi ngày ra mắt, thành phố, nhóm khách và mức ưu tiên từng khu vực.", "Provide launch date, cities, target groups and their priority.", "発表日、都市、対象層、地域の優先順位を共有します。", "출시일, 도시, 고객층, 지역 우선순위를 전달합니다."),
    },
    {
      title: t("Tách ngân sách và hồ sơ nghiệm thu", "Set budget and proof requirements", "予算と報告条件を設定", "예산 및 검수 조건 설정"),
      description: t("Tách chi phí phát, sản xuất nội dung, ghi hình và quyền dùng tư liệu sau chiến dịch.", "Separate media, production, recording and post-campaign usage rights.", "放映、制作、撮影、終了後の素材利用権を分けて整理します。", "매체, 제작, 촬영, 캠페인 후 자료 사용 권한을 구분합니다."),
    },
  ],
}, campaign);
