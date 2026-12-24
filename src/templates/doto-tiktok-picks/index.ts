import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials, stores, productLinks } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-tiktok-picks", brandName: "DoToTikTok Shop", industry: "marketplace-seller",
  designStyle: "creator-shop", defaultTheme: "light-clean", accentHex: "#8e3b5b", secondaryHex: '#496457',
  collection: "commerce", tags: ["Gian hàng TikTok Shop cho đồ dùng nhỏ","TikTok Shop for everyday essentials","TikTok Shop","Shopee"],
  heroHeadline: t("Gian hàng TikTok Shop cho đồ dùng nhỏ", "TikTok Shop for everyday essentials", "暮らしの小物を扱うTikTok Shop", "생활 소품 틱톡샵"),
  heroSubheadline: t("Xem thông tin người bán, TikTok và từng sản phẩm với giá minh họa trước khi chuyển sang sàn.", "See the seller, TikTok channel and each product with a sample price before opening the shop.", "出店者・TikTok・各商品の参考価格をまとめています。", "판매자, 틱톡 채널과 상품별 예시 가격을 확인하세요."),
}, {
  variant: "store-grid",
  name: "Linh An",
  handle: "@dotoshop.demo",
  portrait: "creator-portrait",
  facts: [],
  itemsTitle: t("Sản phẩm trên TikTok Shop", "Products on TikTok Shop", "TikTok Shopの商品", "틱톡샵 상품"),
  socials: [socials.tiktok, socials.facebook, socials.email],
  marketplaces: [stores.tiktok],
  items: [
    {
      title: t("Quạt mini để bàn", "Mini desk fan", "ミニ卓上ファン", "미니 탁상 선풍기"), meta: t("189.000 ₫", "189,000 VND", "189,000 VND", "189,000 VND"),
      description: t("Ba mức gió, phù hợp bàn làm việc nhỏ.", "Three speeds for a small desk.", "Three speeds for a small desk.", "Three speeds for a small desk."), photo: "desk-fan", links: productLinks('1', ["tiktok"]),
    },
    {
      title: t("Ly giữ nhiệt 600 ml", "600 ml insulated tumbler", "600mlタンブラー", "600ml 텀블러"), meta: t("249.000 ₫", "249,000 VND", "249,000 VND", "249,000 VND"),
      description: t("Có tay cầm và nắp. Xem lựa chọn màu trên sàn.", "Handle and lid, with colors listed on the marketplace.", "Handle and lid, with colors listed on the marketplace.", "Handle and lid, with colors listed on the marketplace."), photo: "tumbler", links: productLinks('2', ["tiktok"]),
    },
    {
      title: t("Túi sắp xếp dây cáp", "Cable organizer pouch", "ケーブル収納ポーチ", "케이블 정리 파우치"), meta: t("99.000 ₫", "99,000 VND", "99,000 VND", "99,000 VND"),
      description: t("Hai ngăn lưới cho dây sạc và phụ kiện nhỏ.", "Two mesh pockets for cables and accessories.", "Two mesh pockets for cables and accessories.", "Two mesh pockets for cables and accessories."), photo: "cable-kit", links: productLinks('3', ["tiktok"]),
    },
  ],
});
