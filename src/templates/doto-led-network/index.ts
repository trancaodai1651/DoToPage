import { localize as t } from '../../data/localized';
import { campaign } from './campaign';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';
import { circleReference, sampleSchedule } from '../shared/doohSource';

export default defineShowcaseTemplate({
  id: 'doto-led-network', brandName: "DoToLED Network", industry: 'dooh-media',
  designStyle: 'industrial-spec', defaultTheme: 'light-clean', accentHex: '#007d79', secondaryHex: '#426970',
  tags: ["LED outdoor","LED indoor","LCD"],
  heroHeadline: t("Chọn màn theo cách người ta nhìn", "Choose screens by how people see them", "視聴環境からスクリーンを選ぶ", "시청 환경으로 화면 선택"),
  heroSubheadline: t("Khoanh vùng theo cự ly, thời gian chờ và tỷ lệ video trước khi hỏi lịch phát.", "Shortlist by viewing distance, dwell time and video ratio before requesting slots.", "視聴距離、滞在時間、映像比率から放映候補を絞ります。", "시청 거리, 체류 시간, 화면 비율로 후보를 좁힙니다."),
}, {
  variant: 'media-network',
  intro: 'intersection-led',
  facts: [],
  itemsTitle: t("Ba môi trường hiển thị", "Three viewing environments", "三つの視聴環境", "세 가지 시청 환경"),
  itemsDisplay: 'rows', sectionOrder: ["items","steps","links"],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(9),
  note: sampleSchedule,
  items: [
    {
      title: t("Giao lộ · góc nhìn xa", "Junction · long sightline", "交差点・遠距離", "교차로 · 장거리 시야"), meta: t("LED Outdoor", "LED Outdoor", "LED Outdoor", "LED Outdoor"),
      description: t("Ưu tiên khung ngang, chữ lớn và thông điệp đọc được trong vài giây.", "Prioritize horizontal video, large type and a message readable in seconds.", "横型映像、大きな文字、一瞬で読める内容を優先します。", "가로 영상, 큰 글자, 몇 초 안에 읽을 수 있는 메시지를 우선합니다."),
      photo: 'intersection-led',
    },
    {
      title: t("Sảnh sự kiện · màn sân khấu", "Event hall · stage LED", "イベント会場・ステージLED", "행사장 · 무대 LED"), meta: t("LED Indoor", "LED Indoor", "LED Indoor", "LED Indoor"),
      description: t("Kiểm tra tỷ lệ sân khấu, khoảng cách ghế và màu sáng dưới đèn sự kiện.", "Check stage ratio, seating distance and brightness under event lighting.", "舞台の画面比率、客席までの距離、照明下の見え方を確認します。", "무대 화면 비율, 객석 거리, 행사 조명 아래 밝기를 확인합니다."),
      photo: 'premiere-led',
    },
    {
      title: t("Thang máy · thời gian chờ", "Lift lobby · dwell time", "エレベーターホール・待ち時間", "엘리베이터 로비 · 대기 시간"), meta: t("LCD", "LCD", "LCD", "LCD"),
      description: t("Dùng khung đứng với phụ đề và kiểm tra cách xem khi thiết bị tắt tiếng.", "Use vertical creative with subtitles and check that it works with audio muted.", "縦型映像に字幕を付け、消音状態で確認します。", "세로 영상에 자막을 넣고 음소거 상태에서 확인합니다."),
      photo: 'mall-lcd',
    },
  ],
}, campaign);
