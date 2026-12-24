import { localize as t } from '../../data/localized';
import { createIndustryTemplate } from '../shared/industryTemplate';

export const template = createIndustryTemplate({
  id: "doto-coast-resort",
  brandName: "DoToCoast Resort",
  industry: "hotel-resort",
  designStyle: "hospitality-editorial",
  defaultTheme: "paper-warm",
  photo: "resort",
  accent: "#7e502f",
  secondary: "#4f6352",
  tags: ["Khách sạn & nghỉ dưỡng", "Hotels & Resorts"],
  industryLabel: t("Khách sạn & nghỉ dưỡng", "Hotels & Resorts", "ホテル・リゾート", "호텔·리조트"),
  heroHeadline: t("Thức dậy bên biển, nghỉ theo nhịp của bạn", "Wake up by the coast", "海辺で迎える朝", "바닷가에서 맞는 아침"),
  heroSubheadline: t("Chọn hạng phòng theo số khách, xem giờ nhận phòng và tiện nghi trước khi hỏi ngày trống.", "Compare rooms, occupancy, check-in and amenities before asking about availability.", "定員・チェックイン・設備を確認して空室を問い合わせできます。", "객실 인원, 체크인 시간과 시설을 비교하고 예약 가능 여부를 문의하세요."),
  primaryCta: t("Hỏi ngày trống", "Check availability", "空室を問い合わせ", "객실 가능 여부 문의"),
  showcaseTitle: t("Hạng phòng", "Room types", "客室タイプ", "객실 유형"),
  offers: [
    { name: t("Garden Room", "Garden Room", "ガーデンルーム", "가든룸"), description: t("Phòng đôi hướng vườn, bữa sáng cho hai khách.", "Garden-facing double, breakfast for two.", "庭を望むダブル、2名分の朝食付き。", "정원 전망 더블룸, 2인 조식."), detail: "32 m² · 2 khách", price: "2.400.000 ₫" },
    { name: t("Ocean Suite", "Ocean Suite", "オーシャンスイート", "오션 스위트"), description: t("Suite có ban công mở ra biển và góc làm việc.", "Suite with ocean balcony and a desk.", "海を望むバルコニーとデスク付き。", "바다 전망 발코니와 책상이 있는 스위트."), detail: "48 m² · 2 khách", price: "3.600.000 ₫" },
    { name: t("Family Villa", "Family Villa", "ファミリーヴィラ", "패밀리 빌라"), description: t("Hai phòng ngủ và không gian sinh hoạt riêng.", "Two bedrooms and a private living room.", "2ベッドルームと専用リビング。", "침실 2개와 전용 거실."), detail: "78 m² · 4 khách", price: "5.900.000 ₫" },
  ],
  features: [
    { icon: "Clock", title: t("Giờ nhận và trả phòng", "Check-in and checkout", "チェックイン・チェックアウト", "체크인·체크아웃"), description: t("Nhận phòng sau 14:00. Trả phòng trước 12:00.", "Check in after 14:00 and check out by noon.", "14時以降チェックイン、12時までにチェックアウト。", "14시 이후 체크인, 12시까지 체크아웃.") },
    { icon: "Sun", title: t("Bữa sáng & hồ bơi", "Breakfast and pool", "朝食・プール", "조식 및 수영장"), description: t("Xem tiện nghi theo phòng và thời gian phục vụ.", "Check the room amenities and service hours.", "客室ごとの設備と利用時間をご確認ください。", "객실별 시설과 이용 시간을 확인하세요.") },
    { icon: "Car", title: t("Yêu cầu thêm", "Special requests", "特別なリクエスト", "추가 요청"), description: t("Trao đổi trước nếu cần giường phụ hoặc xe đưa đón.", "Ask in advance about extra beds or transfers.", "追加ベッドや送迎は事前にご相談ください。", "엑스트라 베드나 픽업은 미리 문의하세요.") },
  ],
  faqs: [
    { question: t("Cần gửi gì khi hỏi phòng?", "What should I send when asking about rooms?", "空室問い合わせに必要な情報は？", "객실 문의에 필요한 정보는?"), answer: t("Gửi ngày đến, ngày đi và số người lớn, trẻ em.", "Send arrival and departure dates and guest counts.", "到着日・出発日と大人・子どもの人数をお知らせください。", "입실·퇴실 날짜와 성인·아동 인원을 알려 주세요.") },
  ],
});
