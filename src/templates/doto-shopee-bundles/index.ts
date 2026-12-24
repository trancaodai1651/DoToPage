import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { productLinks, socials, stores } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-shopee-bundles', brandName: "DoToShopee Bundles", industry: 'marketplace-seller',
  designStyle: 'product-catalog', defaultTheme: 'paper-warm', accentHex: '#a44426', secondaryHex: '#426970',
  collection: 'commerce',
  tags: ["Shopee","mua theo bộ","sắp xếp nhà"],
  heroHeadline: t("Chọn theo chỗ cần dọn", "Shop by the space you’re organizing", "片付ける場所から選ぶ", "정리할 공간에 맞춰 선택"),
  heroSubheadline: t("My gom sản phẩm thành các bộ cho tủ bếp, vali và bàn làm việc, kèm kích thước để bạn đo trước.", "My curates sets for kitchens, suitcases and desks, with dimensions to check before buying.", "厨房、スーツケース、机向けのセットを寸法付きで紹介します。", "주방, 여행 가방, 책상용 세트를 구매 전 측정할 치수와 함께 소개합니다."),
}, {
  variant: 'shop-bundles',
  name: "Hà My", handle: "@nhacuamy",
  portrait: 'containers',
  facts: [],
  itemsTitle: t("Ba bộ theo mục đích sử dụng", "Three sets by use", "用途別の三つのセット", "용도별 세 가지 세트"),
  itemsDisplay: 'cards', sectionOrder: ["items","steps","links"],
  socials: [socials.tiktok, socials.instagram, socials.email],
  marketplaces: [stores.shopee],
  note: t("Giá và thành phần bộ là dữ liệu mẫu.", "Prices and bundle contents are illustrative.", "価格とセット内容は例です。", "가격과 구성은 예시입니다."),
  items: [
    {
      title: t("Bộ góc gia vị", "Spice corner kit", "スパイス収納セット", "양념 정리 세트"), meta: t("149.000 ₫", "149.000 ₫", "149.000 ₫", "149.000 ₫"),
      description: t("Gồm bốn hũ vặn nắp và nhãn trống; hợp kệ sâu từ 14 cm.", "Four screw-top jars and blank labels; fits shelves at least 14 cm deep.", "ねじ蓋の瓶4個と無地ラベル。奥行14cm以上の棚向け。", "나사 뚜껑 병 4개와 빈 라벨. 깊이 14cm 이상 선반에 맞습니다."),
      photo: 'spice-jars',
      links: productLinks('pantry-set', ["shopee"]),
    },
    {
      title: t("Bộ xếp hành lý cuối tuần", "Weekend packing set", "週末旅行用収納セット", "주말 여행 수납 세트"), meta: t("219.000 ₫", "219.000 ₫", "219.000 ₫", "219.000 ₫"),
      description: t("Ba túi lưới cho áo, đồ nhỏ và đồ đã dùng. Kiểm tra chiều rộng lòng vali.", "Three mesh cubes for clothes, small items and laundry. Measure your suitcase interior.", "服、小物、洗濯物用のメッシュ袋3個。ケースの内寸を確認してください。", "옷, 소품, 세탁물용 망사 파우치 3개. 여행 가방 내부 폭을 확인하세요."),
      photo: 'travel-pouches',
      links: productLinks('travel-set', ["shopee"]),
    },
    {
      title: t("Bộ gom dây trên bàn", "Desk cable kit", "デスク配線セット", "책상 케이블 정리 세트"), meta: t("179.000 ₫", "179.000 ₫", "179.000 ₫", "179.000 ₫"),
      description: t("Kẹp dây và khay nông cho bàn nhỏ. Dùng trên bề mặt phẳng, sạch.", "Clips and a shallow tray for a small desk. Use on a clean flat surface.", "小さな机用のクリップと浅いトレー。清潔で平らな面に使います。", "작은 책상용 클립과 낮은 트레이. 깨끗하고 평평한 표면에 사용하세요."),
      photo: 'desk-setup',
      links: productLinks('desk-set', ["shopee"]),
    },
  ],
});
