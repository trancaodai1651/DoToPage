import { localize as t } from '../../data/localized';
import { createIndustryTemplate } from '../shared/industryTemplate';

export const template = createIndustryTemplate({
  id: "doto-garage-service",
  brandName: "DoToGarage",
  industry: "auto-service",
  designStyle: "service-local",
  defaultTheme: "light-clean",
  photo: "garage",
  accent: "#934020",
  secondary: "#443b35",
  tags: ["Bảo dưỡng ô tô", "Auto Service"],
  industryLabel: t("Bảo dưỡng ô tô", "Auto Service", "自動車整備", "자동차 정비"),
  heroHeadline: t("Biết xe cần làm gì trước khi đặt lịch", "Know what your car needs before booking", "予約前に整備内容を確認", "예약 전에 필요한 정비를 확인하세요"),
  heroSubheadline: t("Chọn bảo dưỡng định kỳ, kiểm tra trước chuyến đi hoặc kiểm tra lỗi. Gửi dòng xe và số km để nhận lịch.", "Choose scheduled maintenance, a pre-trip check or diagnostics. Send your model and mileage to book.", "定期点検・旅行前点検・診断から選び、車種と走行距離をお知らせください。", "정기 정비, 출발 전 점검, 고장 진단 중 선택하고 차종과 주행거리를 알려 주세요."),
  primaryCta: t("Đặt lịch kiểm tra xe", "Book a vehicle check", "点検を予約", "차량 점검 예약"),
  showcaseTitle: t("Hạng mục bảo dưỡng", "Workshop services", "整備メニュー", "정비 항목"),
  offers: [
    { name: t("Bảo dưỡng định kỳ", "Scheduled maintenance", "定期メンテナンス", "정기 정비"), description: t("Kiểm tra các hạng mục theo mốc km của xe.", "Review maintenance items based on mileage.", "走行距離に応じた整備項目を確認。", "주행거리에 따른 정비 항목을 확인합니다."), detail: "75–120 phút", price: "Từ 890.000 ₫" },
    { name: t("Kiểm tra trước chuyến đi", "Pre-trip check", "出発前点検", "출발 전 점검"), description: t("Xem tình trạng lốp, đèn, ắc quy và dung dịch.", "Check tires, lights, battery and fluids.", "タイヤ・ライト・バッテリー・油脂類を点検。", "타이어, 조명, 배터리와 액류를 점검합니다."), detail: "45 phút", price: "350.000 ₫" },
    { name: t("Chẩn đoán lỗi", "Diagnostics", "故障診断", "고장 진단"), description: t("Ghi nhận triệu chứng và báo hạng mục sau kiểm tra.", "Review symptoms and report findings before repairs.", "症状を確認し修理前に結果を報告。", "증상을 확인하고 수리 전에 결과를 안내합니다."), detail: "Hẹn kỹ thuật", price: "Theo tình trạng" },
  ],
  features: [
    { icon: "Car", title: t("Thông tin xe", "Vehicle details", "車両情報", "차량 정보"), description: t("Chuẩn bị dòng xe, năm sản xuất và số km.", "Bring your model, model year and mileage.", "車種・年式・走行距離を確認してください。", "차종, 연식과 주행거리를 준비하세요.") },
    { icon: "FileText", title: t("Báo giá trước", "Upfront estimate", "事前見積もり", "사전 견적"), description: t("Duyệt hạng mục và phụ tùng trước khi thực hiện.", "Approve work and parts before repairs.", "作業前に内容と部品を承認。", "작업 전 항목과 부품을 확인하고 승인합니다.") },
    { icon: "Check", title: t("Phiếu bàn giao", "Service report", "作業報告", "정비 결과표"), description: t("Nhận danh sách đã kiểm tra và mốc bảo dưỡng kế tiếp.", "Get a checklist and the next service milestone.", "点検項目と次の整備時期をお知らせします。", "점검 목록과 다음 정비 시점을 안내합니다.") },
  ],
  faqs: [
    { question: t("Có phải thay phụ tùng ngay khi kiểm tra?", "Are parts replaced during a check?", "点検時に部品交換されますか？", "점검 중 부품이 바로 교체되나요?"), answer: t("Kỹ thuật viên gửi đề xuất và chi phí trước khi bạn quyết định.", "The technician shares the recommendation and cost for approval.", "承認前に作業の提案と費用をお知らせします。", "승인 전에 교체 제안과 비용을 안내합니다.") },
  ],
});
