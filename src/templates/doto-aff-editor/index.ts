import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { productLinks, socials, stores } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-aff-editor', brandName: "DoToEveryday Edit", industry: 'affiliate-commerce',
  designStyle: 'hospitality-editorial', defaultTheme: 'paper-warm', accentHex: '#894730', secondaryHex: '#426970',
  collection: 'commerce',
  tags: ["affiliate","Shopee","TikTok Shop","quà tặng"],
  heroHeadline: t("Quà nhỏ cho một tuần bận rộn", "Small gifts for a busy week", "忙しい一週間に小さな贈り物", "바쁜 한 주를 위한 작은 선물"),
  heroSubheadline: t("Vy chọn theo tình huống tặng, ghi lý do chọn và điều cần cân nhắc trước khi đặt.", "Vy edits by occasion, with the reason to buy and a point to consider.", "贈る場面ごとに、選んだ理由と注文前の確認点を紹介します。", "비가 선물 상황별로 고른 이유와 주문 전 확인할 점을 소개합니다."),
}, {
  variant: 'editor-picks',
  name: "Vy Trần", handle: "@vydungthu",
  portrait: 'gift-wrap',
  facts: [],
  itemsTitle: t("Danh sách theo người nhận", "Picks by recipient", "贈る相手別のおすすめ", "받는 사람별 추천"),
  itemsDisplay: 'rows', sectionOrder: ["items","steps","links"],
  socials: [socials.tiktok, socials.instagram, socials.email],
  marketplaces: [stores.tiktok, stores.shopee],
  affiliate: true,
  items: [
    {
      title: t("Ly giữ nhiệt vừa hộc đựng", "A tumbler that fits the cup holder", "カップホルダーに収まるタンブラー", "컵 홀더에 맞는 텀블러"), meta: t("Cho người hay di chuyển", "For commuters", "通勤・通学する人へ", "이동이 잦은 사람에게"),
      description: t("Chọn mẫu nắp dễ tháo vệ sinh. Xem đường kính đáy và chính sách đổi màu.", "Favor an easy-clean lid. Verify the base diameter and color exchange policy.", "洗いやすい蓋を選び、底径と色交換の条件を確認します。", "세척이 쉬운 뚜껑을 고르고 바닥 지름과 색상 교환 조건을 확인하세요."),
      photo: 'tumbler',
      links: productLinks('pick-tumbler', ["shopee"]),
    },
    {
      title: t("Sổ kế hoạch không in ngày", "Undated desk planner", "日付なしのプランナー", "날짜 없는 플래너"), meta: t("Cho đồng nghiệp mới", "For a new teammate", "新しい同僚へ", "새 동료에게"),
      description: t("Có thể bắt đầu bất kỳ tuần nào. Kiểm tra mẫu bố cục và độ dày giấy nếu dùng bút mực.", "Start on any week. Check page layout and paper thickness for ink pens.", "好きな週から使えます。万年筆を使うなら紙の厚さとレイアウトを確認します。", "어느 주에나 시작할 수 있습니다. 잉크 펜을 쓴다면 종이 두께와 구성을 확인하세요."),
      photo: 'planner',
      links: productLinks('pick-journal', ["tiktok","shopee"]),
    },
  ],
});
