import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference, sampleSchedule } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-fan-night', brandName: "DoToFan Night", industry: 'dooh-media',
  designStyle: 'dark-futuristic', defaultTheme: 'dark-obsidian', accentHex: '#b498ec', secondaryHex: '#426970',
  tags: ["fancon","fan meeting","lịch chiếu"],
  heroHeadline: t("Fancon về đêm", "Fancon after dark", "夜のファンコン", "밤의 팬콘"),
  heroSubheadline: t("Lịch trong ngày cho khán giả đi fancon, từ tập trung trước giờ mở cửa đến xem video kết thúc.", "A fancon day schedule from the pre-door meetup to the closing video.", "開場前の集合からエンディング映像までのファンコン案内。", "입장 전 집결부터 종료 영상까지 팬콘 하루 일정입니다."),
}, {
  variant: 'media-night',
  intro: 'fan-event',
  facts: [],
  itemsTitle: t("Chương trình tối nay", "Tonight’s program", "今夜のプログラム", "오늘 밤 프로그램"),
  itemsDisplay: 'timeline', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.instagram, socials.email],
  source: circleReference(20),
  note: sampleSchedule,
  items: [
    {
      title: t("Tập trung trước giờ mở cửa", "Meet before doors open", "開場前に集合", "입장 전 집결"), meta: t("17:45", "17:45", "17:45", "17:45"),
      description: t("Đi theo biển hướng dẫn của địa điểm. Ngắt hàng chờ check-in khi lối đi đông.", "Follow venue signage and pause the photo line if walkways get crowded.", "会場案内に従い、通路が混雑したら撮影列を一時停止します。", "현장 안내를 따르고 통로가 혼잡하면 촬영 줄을 잠시 멈춥니다."),
    },
    {
      title: t("Chiếu video chào khán giả", "Screen the welcome video", "歓迎映像を上映", "환영 영상 상영"), meta: t("18:30", "18:30", "18:30", "18:30"),
      description: t("Hiển thị phụ đề trên màn và thông báo nhóm quản lý fan trực tại sảnh.", "Show subtitles on screen and identify the fan team at the lobby.", "字幕を表示し、ロビーのファン運営担当を案内します。", "화면에 자막을 띄우고 로비 담당 팬 스태프를 안내합니다."),
      photo: 'premiere-led',
    },
    {
      title: t("Ghi lại lời chúc cuối chương trình", "Record closing greetings", "終了時のメッセージを撮影", "마무리 인사 기록"), meta: t("20:45", "20:45", "20:45", "20:45"),
      description: t("Hướng dẫn gửi video ngang sau sự kiện và xin phép trước khi công khai hình ảnh.", "Explain how to submit landscape clips and request consent before publishing.", "横型動画の提出方法を案内し、公開前に同意を得ます。", "가로 영상 제출 방법을 안내하고 공개 전 동의를 받습니다."),
    },
  ],
}, campaign);
