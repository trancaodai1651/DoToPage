import { localize as t } from '../../data/localized';
import { createIndustryTemplate } from '../shared/industryTemplate';

export const template = createIndustryTemplate({
  id: "doto-vow-weddings",
  brandName: "DoToVow Wedding",
  industry: "wedding",
  designStyle: "luxury-serif",
  defaultTheme: "paper-warm",
  photo: "wedding",
  accent: "#875562",
  secondary: "#6b5146",
  tags: ["Trang trí & tổ chức cưới", "Wedding Planning"],
  industryLabel: t("Trang trí & tổ chức cưới", "Wedding Planning", "ウェディング企画", "웨딩 기획"),
  heroHeadline: t("Một buổi tiệc mang câu chuyện của hai bạn", "A celebration shaped by your story", "ふたりの物語をかたちに", "두 사람의 이야기를 담은 결혼식"),
  heroSubheadline: t("Xem phương án theo không gian, số khách và hạng mục. Hỏi lịch bằng ngày dự kiến và địa điểm.", "Browse setups by venue, guest count and scope. Ask about dates using your venue and timeline.", "会場・人数・内容別にプランを確認し、希望日をお問い合わせください。", "장소, 인원과 구성별 옵션을 보고 희망 날짜를 문의하세요."),
  primaryCta: t("Kiểm tra lịch cưới", "Check wedding dates", "日程を問い合わせ", "웨딩 일정 문의"),
  showcaseTitle: t("Phong cách & quy mô", "Styles and guest counts", "スタイル・規模", "스타일과 규모"),
  offers: [
    { name: t("Lễ gia tiên", "Family ceremony", "家族のセレモニー", "가족 예식"), description: t("Phông lễ, hoa bàn và bảng chào tại nhà.", "Backdrop, table flowers and a welcome sign at home.", "自宅での背景・装花・案内サイン。", "집에서 진행하는 배경, 테이블 꽃, 안내판."), detail: "20–40 khách", price: "Từ 9.000.000 ₫" },
    { name: t("Tiệc sân vườn", "Garden reception", "ガーデン披露宴", "가든 피로연"), description: t("Lối đi hoa, bàn tiệc dài và phương án trời mưa.", "Floral aisle, long tables and a rain plan.", "花の通路・長テーブル・雨天案。", "꽃길, 긴 테이블과 우천 대안."), detail: "60–100 khách", price: "Từ 28.000.000 ₫" },
    { name: t("Tiệc ballroom", "Ballroom reception", "バンケット披露宴", "연회장 피로연"), description: t("Sân khấu, khu chụp ảnh và điều phối nghi thức.", "Stage, photo backdrop and ceremony coordination.", "ステージ・撮影背景・進行管理。", "무대, 포토존과 진행 조율."), detail: "120–250 khách", price: "Theo địa điểm" },
  ],
  features: [
    { icon: "Palette", title: t("Bảng màu & moodboard", "Palette and mood board", "配色とムードボード", "컬러와 무드보드"), description: t("Chốt định hướng hoa, vải và ánh sáng theo không gian.", "Set the direction for flowers, fabrics and lighting.", "会場に合わせて花・布・照明を決めます。", "공간에 맞는 꽃, 패브릭, 조명을 정합니다.") },
    { icon: "Clock", title: t("Timeline ngày cưới", "Wedding timeline", "当日スケジュール", "결혼식 일정"), description: t("Thống nhất giờ lắp đặt, đón khách và nghi lễ.", "Agree on setup, arrivals and ceremony timing.", "設営・受付・式進行の時間を調整。", "설치, 하객맞이와 예식 시간을 조율합니다.") },
    { icon: "Building2", title: t("Phối hợp địa điểm", "Venue coordination", "会場との調整", "장소 협의"), description: t("Xác nhận kích thước, lối vận chuyển và phương án dự phòng.", "Confirm dimensions, delivery access and backup plans.", "寸法・搬入・予備案を確認。", "크기, 반입 동선과 예비 계획을 확인합니다.") },
  ],
  faqs: [
    { question: t("Khi hỏi lịch cần thông tin nào?", "What do you need to check a date?", "日程確認に必要な情報は？", "일정 문의에 필요한 정보는?"), answer: t("Ngày dự kiến, khu vực hoặc tên địa điểm, số khách và ngân sách trang trí.", "The planned date, venue or area, guest count and decoration budget.", "希望日・会場または地域・人数・装飾予算です。", "희망 날짜, 장소 또는 지역, 인원과 장식 예산입니다.") },
  ],
});
