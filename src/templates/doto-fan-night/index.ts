import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: "doto-fan-night", brandName: "DoToFan Night", industry: "dooh-media",
  designStyle: "dark-futuristic", defaultTheme: "dark-obsidian", accentHex: "#bb9cff", secondaryHex: '#496457',
  tags: ["Một đêm dành cho fandom","A night for the fandom","LED","Fandom","DOOH"],
  heroHeadline: t("Một đêm dành cho fandom", "A night for the fandom", "ファンダムのための夜", "팬덤을 위한 밤"),
  heroSubheadline: t("Một trang chiến dịch theo mốc thời gian, có nội dung check-in, lịch chiếu và hướng dẫn gửi ảnh cho fan project.", "A campaign timeline with check-in information, screening slots and photo submissions.", "上映時間・チェックイン・写真投稿を案内するファン企画ページです。", "상영 일정, 인증과 사진 제출을 안내하는 팬 프로젝트 페이지입니다."),
}, {
  variant: "media-night",
  intro: "fan-event",
  facts: [],
  itemsTitle: t("Hoạt động trong ngày", "Event-day activities", "当日の企画", "당일 활동"),
  socials: [socials.facebook, socials.instagram, socials.email],
  items: [
    {
      title: t("Chiếu video tổng hợp", "Fan video screening", "ファン動画上映", "팬 영상 상영"), meta: t("18:30 · LED", "18:30 · LED", "18:30 · LED", "18:30 · LED"),
      description: t("Hiển thị giờ chạy và lưu ý kiểm tra với ban tổ chức trước khi đến.", "Show the planned slot and advise checking for organizer updates.", "Show the planned slot and advise checking for organizer updates.", "Show the planned slot and advise checking for organizer updates."), photo: "city-led",
    },
    {
      title: t("Góc check-in & ghi lại kỷ niệm", "Check-in and event photos", "チェックイン・記念写真", "인증 및 기념 사진"), meta: t("19:00 · Check-in", "19:00 · Check-in", "19:00 · Check-in", "19:00 · Check-in"),
      description: t("Chỉ dẫn khu vực đứng chụp và cách gửi ảnh cho ban tổ chức.", "Show where to take photos and how to share them with organizers.", "Show where to take photos and how to share them with organizers.", "Show where to take photos and how to share them with organizers."), photo: "fan-event",
    },
  ],
});
