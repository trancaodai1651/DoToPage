import { localize as t } from '../../data/localized';
import { createIndustryTemplate } from '../shared/industryTemplate';

export const template = createIndustryTemplate({
  id: "doto-phin-cafe",
  brandName: "DoToPhin Café",
  industry: "cafe-bakery",
  designStyle: "product-catalog",
  defaultTheme: "paper-warm",
  photo: "cafe",
  accent: "#8b4227",
  secondary: "#5a4231",
  tags: ["Cà phê & bánh", "Café & Bakery"],
  industryLabel: t("Cà phê & bánh", "Café & Bakery", "カフェ・ベーカリー", "카페·베이커리"),
  heroHeadline: t("Cà phê phin, bánh mới và một góc ngồi yên", "Phin coffee, fresh pastry and a quiet table", "フィンコーヒーと焼きたてパン", "핀 커피와 갓 구운 빵"),
  heroSubheadline: t("Xem món chủ đạo, giá và lựa chọn mang đi trước khi ghé. Có chỗ ngồi cho nhóm nhỏ.", "Browse house favorites, prices and takeaway options before visiting. Small groups are welcome.", "おすすめ・価格・持ち帰りを確認してご来店ください。少人数でも利用できます。", "방문 전에 대표 메뉴, 가격과 포장 옵션을 확인하세요. 소규모 모임도 환영합니다."),
  primaryCta: t("Hỏi chỗ ngồi hoặc đặt mang đi", "Ask about a table or takeaway", "席・持ち帰りを問い合わせ", "좌석·포장 문의"),
  showcaseTitle: t("Thực đơn chọn lọc", "Menu highlights", "おすすめメニュー", "추천 메뉴"),
  offers: [
    { name: t("Cà phê sữa đá", "Iced phin coffee", "アイスフィンコーヒー", "아이스 핀 커피"), description: t("Cà phê phin đậm, sữa đặc và đá.", "Slow-drip coffee, condensed milk and ice.", "フィン抽出のコーヒー・練乳・氷。", "핀 드립 커피, 연유와 얼음."), detail: "S / M", price: "49.000 ₫" },
    { name: t("Croissant bơ", "Butter croissant", "バタークロワッサン", "버터 크루아상"), description: t("Bánh bơ giòn với lớp ruột mềm, nướng trong ngày.", "Buttery, flaky pastry baked the same day.", "当日焼きのバター香るクロワッサン。", "당일 구운 바삭한 버터 크루아상."), detail: "Nướng mỗi sáng", price: "52.000 ₫" },
    { name: t("Brunch bánh mì nướng", "Brunch toast", "ブランチトースト", "브런치 토스트"), description: t("Bánh nướng, trứng và rau theo mùa.", "Toast, egg and seasonal greens.", "トースト・卵・季節の野菜。", "토스트, 달걀과 제철 채소."), detail: "08:00–14:00", price: "95.000 ₫" },
  ],
  features: [
    { icon: "Clock", title: t("Giờ mở cửa", "Opening hours", "営業時間", "영업시간"), description: t("07:00–21:30 hằng ngày trong lịch minh họa.", "07:00–21:30 daily in the example schedule.", "見本の営業時間は毎日7:00–21:30。", "예시 영업시간은 매일 07:00–21:30입니다.") },
    { icon: "ShoppingBag", title: t("Đặt mang đi", "Takeaway", "持ち帰り", "포장 주문"), description: t("Gửi tên món, số lượng và giờ nhận mong muốn.", "Share items, quantities and preferred pickup time.", "商品・数量・受け取り希望時間をお知らせください。", "메뉴, 수량과 희망 수령 시간을 알려 주세요.") },
    { icon: "Check", title: t("Thành phần & dị ứng", "Ingredients and allergies", "原材料・アレルギー", "재료 및 알레르기"), description: t("Hỏi nhân viên về sữa, gluten và các thành phần theo từng món.", "Ask staff about dairy, gluten and dish ingredients.", "乳製品・グルテン・原材料はスタッフにご確認ください。", "유제품, 글루텐과 각 메뉴의 재료는 직원에게 문의하세요.") },
  ],
  faqs: [
    { question: t("Có đặt trước bàn được không?", "Can I reserve a table?", "席の予約はできますか？", "좌석을 예약할 수 있나요?"), answer: t("Gửi giờ đến và số khách để quán xác nhận chỗ ngồi.", "Send your arrival time and party size so the café can confirm.", "到着時刻と人数をお知らせください。", "도착 시간과 인원을 알려 주시면 카페에서 확인합니다.") },
  ],
});
