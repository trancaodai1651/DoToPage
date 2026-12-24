import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-bio-links", brandName: "DoToBio Links", industry: "personal-brand",
  designStyle: "creator-links", defaultTheme: "paper-warm", accentHex: "#975042", secondaryHex: '#496457',
  collection: "personal", tags: ["Nhà sáng tạo nội dung đời sống","Lifestyle content creator","Hồ sơ cá nhân","Mạng xã hội"],
  heroHeadline: t("Nhà sáng tạo nội dung đời sống", "Lifestyle content creator", "ライフスタイルクリエイター", "라이프스타일 크리에이터"),
  heroSubheadline: t("Mình chia sẻ góc làm việc, thói quen và những món đồ dùng mỗi ngày. Tìm các kênh của mình và xem những chủ đề gần đây.", "I share desk setups, everyday routines and useful finds. Find my channels and recent topics.", "仕事机や日常の工夫を紹介しています。SNSと最近の企画をご覧ください。", "작업 공간과 일상의 팁을 공유합니다. 소셜 채널과 최근 콘텐츠를 확인하세요."),
}, {
  variant: "link-hub",
  name: "Linh An",
  handle: "@linhan.demo",
  portrait: "creator-portrait",
  facts: [],
  itemsTitle: t("Chủ đề mình chia sẻ", "What I share", "発信テーマ", "공유 주제"),
  socials: [socials.tiktok, socials.instagram, socials.facebook, socials.email],
  items: [
    {
      title: t("Góc làm việc nhỏ", "Small desk setups", "コンパクトなデスク", "작은 작업 공간"), meta: t("Lối sống", "Lifestyle", "Lifestyle", "Lifestyle"),
      description: t("Không gian 1 m², cách bố trí và giữ bàn gọn.", "A one-square-metre desk setup and the habits that keep it tidy.", "A one-square-metre desk setup and the habits that keep it tidy.", "A one-square-metre desk setup and the habits that keep it tidy."), photo: "planner",
    },
    {
      title: t("Nhịp sống cuối tuần", "Weekend routines", "週末の過ごし方", "주말 루틴"), meta: t("Nhật ký", "Journal", "Journal", "Journal"),
      description: t("Quán cà phê, đi bộ cuối tuần và cách chuẩn bị một tuần mới.", "Coffee, weekend walks and a reset for the week ahead.", "Coffee, weekend walks and a reset for the week ahead.", "Coffee, weekend walks and a reset for the week ahead."), photo: "cafe",
    },
    {
      title: t("Đồ dùng đáng cân nhắc", "Useful everyday finds", "毎日使える道具", "유용한 일상용품"), meta: t("Gợi ý", "Picks", "Picks", "Picks"),
      description: t("Những món đồ ưu tiên tính tiện dụng cho căn hộ nhỏ.", "Practical items for a small apartment.", "Practical items for a small apartment.", "Practical items for a small apartment."), photo: "containers",
    },
  ],
});
