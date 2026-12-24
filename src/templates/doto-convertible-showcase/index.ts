import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { circleReference, sampleSchedule } from '../shared/doohSource';
import { socials } from '../shared/showcaseFields';
import { campaign } from './campaign';

export default defineShowcaseTemplate({
  id: 'doto-convertible-showcase', brandName: "DoToConvertible Studio", industry: 'dooh-media',
  designStyle: 'luxury-serif', defaultTheme: 'paper-warm', accentHex: '#8e4151', secondaryHex: '#426970',
  tags: ["DoToConvertible Studio","Fandom","Roadshow","LED","CIRCLE M","Chiếc xe trở thành khung hình ra mắt"],
  heroHeadline: t("Chiếc xe trở thành khung hình ra mắt", "Make the car the launch frame", "車を主役にした発表ビジュアル", "자동차를 공개 장면의 주인공으로"),
  heroSubheadline: t("Portfolio roadshow xe mui trần cho chiến dịch thời trang, sản phẩm mới và nội dung thương hiệu. Mỗi buổi dựng theo bối cảnh, ánh sáng và đầu ra hình ảnh.", "A convertible roadshow portfolio for fashion, launches and branded content, organized around scenes, lighting and deliverables.", "ファッション、新製品、ブランド撮影向けのオープンカー事例を、場面と照明、素材別に紹介します。", "패션, 제품 공개, 브랜드 촬영을 위한 오픈카 사례를 장면, 조명, 결과물별로 소개합니다."),
}, {
  variant: 'car-lookbook', intro: 'car-portrait',
  facts: [],
  itemsTitle: t("Lookbook chiến dịch", "Campaign lookbook", "キャンペーンルックブック", "캠페인 룩북"),
  itemsDisplay: 'rows', sectionOrder: ['items', 'links'],
  socials: [socials.facebook, socials.zalo, socials.email],
  source: circleReference(13), note: sampleSchedule,
  items: [
    {
      title: t("Xuất hiện tại sảnh sự kiện", "Arrival at the event entrance", "会場入口への登場", "행사장 입구 등장"),
      description: t("Chọn vị trí đỗ được xác nhận, chụp khung có mặt tiền và cắt một bản đứng cho mạng xã hội.", "Choose an approved parking spot, frame the venue and crop a vertical social cut.", "許可された停車位置で外観を入れ、SNS向けの縦型も制作します。", "승인된 주차 지점에서 건물 입구를 담고 세로 소셜 영상도 제작합니다."),
      meta: t("Cảnh 01 · Mở đầu", "Scene 01 · Arrival", "場面01・登場", "장면 01 · 도착"),
      photo: 'car-portrait',
    },
    {
      title: t("Quay bộ ảnh tại sân trong", "Shoot the courtyard lookbook", "中庭でルック撮影", "안뜰 룩북 촬영"),
      description: t("Lưu một ảnh ngang toàn xe và vài góc cận có sản phẩm. Chốt danh sách ảnh trước giờ đổi ánh sáng.", "Capture a wide car shot and product details. Agree on the shot list before the light changes.", "全車の横写真と商品寄りを撮影し、光が変わる前にカット一覧を決めます。", "차량 전경 가로 사진과 제품 디테일을 촬영하고 빛이 바뀌기 전에 목록을 확인합니다."),
      meta: t("Cảnh 02 · Lookbook", "Scene 02 · Lookbook", "場面02・ルック", "장면 02 · 룩북"),
      photo: 'car-photo-crew',
    },
    {
      title: t("Đoạn kết trên tuyến đã duyệt", "Closing scene on an approved route", "承認ルートでの締めカット", "승인된 노선의 마무리 장면"),
      description: t("Đặt người quay ở vị trí an toàn được duyệt. Dựng cảnh kết từ đoạn xe đi qua theo hướng đã thống nhất.", "Film from an approved safe position. Cut the closing from the planned pass.", "許可された安全な位置から予定した方向の走行を撮影します。", "승인된 안전 위치에서 정해진 방향의 주행을 촬영해 마무리를 편집합니다."),
      meta: t("Cảnh 03 · Kết", "Scene 03 · Closing", "場面03・締め", "장면 03 · 마무리"),
      photo: 'roadshow-convertible',
    },
  ],
}, campaign);
