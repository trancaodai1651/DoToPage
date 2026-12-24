import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-brand-design", brandName: "DoToBrand Design", industry: "agency",
  designStyle: "luxury-serif", defaultTheme: "paper-warm", accentHex: "#77432e", secondaryHex: '#496457',
  collection: "portfolio", tags: ["Thiết kế nhận diện & bao bì","Brand identity and packaging design","Portfolio"],
  heroHeadline: t("Thiết kế nhận diện & bao bì", "Brand identity and packaging design", "ブランド・パッケージデザイン", "브랜드·패키지 디자인"),
  heroSubheadline: t("Portfolio kể lại từ brief, hệ thống màu và chữ đến tài liệu bàn giao cho đội vận hành.", "Portfolio cases follow the brief, visual system and final handoff to the operating team.", "要件・色と文字の設計・運用チームへの納品を紹介します。", "브리프부터 시각 시스템, 운영팀 인수인계까지 보여줍니다."),
}, {
  variant: "editorial-projects",
  name: "Khánh Linh",
  intro: "brand-project",
  facts: [],
  itemsTitle: t("Case study nhận diện", "Identity case studies", "ブランド制作事例", "브랜드 사례"),
  socials: [socials.instagram, socials.linkedin, socials.email],
  items: [
    {
      title: t("Nhận diện cho dòng chăm sóc cá nhân", "Personal care identity", "ケア用品のブランド設計", "퍼스널 케어 아이덴티티"), meta: t("Bao bì · Art direction", "Packaging · Art direction", "Packaging · Art direction", "Packaging · Art direction"),
      description: t("Xây quy tắc màu và phân cấp chữ để gia đình sản phẩm dễ phân biệt.", "Created color and type rules to distinguish products in the family.", "Created color and type rules to distinguish products in the family.", "Created color and type rules to distinguish products in the family."), photo: "brand-project",
    },
    {
      title: t("Bộ hình ra mắt sản phẩm", "Launch image system", "新商品ローンチ画像", "제품 출시 이미지 시스템"), meta: t("Social · Thương mại", "Social · Commerce", "Social · Commerce", "Social · Commerce"),
      description: t("Chuyển hệ đồ họa sang ảnh vuông, banner và ảnh dẫn vào gian hàng.", "Adapted visual assets for square images, banners and store entry points.", "Adapted visual assets for square images, banners and store entry points.", "Adapted visual assets for square images, banners and store entry points."), photo: "serum",
    },
  ],
});
