import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-makeup-portfolio', brandName: "DoToMakeup Editorial", industry: 'beauty-spa',
  designStyle: 'luxury-serif', defaultTheme: 'soft-clay', accentHex: '#9b4c5f', secondaryHex: '#426970',
  collection: 'portfolio',
  tags: ["makeup artist","trang điểm cô dâu","beauty portfolio"],
  heroHeadline: t("Makeup dưới đúng ánh sáng", "Makeup for the lighting you’ll be in", "照明に合わせるメイク", "조명에 맞춘 메이크업"),
  heroSubheadline: t("Thảo phân loại look theo ánh sáng, thời gian và số lần dặm, để khách chuẩn bị đúng cho buổi chụp hoặc lễ cưới.", "Thảo organizes looks by lighting, time and touch-ups for shoots and weddings.", "撮影や結婚式向けに、照明、所要時間、直しの回数でルックをまとめます。", "촬영과 결혼식에 필요한 조명, 소요 시간, 수정 횟수별로 스타일을 정리합니다."),
}, {
  variant: 'beauty-editorial',
  name: "Thảo Minh", handle: "@thaominh.mua",
  portrait: 'makeup-artist',
  facts: [],
  itemsTitle: t("Lookbook theo bối cảnh", "Lookbook by setting", "シーン別ルックブック", "환경별 룩북"),
  itemsDisplay: 'rows', sectionOrder: ["items","steps","links"],
  socials: [socials.instagram, socials.email],
  items: [
    {
      title: t("Nền mỏng cho lễ sáng", "Sheer base for a morning ceremony", "朝の挙式向け薄づきベース", "아침 예식을 위한 얇은 베이스"), meta: t("Cô dâu · 90 phút", "Bridal · 90 min", "花嫁・90分", "신부 · 90분"),
      description: t("Thử sắc nền dưới ánh cửa sổ. Gửi lịch làm tóc và trang điểm để phối hợp với đội chụp.", "Test the base under window light and share a hair and makeup schedule with the photographer.", "窓光で色を試し、撮影担当とヘアメイクの時間を共有します。", "창가 빛에서 색을 테스트하고 촬영팀과 헤어·메이크업 일정을 공유합니다."),
      photo: 'makeup-artist',
    },
    {
      title: t("Khối rõ cho cận cảnh studio", "Defined shape for studio close-ups", "スタジオの寄り撮影向け立体感", "스튜디오 클로즈업용 윤곽"), meta: t("Ảnh beauty · 60 phút", "Beauty shoot · 60 min", "美容撮影・60分", "뷰티 촬영 · 60분"),
      description: t("Kiểm tra phản sáng trước ống kính và dành một lần dặm khi đổi góc đèn.", "Check reflections on camera and plan a touch-up after lighting changes.", "カメラで反射を確認し、照明変更後に一度直します。", "카메라에서 반사를 확인하고 조명 변경 후 한 번 수정합니다."),
      photo: 'makeup-artist',
    },
  ],
});
