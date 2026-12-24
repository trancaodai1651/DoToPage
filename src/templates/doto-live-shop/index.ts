import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { productLinks, socials, stores } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-live-shop', brandName: "DoToLive Shop", industry: 'marketplace-seller',
  designStyle: 'creator-shop', defaultTheme: 'dark-obsidian', accentHex: '#ee89a5', secondaryHex: '#426970',
  collection: 'commerce',
  tags: ["TikTok Shop","livestream","giỏ hàng"],
  heroHeadline: t("Phụ kiện đi làm, mở giỏ lúc 20:30", "Workday essentials, cart opens at 20:30", "通勤小物、20:30に販売開始", "출근용 소품, 20:30 판매 시작"),
  heroSubheadline: t("Linh dùng buổi live để thử đựng đồ thật, đo kích thước và trả lời về chất liệu trước khi mở giỏ.", "Linh packs, measures and answers material questions live before opening the cart.", "リンが配信で収納例とサイズを確認し、素材の質問に答えてから販売します。", "린이 라이브에서 수납과 크기를 시연하고 소재 질문에 답한 뒤 판매합니다."),
}, {
  variant: 'live-sale',
  name: "Mai Linh", handle: "@mailinh.live",
  portrait: 'shop-founder',
  facts: [],
  itemsTitle: t("Sản phẩm ghim trong phiên live", "Pinned live products", "ライブの固定商品", "라이브 고정 상품"),
  itemsDisplay: 'rows', sectionOrder: ["steps","items","links"],
  primarySection: 'steps',
  socials: [socials.tiktok, socials.instagram, socials.email],
  marketplaces: [stores.tiktok],
  items: [
    {
      title: t("Túi vải đi làm", "Workday canvas tote", "通勤用キャンバストート", "출근용 캔버스 토트"), meta: t("01 · 249.000 ₫", "01 · 249.000 ₫", "01 · 249.000 ₫", "01 · 249.000 ₫"),
      description: t("Đáy rộng 12 cm, có ngăn trong. Linh thử với laptop 13 inch ở đầu phiên.", "12 cm base and an inner pocket. Linh demos a 13-inch laptop at the start.", "底幅12cm、内ポケット付き。配信冒頭で13インチPCを試します。", "바닥 폭 12cm, 내부 포켓. 시작할 때 13인치 노트북을 넣어 봅니다."),
      photo: 'canvas-tote',
      links: productLinks('live-tote', ["tiktok"]),
    },
    {
      title: t("Túi nhỏ đựng đồ điện tử", "Electronics organizer pouch", "ガジェット収納ポーチ", "전자기기 정리 파우치"), meta: t("02 · 89.000 ₫", "02 · 89.000 ₫", "02 · 89.000 ₫", "02 · 89.000 ₫"),
      description: t("Hai ngăn riêng cho củ sạc và dây. Xem kích thước bộ sạc trước khi chọn.", "Two compartments for the charger and cable. Check adapter dimensions first.", "アダプターとケーブル用の二つの収納。先に充電器のサイズを確認してください。", "충전기와 케이블을 위한 두 칸. 구매 전 충전기 크기를 확인하세요."),
      photo: 'cable-kit',
      links: productLinks('live-pouch', ["tiktok"]),
    },
  ],
  stepsTitle: t("Lịch lên sóng minh họa", "Sample live rundown", "配信スケジュール例", "라이브 편성 예시"),
  steps: [
    {
      title: t("20:30 · Thử sức chứa túi", "20:30 · Tote capacity test", "20:30 · トートの収納テスト", "20:30 · 토트 수납 시연"),
      description: t("Thử laptop, bình nước và túi nhỏ trong cùng một khung hình.", "Fit a laptop, bottle and pouch in one demo.", "PC、ボトル、ポーチの収納を確認します。", "노트북, 물병, 파우치를 함께 넣어 봅니다."),
    },
    {
      title: t("20:45 · Hỏi về màu và kích thước", "20:45 · Color and sizing Q&A", "20:45 · 色とサイズの質問", "20:45 · 색상 및 크기 질문"),
      description: t("Xem mẫu màu dưới đèn trắng và đối chiếu thông tin trong giỏ.", "See swatches in white light and check them against the listing.", "白い照明で色見本を見て商品情報と比べます。", "백색 조명 아래 색상을 보고 상품 정보와 대조합니다."),
    },
  ],
});
