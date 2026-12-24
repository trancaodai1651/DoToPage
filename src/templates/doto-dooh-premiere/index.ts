import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference, sampleSchedule } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-dooh-premiere', brandName: "DoToPremiere", industry: 'dooh-media',
  designStyle: 'cinematic', defaultTheme: 'ocean-depth', accentHex: '#efac69', secondaryHex: '#426970',
  tags: ["ra mắt phim","ra mắt MV","concert"],
  heroHeadline: t("Từ teaser đến đêm công chiếu", "From teaser to premiere night", "予告から公開の夜まで", "예고부터 첫 공개의 밤까지"),
  heroSubheadline: t("Một lịch OOH ba mốc cho phim, MV hoặc concert có thời điểm công bố cố định.", "A three-beat OOH schedule for a film, music video or concert with a fixed release time.", "映画、MV、コンサートの公開日時に合わせた三段階の屋外広告計画です。", "공개 시간이 정해진 영화, 뮤직비디오, 콘서트를 위한 세 단계 OOH 일정입니다."),
}, {
  variant: 'launch-sequence',
  intro: 'premiere-led',
  facts: [],
  itemsTitle: t("Ba mốc của chiến dịch ra mắt", "Three release milestones", "公開までの三段階", "공개 캠페인의 세 단계"),
  itemsDisplay: 'timeline', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(20),
  note: sampleSchedule,
  items: [
    {
      title: t("Công bố teaser không tiết lộ nội dung", "Release a spoiler-free teaser", "ネタバレなしの予告を公開", "스포일러 없는 예고 공개"), meta: t("T−5", "T−5", "T−5", "T−5"),
      description: t("Màn ngoài trời dùng tên dự án, ngày ra mắt và một khung hình đã được duyệt.", "Outdoor screens carry the title, release date and one approved frame.", "屋外画面には作品名、公開日、承認済み画像を載せます。", "옥외 화면에는 제목, 공개일, 승인된 이미지 한 장을 사용합니다."),
    },
    {
      title: t("Đổi video ngay giờ công bố", "Switch creative at release", "公開時刻に素材を切り替え", "공개 시간에 소재 교체"), meta: t("T0 · 19:30", "T0 · 19:30", "T0 · 19:30", "T0 · 19:30"),
      description: t("Chuẩn bị sẵn phiên bản cho LED ngang và LCD đứng. Chốt người xác nhận giờ đổi.", "Prepare versions for horizontal LED and vertical LCD. Assign someone to verify the switch.", "横型LEDと縦型LCD用を用意し、切り替え確認の担当を決めます。", "가로 LED와 세로 LCD 버전을 준비하고 교체 시간 확인 담당을 정합니다."),
      photo: 'premiere-led',
    },
    {
      title: t("Gửi recap cho đối tác phát hành", "Deliver the distributor recap", "配給先に報告を共有", "배급 파트너에 요약 전달"), meta: t("T+1", "T+1", "T+1", "T+1"),
      description: t("Bàn giao clip tại màn, ảnh toàn cảnh và ghi chú về các khung giờ đã chạy.", "Deliver screen clips, wide shots and a record of the slots aired.", "放映動画、全景写真、実施枠の記録を納品します。", "화면 영상, 전경 사진, 실제 송출 시간 기록을 전달합니다."),
    },
  ],
}, campaign);
