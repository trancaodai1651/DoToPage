import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials, stores, productLinks } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-shopee-home", brandName: "DoToShopee Home", industry: "marketplace-seller",
  designStyle: "product-catalog", defaultTheme: "paper-warm", accentHex: "#a24722", secondaryHex: '#496457',
  collection: "commerce", tags: ["Gian hàng Shopee cho bếp và nhà","Shopee storefront for home and kitchen","TikTok Shop","Shopee"],
  heroHeadline: t("Gian hàng Shopee cho bếp và nhà", "Shopee storefront for home and kitchen", "キッチン・収納のShopeeストア", "주방·수납 쇼피 스토어"),
  heroSubheadline: t("Danh mục gọn cho người bán gia dụng, có chỗ cho ảnh, kích thước, giá và liên kết sản phẩm Shopee.", "A compact homeware catalogue with photos, sizes, prices and Shopee product links.", "写真・サイズ・価格・Shopeeリンクを掲載する生活雑貨カタログ。", "사진, 크기, 가격과 쇼피 링크를 갖춘 생활용품 카탈로그입니다."),
}, {
  variant: "store-list",
  name: "Mai Vy",
  handle: "@maivy.home",
  portrait: "creator-portrait",
  facts: [],
  itemsTitle: t("Danh mục gia dụng", "Home catalogue", "生活雑貨カタログ", "생활용품 목록"),
  socials: [socials.facebook, socials.zalo, socials.email],
  marketplaces: [stores.shopee],
  items: [
    {
      title: t("Bộ hũ gia vị kèm giá gỗ", "Spice jars with a wood rack", "木製ラック付き調味料入れ", "나무 선반 양념통 세트"), meta: t("159.000 ₫", "159,000 VND", "159,000 VND", "159,000 VND"),
      description: t("Bộ 3 hũ có nắp và khay gỗ để trên bàn bếp.", "Three lidded jars with a wooden countertop rack.", "Three lidded jars with a wooden countertop rack.", "Three lidded jars with a wooden countertop rack."), photo: "spice-jars", links: productLinks('1', ["shopee"]),
    },
    {
      title: t("Hộp xếp chồng 3 cỡ", "Three stackable containers", "3サイズの収納容器", "3종 적층 보관함"), meta: t("129.000 ₫", "129,000 VND", "129,000 VND", "129,000 VND"),
      description: t("Ba kích thước, chọn theo khoảng trống trong tủ.", "Three sizes to suit your available cupboard space.", "Three sizes to suit your available cupboard space.", "Three sizes to suit your available cupboard space."), photo: "containers", links: productLinks('2', ["shopee"]),
    },
    {
      title: t("Túi chia ngăn hành lý", "Travel packing pouches", "旅行用仕分けポーチ", "여행용 파우치"), meta: t("149.000 ₫", "149,000 VND", "149,000 VND", "149,000 VND"),
      description: t("Bộ túi vải để chia quần áo, phụ kiện hoặc đồ cá nhân.", "Fabric pouches for separating clothes and accessories.", "Fabric pouches for separating clothes and accessories.", "Fabric pouches for separating clothes and accessories."), photo: "travel-pouches", links: productLinks('3', ["shopee"]),
    },
  ],
});
