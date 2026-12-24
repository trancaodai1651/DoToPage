import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-lens-portfolio", brandName: "DoToLens Portfolio", industry: "agency",
  designStyle: "studio-portfolio", defaultTheme: "paper-warm", accentHex: "#653b31", secondaryHex: '#496457',
  collection: "portfolio", tags: ["Nhiếp ảnh thương hiệu & phong cảnh","Brand and landscape photographer","Portfolio"],
  heroHeadline: t("Nhiếp ảnh thương hiệu & phong cảnh", "Brand and landscape photographer", "ブランド・風景写真家", "브랜드·풍경 사진가"),
  heroSubheadline: t("Portfolio theo bộ ảnh, ghi rõ vai trò và phạm vi từ lên ý tưởng đến hậu kỳ.", "A portfolio of photo series with a clear role and scope from planning to editing.", "企画から編集まで担当範囲を掲載した写真作品集です。", "기획부터 편집까지 역할과 범위를 보여주는 사진 포트폴리오입니다."),
}, {
  variant: "photo-grid",
  name: "Thảo Nguyên",
  handle: "@thaonguyen.photo",
  portrait: "photographer-portrait",
  facts: [],
  itemsTitle: t("Bộ ảnh chọn lọc", "Selected photo series", "写真作品", "선별 사진 시리즈"),
  socials: [socials.instagram, socials.email],
  items: [
    {
      title: t("Bờ biển lúc chạng vạng", "Coast at blue hour", "薄暮の海岸", "해질녘 해안"), meta: t("Phong cảnh · Photo essay", "Landscape · Photo essay", "Landscape · Photo essay", "Landscape · Photo essay"),
      description: t("Lên khung theo cung đường, thử điểm nhìn và chọn bộ ảnh tối giản cho câu chuyện địa điểm.", "Planned viewpoints along the coast and selected a concise location story.", "Planned viewpoints along the coast and selected a concise location story.", "Planned viewpoints along the coast and selected a concise location story."), photo: "coast-project",
    },
    {
      title: t("Chất liệu trên bàn chụp", "Materials on set", "撮影セットの素材", "촬영 세트의 소재"), meta: t("Sản phẩm · Studio", "Products · Studio", "Products · Studio", "Products · Studio"),
      description: t("Bố trí ánh sáng, chỉnh sắc độ vật liệu và bàn giao ảnh theo tỷ lệ trang sản phẩm.", "Styled light, matched material tones and delivered storefront crops.", "Styled light, matched material tones and delivered storefront crops.", "Styled light, matched material tones and delivered storefront crops."), photo: "brand-project",
    },
    {
      title: t("Không gian có ánh sáng tự nhiên", "Spaces in natural light", "自然光の空間", "자연광 공간"), meta: t("Nội thất · Editorial", "Interiors · Editorial", "Interiors · Editorial", "Interiors · Editorial"),
      description: t("Ghi lại không gian theo lối di chuyển từ cửa vào đến khu vực chính.", "Photographed the space along the visitor's path from entrance to interior.", "Photographed the space along the visitor's path from entrance to interior.", "Photographed the space along the visitor's path from entrance to interior."), photo: "interior-project",
    },
  ],
});
