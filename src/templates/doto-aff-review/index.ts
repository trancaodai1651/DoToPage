import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials, stores, productLinks } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-aff-review", brandName: "DoToReview Links", industry: "affiliate-commerce",
  designStyle: "creator-shop", defaultTheme: "paper-warm", accentHex: "#6b424b", secondaryHex: '#496457',
  collection: "commerce", tags: ["Review ngắn, gợi ý dễ tra","Short reviews and useful picks","TikTok Shop","Shopee","Affiliate","AFF"],
  heroHeadline: t("Review ngắn, gợi ý dễ tra", "Short reviews and useful picks", "短いレビューとおすすめ", "짧은 리뷰와 추천 상품"),
  heroSubheadline: t("Hồ sơ người làm affiliate, có ghi chú về hoa hồng và lời giới thiệu từng món trước đường dẫn mua.", "An affiliate profile with a commission disclosure and context for each product.", "紹介料の開示と商品ごとの説明を掲載するアフィリエイト向けプロフィール。", "제휴 수수료 안내와 상품별 설명을 갖춘 프로필입니다."),
}, {
  variant: "affiliate-guide",
  name: "Linh An",
  handle: "@linhan.review",
  portrait: "creator-portrait",
  facts: [],
  itemsTitle: t("Gợi ý theo tình huống sử dụng", "Picks by use case", "用途別のおすすめ", "용도별 추천"),
  socials: [socials.tiktok, socials.instagram, socials.email],
  marketplaces: [stores.tiktok, stores.shopee],
  affiliate: true,
  items: [
    {
      title: t("Góc quay trên bàn", "Desktop filming setup", "卓上撮影セット", "탁상 촬영 구성"), meta: t("Quay dọc", "Vertical video", "Vertical video", "Vertical video"),
      description: t("Chân đỡ có thể đổi góc. Kiểm tra kích thước kẹp với điện thoại của bạn.", "Adjustable mount. Check clamp dimensions for your phone.", "Adjustable mount. Check clamp dimensions for your phone.", "Adjustable mount. Check clamp dimensions for your phone."), photo: "tripod", links: productLinks('1', ["tiktok","shopee"]),
    },
    {
      title: t("Sổ kế hoạch để bàn", "Desk planner", "卓上プランナー", "탁상 플래너"), meta: t("Lịch theo tuần", "Weekly view", "Weekly view", "Weekly view"),
      description: t("Có khung theo ngày. Ưu tiên nếu bạn thích nhìn cả tuần cùng lúc.", "Daily sections if you prefer to see the full week at once.", "Daily sections if you prefer to see the full week at once.", "Daily sections if you prefer to see the full week at once."), photo: "planner", links: productLinks('2', ["shopee"]),
    },
    {
      title: t("Serum trong quy trình tối giản", "Serum in a simple routine", "シンプルなケア用美容液", "간단한 루틴의 세럼"), meta: t("Chăm sóc cá nhân", "Personal care", "Personal care", "Personal care"),
      description: t("Đọc thành phần, dung tích và hướng dẫn của nhà bán trước khi chọn.", "Check ingredients, capacity and seller instructions before choosing.", "Check ingredients, capacity and seller instructions before choosing.", "Check ingredients, capacity and seller instructions before choosing."), photo: "serum", links: productLinks('3', ["tiktok"]),
    },
  ],
});
