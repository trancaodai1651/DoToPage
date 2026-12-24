import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { productLinks, socials, stores } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-aff-desk', brandName: "DoToDesk Check", industry: 'affiliate-commerce',
  designStyle: 'industrial-spec', defaultTheme: 'light-clean', accentHex: '#225a72', secondaryHex: '#426970',
  collection: 'commerce',
  tags: ["affiliate","TikTok Shop","Shopee","góc làm việc"],
  heroHeadline: t("Mua đồ bàn làm việc bằng thước đo", "Measure before you upgrade your desk", "採寸してからデスクを整える", "치수를 재고 책상 꾸미기"),
  heroSubheadline: t("Huy ghi điều kiện vừa bàn, nguồn điện và điểm cần xem lại trong từng gian hàng.", "Huy records fit, power and which seller details to verify for each desk accessory.", "フイが設置寸法、電源、各ストアで確認する項目を整理します。", "후이가 설치 크기, 전원, 판매처에서 확인할 항목을 정리합니다."),
}, {
  variant: 'affiliate-checklist',
  name: "Huy Nguyễn", handle: "@huygoclamviec",
  portrait: 'desk-setup',
  facts: [],
  itemsTitle: t("Bảng kiểm theo sản phẩm", "Checklist by product", "商品別の確認表", "제품별 점검표"),
  itemsDisplay: 'table', sectionOrder: ["items","steps","links"],
  socials: [socials.tiktok, socials.instagram, socials.email],
  marketplaces: [stores.tiktok, stores.shopee],
  affiliate: true,
  items: [
    {
      title: t("Quạt bàn cho phòng nhỏ", "Desk fan for small rooms", "小部屋向け卓上ファン", "작은 방용 탁상 선풍기"), meta: t("USB–C", "USB–C", "USB–C", "USB–C"),
      description: t("Kiểm tra nguồn cấp đi kèm và vị trí nút chỉnh nếu để phía sau màn hình.", "Check the included power supply and button access behind a monitor.", "電源の付属品と、モニターの後ろでボタンに手が届くかを確認します。", "전원 구성과 모니터 뒤에 둘 때 버튼 위치를 확인하세요."),
      facts: [
        { label: t("Khoảng trống cần đo", "Clearance", "必要な空き", "필요 여유 공간"), value: t("≥ 16 cm", "≥ 16 cm", "≥ 16 cm", "≥ 16 cm") },
      ],
      links: productLinks('desk-fan-review', ["tiktok","shopee"]),
    },
    {
      title: t("Chân đỡ điện thoại", "Phone stand", "スマホスタンド", "휴대폰 거치대"), meta: t("Video call", "Video call", "Video call", "Video call"),
      description: t("Xem lực kẹp với ốp dày và độ rung khi chạm màn hình.", "Check grip with a thick case and wobble when tapping the screen.", "厚いケースでの固定力と画面タップ時の揺れを確認します。", "두꺼운 케이스를 끼운 상태의 고정력과 터치할 때 흔들림을 확인하세요."),
      facts: [
        { label: t("Độ mở hàm kẹp", "Clamp opening", "クランプ開口", "클램프 폭"), value: t("≥ 12 mm", "≥ 12 mm", "≥ 12 mm", "≥ 12 mm") },
      ],
      links: productLinks('phone-stand-review', ["tiktok","shopee"]),
    },
  ],
});
