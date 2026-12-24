import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-dooh-stories', brandName: "DoToDOOH Stories", industry: 'dooh-media',
  designStyle: 'cinematic', defaultTheme: 'paper-warm', accentHex: '#2c7473', secondaryHex: '#426970',
  tags: ["case study","báo cáo chiến dịch","nghệ sĩ"],
  heroHeadline: t("Nhật ký hiện trường DOOH", "DOOH field notes", "DOOH現場の記録", "DOOH 현장 기록"),
  heroSubheadline: t("Hai ca minh họa giúp khách hình dung cách xử lý thay đổi tại hiện trường và bàn giao tư liệu.", "Two sample cases show how crews handle on-site changes and deliver the media record.", "現場変更への対応と素材の納品を二つの事例で紹介します。", "현장 변경 대응과 자료 전달을 두 가지 사례로 보여 줍니다."),
}, {
  variant: 'media-case',
  intro: 'media-proof',
  facts: [],
  itemsTitle: t("Hồ sơ dự án minh họa", "Illustrative project files", "事例資料（サンプル）", "프로젝트 사례 자료"),
  itemsDisplay: 'details', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.email],
  source: circleReference(21),
  items: [
    {
      title: t("Dời suất chiếu vì mưa", "Reschedule a slot after rain", "雨天で放映枠を変更", "우천으로 송출 시간 변경"), meta: t("01 · LED", "01 · LED", "01 · LED", "01 · LED"),
      description: t("Ca tối dời 45 phút. Nhóm gửi lịch cập nhật, quay trọn vòng phát ở khung mới và ghi thời gian thực vào báo cáo.", "The evening slot moved by 45 minutes. The team issued an update, filmed a complete loop and logged the actual time.", "夜の枠を45分変更。更新案内、全編撮影、実際の放映時刻を記録しました。", "저녁 편성을 45분 변경했습니다. 변경 공지 후 전체 영상을 촬영하고 실제 시간을 기록했습니다."),
      photo: 'intersection-led',
    },
    {
      title: t("Bàn giao ảnh nghệ sĩ check-in", "Deliver artist check-in photos", "出演者の記念写真を納品", "아티스트 인증 사진 전달"), meta: t("02 · Fandom", "02 · Fandom", "02 · Fandom", "02 · Fandom"),
      description: t("Danh sách bàn giao tách ảnh toàn cảnh, ảnh cận và ảnh dùng được trên kênh đối tác theo quyền đã xác nhận.", "The handoff separates wide shots, close-ups and images approved for partner channels.", "全景、アップ、提携先で掲載許可のある写真を分類して納品します。", "전경, 근접 사진, 제휴 채널 공개 허가 사진을 구분해 전달합니다."),
      photo: 'fan-checkin',
    },
  ],
}, campaign);
