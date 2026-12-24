import { localize as t } from '../../data/localized';
import { createIndustryTemplate } from '../shared/industryTemplate';

export const template = createIndustryTemplate({
  id: "doto-smile-dental",
  brandName: "DoToSmile Dental",
  industry: "dental",
  designStyle: "service-local",
  defaultTheme: "light-clean",
  photo: "dental",
  accent: "#126b62",
  secondary: "#215c74",
  tags: ["Nha khoa", "Dental Clinic"],
  industryLabel: t("Nha khoa", "Dental Clinic", "歯科クリニック", "치과"),
  heroHeadline: t("Tìm dịch vụ nha khoa và khung giờ phù hợp", "Find the right dental visit", "歯科サービスと予約時間を確認", "맞는 치과 진료와 시간을 확인하세요"),
  heroSubheadline: t("Xem nhóm dịch vụ, thông tin cần mang theo và cách đặt lịch để phòng khám xác nhận.", "Review services, what to bring and how the clinic confirms a visit.", "サービス・持ち物・予約の流れをご案内します。", "서비스와 준비물, 예약 확인 절차를 확인하세요."),
  primaryCta: t("Hỏi lịch khám", "Ask about an appointment", "予約を問い合わせ", "진료 일정 문의"),
  showcaseTitle: t("Dịch vụ nha khoa", "Dental services", "歯科サービス", "치과 서비스"),
  offers: [
    { name: t("Khám tổng quát", "General checkup", "一般歯科検診", "일반 검진"), description: t("Trao đổi lý do đến khám và kiểm tra ban đầu.", "Discuss your reason for visiting and receive an initial exam.", "来院理由を相談し初回検診を受けます。", "방문 이유를 상담하고 초기 검진을 받습니다."), detail: "Lịch hẹn 30 phút", price: "200.000 ₫" },
    { name: t("Vệ sinh răng", "Cleaning", "クリーニング", "스케일링"), description: t("Xem phạm vi vệ sinh và chi phí trước khi thực hiện.", "Review the scope and cost before cleaning.", "処置前に内容と費用を確認します。", "진행 전에 범위와 비용을 확인합니다."), detail: "Lịch hẹn 45 phút", price: "Từ 350.000 ₫" },
    { name: t("Tư vấn chỉnh nha", "Orthodontic consultation", "矯正相談", "교정 상담"), description: t("Tìm hiểu quy trình tư vấn và lịch theo dõi.", "Learn what the consultation and follow-up involve.", "相談と経過観察の流れを確認。", "상담과 추후 일정의 흐름을 확인합니다."), detail: "Hẹn riêng", price: "Theo tư vấn" },
  ],
  features: [
    { icon: "Clock", title: t("Chọn loại lịch", "Choose a visit", "予約の種類", "예약 유형"), description: t("Chọn dịch vụ và khung giờ mong muốn.", "Choose a service and a preferred time.", "サービスと希望時間を選びます。", "서비스와 선호 시간을 선택합니다.") },
    { icon: "Check", title: t("Xác nhận trước", "Confirm first", "事前確認", "사전 확인"), description: t("Phòng khám xác nhận lại lịch trước khi đến.", "The clinic confirms the appointment before you arrive.", "来院前にクリニックから予約を確認します。", "방문 전에 치과에서 예약을 확인합니다.") },
    { icon: "FileText", title: t("Chuẩn bị hồ sơ", "Prepare records", "資料の準備", "기록 준비"), description: t("Có thể mang theo ảnh chụp hoặc hồ sơ nha khoa đã có.", "Bring any existing dental records or scans.", "既存の歯科記録や画像があれば持参してください。", "기존 치과 기록이나 사진이 있으면 가져오세요.") },
  ],
  faqs: [
    { question: t("Lịch gửi đi đã được xác nhận chưa?", "Is a requested appointment confirmed?", "希望日を送った時点で予約確定ですか？", "요청한 일정은 바로 확정되나요?"), answer: t("Lịch hẹn có hiệu lực khi bạn nhận được xác nhận từ phòng khám.", "The appointment is set once the clinic confirms it.", "クリニックから確認が届くと予約確定です。", "치과에서 확인을 받으면 예약이 확정됩니다.") },
  ],
});
