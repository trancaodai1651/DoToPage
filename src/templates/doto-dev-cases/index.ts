import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-dev-cases", brandName: "DoToDev Cases", industry: "agency",
  designStyle: "dark-futuristic", defaultTheme: "dark-obsidian", accentHex: "#83c4b0", secondaryHex: '#496457',
  collection: "portfolio", tags: ["Lập trình web & giao diện sản phẩm","Web developer and product engineer","Portfolio"],
  heroHeadline: t("Lập trình web & giao diện sản phẩm", "Web developer and product engineer", "Web開発・プロダクトエンジニア", "웹 개발·제품 엔지니어"),
  heroSubheadline: t("Mỗi case ghi lại bài toán, vai trò, lựa chọn kỹ thuật và cách kiểm thử trước khi bàn giao.", "Each case describes the problem, role, technical decisions and how the delivery was tested.", "課題・担当・技術上の判断・検証方法をまとめています。", "문제, 역할, 기술적 결정과 테스트 방법을 정리했습니다."),
}, {
  variant: "case-study",
  name: "Minh Khang",
  handle: "@khang.dev",
  portrait: "developer-portrait",
  facts: [],
  itemsTitle: t("Case study kỹ thuật", "Engineering case studies", "開発事例", "개발 사례"),
  socials: [socials.github, socials.linkedin, socials.email],
  items: [
    {
      title: t("Thư viện mẫu theo ngành", "Industry template library", "業種別テンプレート集", "업종별 템플릿 모음"), meta: t("React · TypeScript", "React · TypeScript", "React · TypeScript", "React · TypeScript"),
      description: t("Vai trò frontend. Xây bộ lọc có dấu và kiểm tra bố cục chia sẻ trên điện thoại.", "Frontend role. Implemented accent-aware search and checked the shared mobile layout.", "Frontend role. Implemented accent-aware search and checked the shared mobile layout.", "Frontend role. Implemented accent-aware search and checked the shared mobile layout."), photo: "video-project",
    },
    {
      title: t("Bảng danh mục sản phẩm", "Product listing dashboard", "商品一覧ダッシュボード", "상품 목록 대시보드"), meta: t("UI · Data", "UI · Data", "UI · Data", "UI · Data"),
      description: t("Nhóm trạng thái và lỗi tải để người quản trị nhận ra việc cần xử lý.", "Grouped states and load failures so managers could find pending actions.", "Grouped states and load failures so managers could find pending actions.", "Grouped states and load failures so managers could find pending actions."), photo: "brand-project",
    },
  ],
});
