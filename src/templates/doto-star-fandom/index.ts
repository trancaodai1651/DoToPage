import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference, sampleSchedule } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-star-fandom', brandName: "DoToStar LED", industry: 'dooh-media',
  designStyle: 'cinematic', defaultTheme: 'dark-obsidian', accentHex: '#f388b1', secondaryHex: '#426970',
  tags: ["fandom","sinh nhật idol","phát hành MV"],
  heroHeadline: t("Hẹn nhau dưới màn hình sinh nhật", "Meet under the birthday screen", "誕生日スクリーンの下で会おう", "생일 전광판 아래서 만나요"),
  heroSubheadline: t("Một ngày chiếu do fan cùng góp sức, từ duyệt video đến album kỷ niệm.", "A fan-funded screening, from video approval to the final photo album.", "ファン共同企画の上映を、映像承認から記念アルバムまで案内します。", "영상 승인부터 기념 앨범까지 팬이 함께 만드는 상영입니다."),
}, {
  variant: 'fan-birthday',
  intro: 'fan-checkin',
  facts: [],
  itemsTitle: t("Nhật ký dự án sinh nhật", "Birthday project diary", "誕生日企画の記録", "생일 프로젝트 기록"),
  itemsDisplay: 'timeline', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.instagram, socials.email],
  source: circleReference(20),
  note: sampleSchedule,
  items: [
    {
      title: t("Chốt clip 15 giây", "Lock the 15-second edit", "15秒映像を確定", "15초 영상 확정"), meta: t("T−7", "T−7", "T−7", "T−7"),
      description: t("Duyệt ảnh được phép dùng, lời chúc và vùng chữ an toàn trên màn.", "Approve licensed images, the greeting and the on-screen safe area.", "使用許可のある画像、メッセージ、文字の安全領域を確認します。", "사용 허가 이미지, 축하 문구, 화면 안전 영역을 확인합니다."),
    },
    {
      title: t("Chiếu và chụp ảnh nhóm", "Screening and group photo", "上映・集合写真", "상영 및 단체 사진"), meta: t("T0 · 18:30", "T0 · 18:30", "T0 · 18:30", "T0 · 18:30"),
      description: t("Đăng điểm hẹn và vị trí chờ tên hiệu ứng cuối clip để mọi người chụp cùng lúc.", "Post a meeting point and use the final frame to cue the group photo.", "集合場所を公開し、映像の最後に合わせて撮影します。", "집결 장소를 안내하고 영상 마지막 장면에 맞춰 촬영합니다."),
      photo: 'intersection-led',
    },
    {
      title: t("Công bố album kỷ niệm", "Publish the fan album", "記念アルバムを公開", "기념 앨범 공개"), meta: t("T+2", "T+2", "T+2", "T+2"),
      description: t("Gom ảnh toàn cảnh và clip ghi hình. Xin đồng ý trước khi đăng ảnh nhận diện thành viên.", "Collect wide shots and clips. Ask before publishing identifiable fan photos.", "全景と映像を集め、人物が分かる写真の掲載には同意を得ます。", "전경 사진과 영상을 모으고 인물이 식별되는 사진은 동의를 받은 뒤 게시합니다."),
    },
  ],
}, campaign);
