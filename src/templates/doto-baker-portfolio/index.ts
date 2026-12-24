import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-baker-portfolio', brandName: "DoToBaker Atelier", industry: 'cafe-bakery',
  designStyle: 'hospitality-editorial', defaultTheme: 'paper-warm', accentHex: '#a75440', secondaryHex: '#426970',
  collection: 'portfolio',
  tags: ["thợ bánh","đặt bánh riêng","portfolio"],
  heroHeadline: t("Bánh đặt riêng theo số khách và dịp", "Custom cakes by occasion and serving size", "人数と用途に合わせたオーダーケーキ", "인원과 행사에 맞춘 주문 케이크"),
  heroSubheadline: t("Lam trình bày mẫu bánh đã lên bản thử, số phần và thời hạn cần thống nhất trước buổi tiệc.", "Lam shares concept cakes, serving counts and the dates to confirm before the event.", "試作デザイン、人数の目安、当日までの確認期限を紹介します。", "시안 케이크, 제공 인원, 행사 전 확인 기한을 소개합니다."),
}, {
  variant: 'baker-commission',
  name: "Ngọc Lam", handle: "@lambakes",
  portrait: 'artisan-baker',
  facts: [],
  itemsTitle: t("Mẫu bánh đặt riêng", "Custom cake examples", "オーダーケーキ例", "주문 케이크 예시"),
  itemsDisplay: 'cards', sectionOrder: ["steps","items","links"],
  primarySection: 'steps',
  socials: [socials.instagram, socials.email],
  items: [
    {
      title: t("Bánh kem chanh cho sinh nhật", "Lemon cake for a birthday", "誕生日のレモンクリームケーキ", "생일용 레몬 크림 케이크"), meta: t("12–16", "12–16", "12–16", "12–16"),
      description: t("Vỏ chanh bào và chữ viết tay. Duyệt tên, tông màu và cách bảo quản trước khi nhận.", "Lemon zest and hand lettering. Approve the name, colors and storage instructions before pickup.", "レモンの皮と手書き文字。受け取り前に名前、色、保存方法を確認します。", "레몬 제스트와 손글씨 장식. 수령 전 이름, 색상, 보관 방법을 확인합니다."),
      photo: 'artisan-baker',
    },
    {
      title: t("Hộp bánh mini cho tiệc trà", "Mini pastry box for afternoon tea", "ティータイム向け小菓子箱", "티타임용 미니 구움과자 상자"), meta: t("24", "24", "24", "24"),
      description: t("Chia hộp theo bàn và gửi danh sách thành phần từng loại để chủ tiệc rà trước.", "Pack per table and share an ingredient list for the host to review.", "卓ごとに箱詰めし、主催者へ原材料表を事前に渡します。", "테이블별로 포장하고 주최자가 미리 검토할 원재료 목록을 전달합니다."),
      photo: 'gift-wrap',
    },
  ],
  stepsTitle: t("Lịch chốt đơn mẫu", "Sample commission schedule", "注文確定の流れ（例）", "주문 확정 일정 예시"),
  steps: [
    {
      title: t("T−7 · Chọn số phần và kiểu bánh", "T−7 · Confirm size and style", "T−7 · 人数とスタイルを決定", "T−7 · 인원 및 스타일 확정"),
      description: t("Gửi ngày, số khách, hương vị muốn thử và yêu cầu thành phần.", "Share date, guest count, flavor ideas and ingredient requirements.", "日程、人数、希望の味、原材料の要望を伝えます。", "날짜, 인원, 선호 맛, 원재료 요청 사항을 전달합니다."),
    },
    {
      title: t("T−2 · Chốt trang trí và giờ nhận", "T−2 · Finalize decor and pickup", "T−2 · 装飾と受取時刻を確定", "T−2 · 장식 및 수령 시간 확정"),
      description: t("Duyệt lời chúc, màu trang trí, nơi nhận và hướng dẫn bảo quản.", "Approve the greeting, decor colors, pickup and storage instructions.", "メッセージ、装飾色、受取場所、保存方法を確定します。", "문구, 장식 색상, 수령 장소, 보관 방법을 확정합니다."),
    },
  ],
});
