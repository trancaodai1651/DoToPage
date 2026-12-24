import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-woodwork-portfolio', brandName: "DoToWoodwork Journal", industry: 'manufacturing',
  designStyle: 'industrial-spec', defaultTheme: 'paper-warm', accentHex: '#755137', secondaryHex: '#426970',
  collection: 'portfolio',
  tags: ["thợ mộc","thi công gỗ","portfolio sản xuất"],
  heroHeadline: t("Bản vẽ, mẫu gỗ và đồ đã lắp", "Drawings, samples and installed work", "図面、木材サンプル、施工例", "도면, 목재 샘플, 설치 사례"),
  heroSubheadline: t("Portfolio xưởng của Nam có kích thước, vật liệu và cách lắp cho từng món đặt riêng.", "Nam’s workshop portfolio records dimensions, materials and installation for custom work.", "ナムの工房ポートフォリオは特注品の寸法、材料、取り付け方法を記録します。", "남의 공방 포트폴리오는 주문 제작의 치수, 자재, 설치 방식을 기록합니다."),
}, {
  variant: 'maker-journal',
  name: "Nam Trương", handle: "@xuonggo.nam",
  portrait: 'woodworker',
  facts: [],
  itemsTitle: t("Hồ sơ từ xưởng", "Workshop project journal", "工房の制作記録", "공방 제작 기록"),
  itemsDisplay: 'details', sectionOrder: ["items","steps","links"],
  socials: [socials.instagram, socials.email],
  items: [
    {
      title: t("Kệ đọc sách cho hốc tường", "Reading shelf for an alcove", "壁のくぼみに合わせた本棚", "벽 틈새에 맞춘 책장"), meta: t("W01 · 1.800 × 360 mm", "W01 · 1.800 × 360 mm", "W01 · 1.800 × 360 mm", "W01 · 1.800 × 360 mm"),
      description: t("Đo lệch tường ở ba cao độ, dựng bản vẽ mặt đứng và chừa đường luồn dây đèn trước khi cắt.", "Measured the wall at three heights, drew the elevation and left an LED cable route before cutting.", "三つの高さで壁を測り、立面図を作成し、切断前に照明配線の経路を確保しました。", "세 높이에서 벽을 측정하고 입면도를 그려 재단 전에 조명 배선 공간을 확보했습니다."),
      photo: 'woodworker',
      facts: [
        { label: t("Vật liệu", "Material", "材料", "소재"), value: t("Gỗ sồi", "Oak", "オーク", "오크") },
      ],
    },
    {
      title: t("Ghế băng để giày lối vào", "Entry bench with shoe storage", "玄関の靴収納ベンチ", "현관의 신발 수납 벤치"), meta: t("W02 · 1.200 × 420 mm", "W02 · 1.200 × 420 mm", "W02 · 1.200 × 420 mm", "W02 · 1.200 × 420 mm"),
      description: t("Duyệt mẫu phủ mờ, xác nhận tải sử dụng cùng khách và thử tháo khay trước khi đặt vào sảnh.", "Approved the matte finish, checked the working load with the client and tested the removable tray.", "艶消し仕上げと使用荷重を確認し、玄関設置前にトレーの取り外しを試しました。", "무광 마감과 사용 하중을 확인하고 현관 설치 전에 트레이 분리를 시험했습니다."),
      photo: 'interior-project',
      facts: [
        { label: t("Hoàn thiện", "Finish", "仕上げ", "마감"), value: t("Dầu mờ", "Matte oil", "艶消しオイル", "무광 오일") },
      ],
    },
  ],
});
