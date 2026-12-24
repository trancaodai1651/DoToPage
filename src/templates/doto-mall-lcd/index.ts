import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-mall-lcd', brandName: "DoToMall LCD", industry: 'dooh-media',
  designStyle: 'bento-modern', defaultTheme: 'light-clean', accentHex: '#1d7562', secondaryHex: '#426970',
  tags: ["LCD","trung tâm thương mại","điểm mua sắm"],
  heroHeadline: t("Đúng màn hình tại đúng điểm mua", "The right display at the point of purchase", "購買動線に合うディスプレイ", "구매 동선에 맞는 화면"),
  heroSubheadline: t("Chọn vị trí LCD theo lối khách đi từ cửa vào, thang máy đến khu ăn uống.", "Compare LCD locations from the entrance to the lifts and food court.", "入口、エレベーター、フードコートのLCDを比較します。", "입구부터 엘리베이터, 푸드코트까지 LCD 위치를 비교합니다."),
}, {
  variant: 'venue-directory',
  intro: 'mall-lcd',
  facts: [],
  itemsTitle: t("Danh mục vị trí trong trung tâm", "Indoor placement directory", "館内設置場所一覧", "시설 내 설치 위치 목록"),
  itemsDisplay: 'cards', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(10),
  note: t("Vị trí và giờ phát là ví dụ để lập kế hoạch.", "Placements and slots are planning examples.", "設置場所と放映時間は計画例です。", "설치 위치와 송출 시간은 계획 예시입니다."),
  items: [
    {
      title: t("Cửa vào · dẫn về gian hàng", "Entrance · guide shoppers", "入口・店舗に誘導", "입구 · 매장 안내"), meta: t("09:30–11:30", "09:30–11:30", "09:30–11:30", "09:30–11:30"),
      description: t("Ưu tiên tầng và mã gian hàng để khách xem được khi đang đi.", "Lead with floor and store number so visitors can read in motion.", "歩きながら読めるように階と店舗番号を大きく表示します。", "이동 중에도 볼 수 있도록 층과 매장 번호를 먼저 표시합니다."),
      photo: 'mall-lcd',
      facts: [
        { label: t("Tệp video", "Creative", "素材", "소재"), value: t("9:16", "9:16", "9:16", "9:16") },
      ],
    },
    {
      title: t("Sảnh thang máy · thời gian chờ", "Lift lobby · dwell time", "エレベーター前・待ち時間", "엘리베이터 로비 · 대기 시간"), meta: t("11:30–13:30", "11:30–13:30", "11:30–13:30", "11:30–13:30"),
      description: t("Dùng vòng video ngắn, phụ đề và một ưu đãi có điều kiện rõ.", "Use short loops, captions and a clearly qualified offer.", "短いループ、字幕、条件が明確な特典を使います。", "짧은 반복 영상, 자막, 조건이 명확한 혜택을 사용합니다."),
      photo: 'mall-lcd',
      facts: [
        { label: t("Âm thanh", "Audio", "音声", "오디오"), value: t("Tắt", "Muted", "消音", "무음") },
      ],
    },
    {
      title: t("Khu ăn uống · nhắc lại ưu đãi", "Food court · repeat the offer", "フードコート・特典を再表示", "푸드코트 · 혜택 재안내"), meta: t("17:30–20:00", "17:30–20:00", "17:30–20:00", "17:30–20:00"),
      description: t("Đặt lời nhắc ngắn về quầy đổi quà trong khung chiều tối.", "Show a brief reward pickup reminder during the evening window.", "夕方の枠で特典引き換え場所を短く案内します。", "저녁 시간에 사은품 수령 장소를 짧게 안내합니다."),
      photo: 'premiere-led',
      facts: [
        { label: t("Nội dung chính", "Main message", "主な内容", "주요 내용"), value: t("Điểm đổi quà", "Pickup point", "引換場所", "수령 장소") },
      ],
    },
  ],
}, campaign);
