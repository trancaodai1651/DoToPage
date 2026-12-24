import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference, sampleSchedule } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-fan-checkin', brandName: "DoToFan Check-in", industry: 'dooh-media',
  designStyle: 'community-impact', defaultTheme: 'soft-clay', accentHex: '#944b68', secondaryHex: '#426970',
  tags: ["check-in fandom","hướng dẫn hiện trường","album cộng đồng"],
  heroHeadline: t("Tìm đúng điểm chụp, gửi ảnh đúng nơi", "Find the photo spot and share your shot", "撮影場所を見つけて写真を送ろう", "인증 장소를 찾고 사진을 공유하세요"),
  heroSubheadline: t("Trang ưu tiên điện thoại cho người đến xem LED, có điểm hẹn, khung giờ và cách gửi ảnh cộng đồng.", "A mobile-first LED visit guide with a meeting point, time window and photo submission instructions.", "LEDを見に行く人向けのモバイル案内。集合場所、時間、写真の送り方を掲載します。", "LED를 보러 오는 팬을 위한 모바일 안내로 집결지, 시간, 사진 제출 방법을 제공합니다."),
}, {
  variant: 'fan-checkin',
  intro: 'fan-checkin',
  facts: [],
  itemsTitle: t("Hai kiểu ảnh cho album", "Two shots for the album", "アルバム用の二種類の写真", "앨범에 담을 두 가지 사진"),
  itemsDisplay: 'cards', sectionOrder: ["steps","items","links"],
  primarySection: 'steps',
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(21),
  note: sampleSchedule,
  items: [
    {
      title: t("Ảnh toàn cảnh có màn LED", "Wide shot with the LED screen", "LEDを入れた全景", "LED 화면이 담긴 전경"), meta: t("16:50–17:10", "16:50–17:10", "16:50–17:10", "16:50–17:10"),
      description: t("Đứng tại khu vực được phép và để thấy tên điểm trong khung hình.", "Use the permitted area and keep the site name in the frame.", "許可された場所から施設名を入れて撮影します。", "허용된 장소에서 위치 이름이 보이도록 촬영합니다."),
      photo: 'intersection-led',
    },
    {
      title: t("Ảnh nhóm ở góc hẹn", "Group photo at the meeting spot", "集合場所での記念写真", "집결지 단체 사진"), meta: t("17:10–17:25", "17:10–17:25", "17:10–17:25", "17:10–17:25"),
      description: t("Chụp ngang để dễ ghép album. Hỏi trước khi gửi ảnh có người khác.", "Shoot in landscape for the album. Ask before submitting photos of others.", "アルバム用に横向きで撮影し、他の人が写る場合は同意を取ります。", "앨범에 맞게 가로로 찍고 다른 사람이 나온 사진은 동의를 구한 뒤 제출합니다."),
      photo: 'fan-checkin',
    },
  ],
  stepsTitle: t("Hướng dẫn đến điểm hẹn", "Getting to the meeting point", "集合場所への案内", "집결지 안내"),
  steps: [
    {
      title: t("Lối vào phía sảnh đông", "Enter through the east lobby", "東ロビーから入場", "동쪽 로비로 입장"),
      description: t("Tìm bàn hỗ trợ ở sảnh. Khi đông người, làm theo chỉ dẫn tại chỗ.", "Find the helper desk in the lobby. Follow on-site instructions when crowded.", "ロビーの案内デスクへ。混雑時は現地案内に従ってください。", "로비의 안내 데스크를 찾고 혼잡하면 현장 안내를 따르세요."),
    },
    {
      title: t("Gửi ảnh sau khi chiếu", "Send photos after the screening", "上映後に写真を送る", "상영 후 사진 보내기"),
      description: t("Gửi ảnh và tên hiển thị qua kênh cộng đồng đã công bố.", "Send photos and your display name through the announced community channel.", "公開済みのコミュニティ窓口へ写真と表示名を送ります。", "공지된 커뮤니티 채널로 사진과 표시 이름을 보냅니다."),
    },
  ],
}, campaign);
