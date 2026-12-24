import { localize as t } from '../../data/localized';
import { defineShowcaseTemplate } from '../shared/showcaseTemplate';
import { socials } from '../shared/showcaseFields';

export default defineShowcaseTemplate({
  id: 'doto-agent-portfolio', brandName: "DoToProperty Cases", industry: 'real-estate',
  designStyle: 'corporate-trust', defaultTheme: 'light-clean', accentHex: '#246256', secondaryHex: '#426970',
  collection: 'portfolio',
  tags: ["môi giới","hồ sơ căn hộ","portfolio"],
  heroHeadline: t("Tư vấn căn hộ theo nhu cầu ở", "Apartment advice built around daily life", "暮らしに合う住まい選び", "일상에 맞춘 아파트 상담"),
  heroSubheadline: t("Hồ sơ công việc của An theo từng nhu cầu: đi làm hằng ngày, thêm phòng làm việc và chuẩn bị bàn giao.", "An’s casebook covers commuting, an extra workspace and handover preparation.", "通勤、在宅作業、引き渡し準備に沿ったアンの事例集です。", "통근, 업무 공간, 인수 준비에 따른 안의 사례집입니다."),
}, {
  variant: 'property-casebook',
  name: "An Lê", handle: "@an.xemnha",
  portrait: 'property-agent',
  facts: [],
  itemsTitle: t("Vì sao mỗi căn được chọn", "Why each apartment was shortlisted", "候補に選んだ理由", "각 아파트를 후보로 고른 이유"),
  itemsDisplay: 'details', sectionOrder: ["items","steps","links"],
  socials: [socials.instagram, socials.email],
  items: [
    {
      title: t("Căn hộ cho gia đình đi làm hai nơi", "Apartment for a two-commute household", "二人の通勤を考えた住戸", "두 통근 경로를 고려한 아파트"), meta: t("2PN · 68 m²", "2PN · 68 m²", "2PN · 68 m²", "2PN · 68 m²"),
      description: t("Đối chiếu hai tuyến đi làm vào giờ cao điểm, kiểm tra độ ồn và dùng bảng tổng chi phí để chốt danh sách xem.", "Compared peak-hour routes, checked noise and used a total-cost sheet to shortlist viewings.", "混雑時の二つの通勤経路と騒音を確認し、総費用表で内覧候補を絞りました。", "출퇴근 시간의 두 경로와 소음을 확인하고 총비용표로 방문 후보를 좁혔습니다."),
      photo: 'property-agent',
      facts: [
        { label: t("Hồ sơ", "Deliverable", "資料", "결과물"), value: t("Bảng so căn", "Comparison sheet", "比較表", "비교표") },
      ],
    },
    {
      title: t("Căn nhỏ có góc làm việc độc lập", "Compact unit with a separate workspace", "作業スペース付きの小型住戸", "별도 업무 공간이 있는 소형 주택"), meta: t("1PN+ · 54 m²", "1PN+ · 54 m²", "1PN+ · 54 m²", "1PN+ · 54 m²"),
      description: t("Đo khoảng cách từ bàn tới cửa sổ, xác nhận vị trí ổ cắm và lập danh sách kiểm tra bàn giao.", "Measured desk-to-window distance, checked sockets and prepared a handover checklist.", "机から窓までの距離とコンセントを確認し、引き渡し表を作成しました。", "책상과 창문 사이 거리, 콘센트 위치를 확인하고 인수 점검표를 준비했습니다."),
      photo: 'interior-project',
      facts: [
        { label: t("Hồ sơ", "Deliverable", "資料", "결과물"), value: t("Checklist bàn giao", "Handover checklist", "引き渡し表", "인수 점검표") },
      ],
    },
  ],
});
