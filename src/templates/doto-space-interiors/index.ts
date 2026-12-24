import { localize as t } from '../../data/localized';
import { createIndustryTemplate } from '../shared/industryTemplate';

export const template = createIndustryTemplate({
  id: "doto-space-interiors",
  brandName: "DoToSpace Interiors",
  industry: "interior-design",
  designStyle: "studio-portfolio",
  defaultTheme: "paper-warm",
  photo: "interior",
  accent: "#6d4731",
  secondary: "#3f573f",
  tags: ["Kiến trúc & nội thất", "Architecture & Interiors"],
  industryLabel: t("Kiến trúc & nội thất", "Architecture & Interiors", "建築・インテリア", "건축·인테리어"),
  heroHeadline: t("Không gian sống bắt đầu từ cách bạn sử dụng nó", "Design starts with how you live", "暮らし方から考える空間設計", "생활 방식에서 시작하는 공간 설계"),
  heroSubheadline: t("Xem mẫu căn hộ, nhà phố và mặt bằng thương mại theo diện tích, phạm vi thiết kế và vật liệu.", "Explore apartment, townhouse and commercial projects by floor area, scope and materials.", "住宅・店舗の面積、設計範囲、素材を比較できます。", "아파트·주택·상업 공간을 면적, 설계 범위, 자재별로 비교하세요."),
  primaryCta: t("Gửi yêu cầu thiết kế", "Share your project", "設計を相談する", "설계 문의"),
  showcaseTitle: t("Dự án theo loại công trình", "Projects by property type", "用途別のプロジェクト", "공간별 프로젝트"),
  offers: [
    { name: t("Căn hộ", "Apartment", "集合住宅", "아파트"), description: t("Cải tạo căn hộ với bếp mở và tủ lưu trữ theo kích thước.", "Apartment renovation with open kitchen and fitted storage.", "オープンキッチンと造作収納のある改修。", "오픈형 주방과 맞춤 수납을 적용한 리모델링."), detail: "72 m²", price: "Từ 24.000.000 ₫" },
    { name: t("Nhà phố", "Townhouse", "タウンハウス", "타운하우스"), description: t("Tổ chức lại luồng đi lại, chiếu sáng và vật liệu cho ba tầng.", "Circulation, lighting and materials across three floors.", "3階の動線・照明・素材を計画。", "3개 층의 동선, 조명, 자재를 계획합니다."), detail: "180 m²", price: "Theo diện tích" },
    { name: t("Showroom nhỏ", "Small showroom", "小型ショールーム", "소형 쇼룸"), description: t("Bố trí trưng bày và ánh sáng theo hành trình khách mua.", "Displays and lighting planned around the customer journey.", "来店動線に合わせた展示と照明計画。", "방문 동선에 맞춘 전시와 조명 계획."), detail: "95 m²", price: "Theo bản vẽ" },
  ],
  features: [
    { icon: "Layout", title: t("Khảo sát hiện trạng", "Site survey", "現地調査", "현장 조사"), description: t("Kiểm tra mặt bằng, ánh sáng và nhu cầu sử dụng.", "Review the floor plan, daylight and daily needs.", "間取り・採光・用途を確認します。", "평면, 채광, 사용 요구를 확인합니다.") },
    { icon: "Layers", title: t("Mẫu vật liệu", "Material samples", "素材サンプル", "자재 샘플"), description: t("Duyệt vật liệu và màu trước khi chốt bản vẽ.", "Review materials and colors before approving drawings.", "図面確定前に素材と色を確認します。", "도면 확정 전에 자재와 색상을 확인합니다.") },
    { icon: "FileText", title: t("Hồ sơ bàn giao", "Design deliverables", "設計成果物", "설계 산출물"), description: t("Phối cảnh, mặt bằng và danh mục vật liệu theo phạm vi.", "Renderings, plans and material schedules by scope.", "範囲に応じて図面・パース・素材表を用意。", "범위에 맞춰 도면, 시안, 자재 목록을 제공합니다.") },
  ],
  faqs: [
    { question: t("Cần chuẩn bị gì?", "What should I prepare?", "相談に何が必要ですか？", "무엇을 준비해야 하나요?"), answer: t("Gửi mặt bằng, ảnh hiện trạng, địa điểm và ngân sách dự kiến.", "Send a floor plan, current photos, location and budget.", "間取り・現況写真・所在地・予算をお送りください。", "평면도, 현장 사진, 위치와 예산을 보내 주세요.") },
  ],
});
