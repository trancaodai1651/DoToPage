import { localize as t } from '../../data/localized';
import { createIndustryTemplate } from '../shared/industryTemplate';

export const template = createIndustryTemplate({
  id: "doto-precision-manufacturing",
  brandName: "DoToPrecision",
  industry: "manufacturing",
  designStyle: "industrial-spec",
  defaultTheme: "light-clean",
  photo: "factory",
  accent: "#28496d",
  secondary: "#3d5261",
  tags: ["Sản xuất & gia công", "Manufacturing"],
  industryLabel: t("Sản xuất & gia công", "Manufacturing", "製造・加工", "제조·가공"),
  heroHeadline: t("Đưa bản vẽ đến lô sản xuất đầu tiên", "From drawing to first production run", "図面から初回生産ロットへ", "도면부터 첫 생산 로트까지"),
  heroSubheadline: t("Xem năng lực CNC, vật liệu và quy trình kiểm tra. Gửi bản vẽ cùng số lượng để hỏi báo giá.", "Review CNC capabilities, materials and inspection. Send drawings and quantities for a quote.", "CNC設備・素材・検査工程を確認し、図面と数量で見積もりを依頼。", "CNC 역량, 자재, 검사 절차를 확인하고 도면과 수량으로 견적을 요청하세요."),
  primaryCta: t("Yêu cầu báo giá", "Request a quote", "見積もりを依頼", "견적 요청"),
  showcaseTitle: t("Năng lực gia công", "Machining capabilities", "加工対応", "가공 역량"),
  offers: [
    { name: t("Phay CNC", "CNC milling", "CNCフライス", "CNC 밀링"), description: t("Chi tiết nhôm và thép theo bản vẽ 2D hoặc 3D.", "Aluminum and steel parts from 2D or 3D drawings.", "2D・3D図面に基づくアルミ・鋼部品。", "2D·3D 도면 기반 알루미늄과 강재 부품."), detail: "3 trục", price: "Theo bản vẽ" },
    { name: t("Tiện CNC", "CNC turning", "CNC旋盤", "CNC 선삭"), description: t("Gia công chi tiết tròn, bạc lót và trục.", "Machining for round components, bushings and shafts.", "円形部品・ブッシュ・シャフトの加工。", "원형 부품, 부싱과 샤프트 가공."), detail: "Lô thử / lô vừa", price: "Theo vật liệu" },
    { name: t("Lô mẫu & kiểm tra", "Prototype and inspection", "試作と検査", "시제품 및 검사"), description: t("Kiểm tra kích thước theo các điểm đo đã thống nhất.", "Dimension checks against agreed measurements.", "合意した測定点で寸法を確認。", "합의한 측정 지점에 따라 치수를 검사합니다."), detail: "Báo cáo đo", price: "Theo yêu cầu" },
  ],
  features: [
    { icon: "FileText", title: t("Đầu vào báo giá", "Quote inputs", "見積もりに必要な情報", "견적에 필요한 정보"), description: t("Gửi STEP/PDF, vật liệu, dung sai, số lượng và ngày cần hàng.", "Send STEP/PDF, material, tolerances, quantity and due date.", "STEP/PDF・材料・公差・数量・納期をご用意。", "STEP/PDF, 소재, 공차, 수량과 납기를 보내 주세요.") },
    { icon: "Check", title: t("Duyệt mẫu", "Prototype approval", "試作承認", "시제품 승인"), description: t("Chốt bản vẽ và tiêu chí đo trước khi chạy lô.", "Approve drawings and measurements before the run.", "生産前に図面と測定基準を確定。", "양산 전에 도면과 측정 기준을 확정합니다.") },
    { icon: "Truck", title: t("Đóng gói & giao hàng", "Packing and shipping", "梱包と配送", "포장 및 배송"), description: t("Thống nhất cách bảo vệ bề mặt và lịch giao.", "Agree on surface protection and delivery schedule.", "表面保護と納期を取り決めます。", "표면 보호 방식과 배송 일정을 협의합니다.") },
  ],
  faqs: [
    { question: t("Có thể đặt một lô thử không?", "Can I order a pilot batch?", "試作ロットを依頼できますか？", "시험 로트를 주문할 수 있나요?"), answer: t("Gửi số lượng thử và số lượng dự kiến của lô sau khi duyệt mẫu.", "Share pilot quantities and expected follow-on volume.", "試作数量と承認後の予定数量をお知らせください。", "시험 수량과 승인 후 예상 물량을 알려 주세요.") },
  ],
});
