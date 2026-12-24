import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { productLinks, socials, stores } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-maker-shop', brandName: "DoToMai Canvas", industry: 'marketplace-seller',
  designStyle: 'minimal-editorial', defaultTheme: 'soft-clay', accentHex: '#866543', secondaryHex: '#426970',
  collection: 'commerce',
  tags: ["TikTok Shop","Shopee","handmade","trang cá nhân"],
  heroHeadline: t("Túi vải may theo từng mẻ nhỏ", "Canvas bags made in small runs", "小ロットで縫う帆布バッグ", "소량 제작하는 캔버스 가방"),
  heroSubheadline: t("Xem Mai thử sức chứa trên TikTok và chọn màu, kiểu quai hoặc set quà qua gian hàng phù hợp.", "Watch Mai pack a bag on TikTok, then choose color, strap or gift set on the storefront you prefer.", "TikTokで収納例を見て、ストアで色、持ち手、ギフト仕様を選べます。", "TikTok에서 수납 시연을 보고 선호하는 스토어에서 색상, 손잡이, 선물 세트를 선택하세요."),
}, {
  variant: 'seller-story',
  name: "Mai Nguyễn", handle: "@maicanvas",
  portrait: 'shop-founder',
  facts: [],
  itemsTitle: t("Mẻ mới trong xưởng", "The current workshop batch", "工房の新作", "공방의 새 제작분"),
  itemsDisplay: 'cards', sectionOrder: ["links","items","steps"],
  primarySection: 'links',
  socials: [socials.tiktok, socials.instagram, socials.email],
  marketplaces: [stores.tiktok, stores.shopee],
  items: [
    {
      title: t("Túi canvas có ngăn riêng", "Canvas tote with a separate pocket", "内ポケット付き帆布トート", "별도 포켓이 있는 캔버스 토트"), meta: t("S · M", "S · M", "S · M", "S · M"),
      description: t("Chọn cỡ nhỏ cho đồ hằng ngày hoặc cỡ vừa cho hồ sơ A4.", "Pick small for daily items or medium for A4 documents.", "日用品にはS、A4書類にはMを選べます。", "일상 소품은 S, A4 서류는 M을 선택하세요."),
      photo: 'canvas-tote',
      links: productLinks('maker-tote', ["tiktok","shopee"]),
    },
    {
      title: t("Set túi và gói quà", "Tote and gift-wrap set", "トートのギフトセット", "토트 선물 포장 세트"), meta: t("2 món", "2 pieces", "2点セット", "2개 구성"),
      description: t("Gồm túi vải, thiệp trống và hộp giấy. Chọn màu quai trong gian hàng.", "Includes tote, blank card and box. Select the strap color on the storefront.", "トート、無地カード、紙箱付き。ストアで持ち手の色を選べます。", "토트백, 빈 카드, 종이 상자 포함. 스토어에서 손잡이 색상을 선택하세요."),
      photo: 'gift-wrap',
      links: productLinks('maker-gift', ["shopee"]),
    },
  ],
  stepsTitle: t("Từ xưởng đến tay bạn", "From workshop to delivery", "工房からお届けまで", "공방에서 배송까지"),
  steps: [
    {
      title: t("Chọn kích thước", "Pick a size", "サイズを選ぶ", "크기 선택"),
      description: t("Đo món lớn nhất bạn thường mang và xem video thử sức chứa.", "Measure your largest daily item and watch the capacity demo.", "普段入れる一番大きな物を測り、収納動画で確認します。", "평소 가지고 다니는 가장 큰 물건을 재고 수납 영상을 확인하세요."),
    },
    {
      title: t("Chọn màu và gói quà", "Choose a color and wrapping", "色と包装を選ぶ", "색상과 포장 선택"),
      description: t("Xem lựa chọn đang có và ngày giao trên sàn trước khi thanh toán.", "Check available options and delivery date at checkout.", "決済前に販売先で選択肢と配達日を確認します。", "결제 전에 스토어에서 옵션과 배송 예정일을 확인하세요."),
    },
  ],
});
