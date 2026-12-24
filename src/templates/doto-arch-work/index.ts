import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-arch-work", brandName: "DoToArch Works", industry: "interior-design",
  designStyle: "studio-portfolio", defaultTheme: "paper-warm", accentHex: "#65513c", secondaryHex: '#496457',
  collection: "portfolio", tags: ["Kiến trúc & nội thất theo bối cảnh","Architecture and interiors in context","Portfolio"],
  heroHeadline: t("Kiến trúc & nội thất theo bối cảnh", "Architecture and interiors in context", "環境に合わせた建築と内装", "환경을 고려한 건축과 인테리어"),
  heroSubheadline: t("Dự án có loại công trình, diện tích, vai trò và cách giải quyết luồng sử dụng.", "Projects show property type, area, role and how each space is used.", "用途・面積・担当・空間の活用方法を紹介します。", "공간 유형, 면적, 역할과 동선 해결 방법을 보여줍니다."),
}, {
  variant: "editorial-projects",
  name: "Tuấn Nam",
  intro: "interior-project",
  facts: [],
  itemsTitle: t("Công trình chọn lọc", "Selected buildings and interiors", "建築・内装作品", "선별 건축·인테리어 작품"),
  socials: [socials.instagram, socials.email],
  items: [
    {
      title: t("Nhà phố đón nắng", "A townhouse for daylight", "光を採り入れる住宅", "채광을 고려한 주택"), meta: t("Nhà ở · 180 m²", "Housing · 180 m²", "Housing · 180 m²", "Housing · 180 m²"),
      description: t("Thiết kế mặt bằng, bổ sung khoảng rỗng để ánh sáng đến khu sinh hoạt giữa nhà.", "Designed the floor plan around a void that brings light into the living area.", "Designed the floor plan around a void that brings light into the living area.", "Designed the floor plan around a void that brings light into the living area."), photo: "interior-project",
    },
    {
      title: t("Showroom vật liệu", "Materials showroom", "素材のショールーム", "자재 쇼룸"), meta: t("Showroom · 95 m²", "Showroom · 95 m²", "Showroom · 95 m²", "Showroom · 95 m²"),
      description: t("Tổ chức vòng tham quan, lấy mẫu và trao đổi báo giá trên cùng mặt bằng.", "Planned a route for browsing, sampling and discussing quotes.", "Planned a route for browsing, sampling and discussing quotes.", "Planned a route for browsing, sampling and discussing quotes."), photo: "interior",
    },
  ],
});
