import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials, stores, productLinks } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-aff-compare", brandName: "DoToCompare", industry: "affiliate-commerce",
  designStyle: "bento-modern", defaultTheme: "light-clean", accentHex: "#21634c", secondaryHex: '#496457',
  collection: "commerce", tags: ["So sánh gợi ý trên TikTok Shop và Shopee","Compare picks on TikTok Shop and Shopee","TikTok Shop","Shopee","Affiliate","AFF"],
  heroHeadline: t("So sánh gợi ý trên TikTok Shop và Shopee", "Compare picks on TikTok Shop and Shopee", "TikTok ShopとShopeeの商品を比較", "틱톡샵과 쇼피 추천 상품 비교"),
  heroSubheadline: t("Đặt hai lựa chọn cạnh nhau theo nhu cầu, kích thước và đường dẫn. Khách kiểm tra giá cuối cùng ở sàn.", "Compare options by use case and dimensions, then check the final price on the marketplace.", "用途とサイズで比較し、最終価格は販売先でご確認ください。", "용도와 크기를 비교하고 최종 가격은 마켓플레이스에서 확인하세요."),
}, {
  variant: "affiliate-compare",
  name: "Minh Khang",
  handle: "@khang.chon",
  portrait: "developer-portrait",
  facts: [],
  itemsTitle: t("So sánh theo nhu cầu", "Compare by need", "用途で比較", "용도별 비교"),
  socials: [socials.tiktok, socials.youtube, socials.email],
  marketplaces: [stores.tiktok, stores.shopee],
  affiliate: true,
  items: [
    {
      title: t("Làm mát bàn nhỏ", "Cooling a small desk", "小型デスクの冷却", "작은 책상 냉방"), meta: t("Góc làm việc", "Desk setup", "Desk setup", "Desk setup"),
      description: t("Xem độ ồn, mức gió, cổng sạc và kích thước đế trước khi chọn.", "Compare noise, speed, charging port and footprint.", "Compare noise, speed, charging port and footprint.", "Compare noise, speed, charging port and footprint."), photo: "desk-fan", links: productLinks('1', ["tiktok","shopee"]),
    },
    {
      title: t("Sắp xếp phụ kiện khi đi làm", "Organize commuting accessories", "通勤小物の整理", "출퇴근 소품 정리"), meta: t("Mang theo", "On the go", "On the go", "On the go"),
      description: t("Ưu tiên túi lưới để nhìn thấy dây cáp và kiểm tra chiều dài ngăn.", "Look for visible mesh pockets and check compartment length.", "Look for visible mesh pockets and check compartment length.", "Look for visible mesh pockets and check compartment length."), photo: "cable-kit", links: productLinks('2', ["tiktok","shopee"]),
    },
  ],
});
