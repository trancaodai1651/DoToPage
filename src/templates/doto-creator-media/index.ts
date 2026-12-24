import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-creator-media", brandName: "DoToCreator Media", industry: "personal-brand",
  designStyle: "minimal-editorial", defaultTheme: "light-clean", accentHex: "#6d3e6b", secondaryHex: '#496457',
  collection: "personal", tags: ["Nhà sáng tạo UGC & video ngắn","UGC and short-form creator","Hồ sơ cá nhân","Mạng xã hội"],
  heroHeadline: t("Nhà sáng tạo UGC & video ngắn", "UGC and short-form creator", "UGC・ショート動画クリエイター", "UGC·숏폼 크리에이터"),
  heroSubheadline: t("Hồ sơ hợp tác dành cho nhãn hàng, gồm dạng video, thời lượng và các kênh đang hoạt động.", "A collaboration profile showing video formats, typical length and active channels.", "動画の形式、尺、SNSを紹介するブランド向けプロフィールです。", "영상 형식, 길이와 주요 채널을 보여주는 브랜드 협업 프로필입니다."),
}, {
  variant: "creator-split",
  name: "Linh An",
  handle: "@linhan.studio",
  portrait: "creator-portrait",
  facts: [],
  itemsTitle: t("Định dạng hợp tác", "Collaboration formats", "コラボ形式", "협업 형식"),
  socials: [socials.tiktok, socials.instagram, socials.youtube, socials.email],
  items: [
    {
      title: t("UGC giới thiệu sản phẩm", "Product introduction UGC", "商品紹介UGC", "상품 소개 UGC"), meta: t("30–45 giây", "30–45 seconds", "30–45 seconds", "30–45 seconds"),
      description: t("Kịch bản theo tình huống sử dụng, quay dọc và bàn giao bản có phụ đề.", "Usage-led vertical video with captions.", "Usage-led vertical video with captions.", "Usage-led vertical video with captions."), photo: "video-project",
    },
    {
      title: t("Ảnh cho trang sản phẩm", "Product-page photography", "商品ページ写真", "상품 페이지 촬영"), meta: t("6 ảnh", "6 photos", "6 photos", "6 photos"),
      description: t("Bộ hình đồng nhất ánh sáng gồm góc chính, chi tiết và ngữ cảnh sử dụng.", "Consistent hero, detail and lifestyle product images.", "Consistent hero, detail and lifestyle product images.", "Consistent hero, detail and lifestyle product images."), photo: "brand-project",
    },
    {
      title: t("Livestream giới thiệu bộ sưu tập", "Collection livestream", "新作ライブ配信", "컬렉션 라이브"), meta: t("45 phút", "45 minutes", "45 minutes", "45 minutes"),
      description: t("Bố cục nội dung có kịch bản câu hỏi và các mốc giới thiệu.", "A run of show with questions and collection milestones.", "A run of show with questions and collection milestones.", "A run of show with questions and collection milestones."), photo: "studio",
    },
  ],
});
