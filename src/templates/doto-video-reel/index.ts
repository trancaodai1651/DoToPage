import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-video-reel", brandName: "DoToReel Portfolio", industry: "media-creator",
  designStyle: "cinematic", defaultTheme: "dark-obsidian", accentHex: "#7eb8ed", secondaryHex: '#496457',
  collection: "portfolio", tags: ["Dựng video & hậu kỳ thương hiệu","Video editing and brand post-production","Portfolio"],
  heroHeadline: t("Dựng video & hậu kỳ thương hiệu", "Video editing and brand post-production", "映像編集・ブランド映像", "영상 편집·브랜드 후반 작업"),
  heroSubheadline: t("Xem các dự án theo tỷ lệ khung hình, thời lượng, vai trò và đầu ra bàn giao.", "See projects by aspect ratio, duration, role and deliverables.", "比率・尺・担当・納品形式で作品をご覧ください。", "비율, 길이, 역할과 산출물별로 프로젝트를 확인하세요."),
}, {
  variant: "work-reel",
  name: "Quang Huy",
  intro: "video-project",
  facts: [],
  itemsTitle: t("Dự án video", "Video projects", "映像作品", "영상 프로젝트"),
  socials: [socials.youtube, socials.tiktok, socials.email],
  items: [
    {
      title: t("Teaser ra mắt bộ sưu tập", "Collection launch teaser", "新作ティーザー", "컬렉션 출시 티저"), meta: t("16:9 · 45s", "16:9 · 45s", "16:9 · 45s", "16:9 · 45s"),
      description: t("Dựng nhịp hình, chỉnh màu và bàn giao ba phiên bản cắt cho chiến dịch.", "Edited pacing, graded footage and delivered three campaign cutdowns.", "Edited pacing, graded footage and delivered three campaign cutdowns.", "Edited pacing, graded footage and delivered three campaign cutdowns."), photo: "video-project",
    },
    {
      title: t("Chuỗi video dọc không gian", "Vertical space series", "空間紹介の縦型シリーズ", "공간 세로 영상 시리즈"), meta: t("9:16 · 60s", "9:16 · 60s", "9:16 · 60s", "9:16 · 60s"),
      description: t("Đặt điểm giữ người xem sớm, chừa vùng an toàn cho phụ đề và nút nền tảng.", "Set an early visual hook and reserved space for captions and platform UI.", "Set an early visual hook and reserved space for captions and platform UI.", "Set an early visual hook and reserved space for captions and platform UI."), photo: "interior-project",
    },
  ],
});
